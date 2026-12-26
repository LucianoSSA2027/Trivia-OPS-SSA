// Capa de autenticación y datos: Firebase Auth (usuario = DNI, vía un email falso interno)
// + Firestore para estadísticas centralizadas de todos los jugadores.
// Requiere que index.html haya cargado antes los SDK de Firebase (app, auth, firestore) y firebase-config.js.

const EMAIL_DOMAIN = 'ops-trivia.app';

// ===== Semana de competencia del ranking =====
// El ranking de "Jugar y sumar al ranking" es semanal: arranca en 0 todos
// los lunes a las 7:00 (hora de Argentina, fija en UTC-3 porque el país no
// tiene horario de verano), sin importar el huso horario del navegador de
// cada usuario. Al cambiar la semana, automáticamente arranca en 0 (no hay
// que "resetear" nada a mano): cada puntaje queda etiquetado con la semana a
// la que pertenece, y la pantalla de ranking solo muestra el de la semana
// actual.
const WEEK_TZ_OFFSET_MIN = -180; // Argentina (ART), fijo

function artNow(){
  const now = new Date();
  return new Date(now.getTime() + WEEK_TZ_OFFSET_MIN * 60000);
}

// date (opcional): un instante ya expresado en la misma "hora Argentina
// disfrazada de UTC" que usa artNow(). Si no se pasa, se usa ahora mismo.
function getWeekInfo(date){
  const d = date || artNow();
  const start = new Date(d.getTime());
  start.setUTCHours(7, 0, 0, 0);
  const day = start.getUTCDay(); // 0=domingo..6=sábado
  const diffToMonday = (day === 0) ? 6 : day - 1;
  start.setUTCDate(start.getUTCDate() - diffToMonday);
  if(d.getTime() < start.getTime()){
    start.setUTCDate(start.getUTCDate() - 7);
  }
  const year = start.getUTCFullYear();
  const jan1 = new Date(Date.UTC(year, 0, 1, 7, 0, 0, 0));
  const daysSinceJan1 = Math.round((start.getTime() - jan1.getTime()) / 86400000);
  const weekNum = Math.max(1, Math.floor(daysSinceJan1 / 7) + 1);
  const end = new Date(start.getTime() + 7 * 86400000);
  return {
    weekKey: `${year}-S${String(weekNum).padStart(2, '0')}`,
    weekNum, year, weekStart: start, weekEnd: end
  };
}

function getPrevWeekInfo(currentInfo){
  currentInfo = currentInfo || getWeekInfo();
  return getWeekInfo(new Date(currentInfo.weekStart.getTime() - 1));
}

let fbApp = null;
let fbAuth = null;
let fbDb = null;
let firebaseReady = false;

function isFirebaseConfigured(){
  const c = window.FIREBASE_CONFIG;
  return !!(c && c.apiKey && c.apiKey !== 'REEMPLAZAR' && c.projectId && c.projectId !== 'REEMPLAZAR');
}

function initFirebase(){
  if (typeof firebase === 'undefined') return false;
  if (!isFirebaseConfigured()) return false;
  try{
    fbApp = firebase.initializeApp(window.FIREBASE_CONFIG);
    fbAuth = firebase.auth();
    fbDb = firebase.firestore();
    fbAuth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(()=>{});
    firebaseReady = true;
    return true;
  }catch(e){
    console.error('No se pudo iniciar Firebase', e);
    return false;
  }
}

// ===== Obra / Base del usuario (de dónde es) =====
// Se le pide a cada persona, al registrarse, que diga de qué obra o base es.
// Para que siempre se vea igual en toda la app (ranking, desafíos, etc.),
// acá se corrige automáticamente lo que haya escrito (errores de tipeo,
// mayúsculas/minúsculas, la típica confusión "base"/"vase") y se deja
// siempre con el mismo formato: "Obra <número>" o "Base <número>".
function levenshtein(a, b){
  const m = a.length, n = b.length;
  const dp = [];
  for(let i = 0; i <= m; i++){ dp.push([i]); }
  for(let j = 1; j <= n; j++){ dp[0][j] = j; }
  for(let i = 1; i <= m; i++){
    for(let j = 1; j <= n; j++){
      dp[i][j] = a[i-1] === b[j-1] ? dp[i-1][j-1] : 1 + Math.min(dp[i-1][j-1], dp[i-1][j], dp[i][j-1]);
    }
  }
  return dp[m][n];
}

function stripAccentsSite(s){
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function normalizeSiteLabel(raw){
  if(!raw) return '';
  const trimmed = raw.trim();
  if(!trimmed) return '';
  const numMatch = trimmed.match(/\d+/);
  const num = numMatch ? numMatch[0].replace(/^0+(?=\d)/, '') : '';
  const word = stripAccentsSite(trimmed.toLowerCase()).replace(/[0-9]/g, '').replace(/[^a-z]/g, '').trim();
  if(!word){
    // Era solo un número (p. ej. escribió "768" nomás): no hay palabra para
    // corregir, se deja tal cual lo tipeó.
    return trimmed;
  }
  // "vase"/"baze" en vez de "base" es el típico error de confundir B con V:
  // se corrige esa letra antes de comparar.
  const wordForBase = word.replace(/v/g, 'b');
  const distObra = levenshtein(word, 'obra');
  const distBase = levenshtein(wordForBase, 'base');
  let label = '';
  if(distObra <= 2 && distObra <= distBase) label = 'Obra';
  else if(distBase <= 2) label = 'Base';
  if(!label){
    // No se reconoció como "obra" ni "base": se deja el texto escrito, solo
    // con la primera letra en mayúscula.
    return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
  }
  return num ? `${label} ${num}` : label;
}

function dniToEmail(dni){
  return `dni${dni}@${EMAIL_DOMAIN}`;
}

function friendlyAuthError(err){
  const code = err && err.code || '';
  if(code === 'auth/unauthorized-domain'){
    return `Falta autorizar este dominio en Firebase: andá a Firebase → Authentication → Settings → Authorized domains → Add domain, y agregá exactamente: ${window.location.hostname}`;
  }
  const map = {
    'auth/email-already-in-use': 'Ese DNI ya está registrado. Probá iniciar sesión.',
    'auth/invalid-email': 'El DNI debe tener 8 dígitos.',
    'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
    'auth/user-not-found': 'No existe una cuenta con ese DNI.',
    'auth/wrong-password': 'Contraseña incorrecta.',
    'auth/invalid-credential': 'DNI o contraseña incorrectos.',
    'auth/too-many-requests': 'Demasiados intentos. Probá de nuevo en unos minutos.',
    'auth/network-request-failed': 'Sin conexión a internet. Probá de nuevo cuando tengas señal.'
  };
  return map[code] || ('Ocurrió un error: ' + (err && err.message ? err.message : 'desconocido'));
}

// Al registrarse solo se pide DNI, mail y contraseña: el nombre y la obra/base
// se piden recién la primera vez que el usuario quiere jugar un desafío o una
// partida que suma al ranking semanal (ver requireCompleteProfile en index.html).
async function registerUser(dni, workEmail, password){
  const email = dniToEmail(dni);
  const cred = await fbAuth.createUserWithEmailAndPassword(email, password);
  const uid = cred.user.uid;
  const emailLower = normalizeEmail(workEmail);
  await fbDb.collection('users').doc(dni).set({
    dni,
    name: '',
    site: '',
    displayName: dni,
    authUid: uid,
    email: emailLower,
    createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    stats: {
      gamesPlayed: 0,
      totalScore: 0,
      bestScore: 0,
      totalCorrect: 0,
      totalWrong: 0,
      lastPlayed: null
    },
    byCategory: {},
    history: []
  });
  return { uid, dni, displayName: dni, email: emailLower };
}

// Completa (o cambia) el nombre y la obra/base de un usuario ya registrado,
// aplicando la misma autocorrección ortográfica que antes se usaba al
// registrarse. Se usa tanto para pedir estos datos la primera vez que hacen
// falta (antes de un desafío o de jugar para el ranking) como para que el
// usuario los cambie después desde "Editar perfil".
async function completeProfile(dni, name, site){
  const siteLabel = normalizeSiteLabel(site);
  const displayName = siteLabel ? `${name} (${siteLabel})` : name;
  await fbDb.collection('users').doc(dni).update({ name, site: siteLabel, displayName });
  return { displayName, siteLabel };
}

async function loginUser(dni, password){
  const email = dniToEmail(dni);
  const cred = await fbAuth.signInWithEmailAndPassword(email, password);
  const doc = await fbDb.collection('users').doc(dni).get();
  const data = doc.exists ? doc.data() : { dni, displayName: dni };
  return { uid: cred.user.uid, dni, displayName: data.displayName || dni, profile: data };
}

function logoutUser(){
  return fbAuth.signOut();
}

async function getUserProfile(dni){
  const snap = await fbDb.collection('users').doc(dni).get();
  return snap.exists ? snap.data() : null;
}

// ===== Verificación de mail (para que una persona no se cree varias cuentas) =====
// Se usa el link de verificación GRATIS que manda el propio Firebase
// ("Email link / passwordless sign-in"): no hace falta contratar ningún
// servicio de mail. Al abrir ese link se confirma que la persona controla
// ese mail, y se guarda un documento único en verified_emails/{mail} (la
// regla de Firestore impide que se pueda "pisar" uno ya existente), que es
// lo que de verdad garantiza que un mismo mail no sirva para dos cuentas.
function normalizeEmail(email){
  return (email || '').trim().toLowerCase();
}

function isValidEmailFormat(email){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '');
}

async function isEmailTaken(email){
  const emailLower = normalizeEmail(email);
  if(!emailLower) return false;
  const doc = await fbDb.collection('verified_emails').doc(emailLower).get();
  return doc.exists;
}

async function isEmailVerifiedFor(dni, email){
  const emailLower = normalizeEmail(email);
  if(!emailLower) return true; // cuenta vieja, de antes de pedir mail: no se le exige
  const doc = await fbDb.collection('verified_emails').doc(emailLower).get();
  return doc.exists && doc.data().dni === dni;
}

function verifyActionUrl(dni){
  return `${window.location.origin}${window.location.pathname}?verifyDni=${encodeURIComponent(dni)}`;
}

async function sendVerificationEmail(dni, email){
  const emailLower = normalizeEmail(email);
  const actionCodeSettings = {
    url: verifyActionUrl(dni),
    handleCodeInApp: true
  };
  await fbAuth.sendSignInLinkToEmail(emailLower, actionCodeSettings);
  try{
    localStorage.setItem('ssa_verify_email_' + dni, emailLower);
  }catch(e){}
}

// Se llama al abrir el link que llegó al mail. email: si no se pudo recuperar
// del localStorage (por ejemplo, se abrió el link en otro dispositivo), se le
// pide a la persona que lo vuelva a escribir.
async function completeEmailVerification(dni, email){
  const emailLower = normalizeEmail(email);
  const cred = await fbAuth.signInWithEmailLink(emailLower, window.location.href);
  try{
    // Si ya existía (alguien más lo verificó primero, o se abrió el link dos
    // veces), la regla de Firestore rechaza el create: no pasa nada, ya
    // estaba verificado para su dueño original.
    await fbDb.collection('verified_emails').doc(emailLower).set({
      dni,
      email: emailLower,
      verifiedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  }finally{
    // Esta sesión quedó logueada como el usuario "del mail" (un usuario de
    // Firebase Auth distinto al de DNI+contraseña): se cierra enseguida para
    // no confundirla con la sesión real de la app.
    await fbAuth.signOut();
  }
  try{ localStorage.removeItem('ssa_verify_email_' + dni); }catch(e){}
  return true;
}

// ===== Foto de perfil (guardada chica, directo en Firestore) =====
async function savePhotoBase64(dni, dataUrl){
  await fbDb.collection('users').doc(dni).update({ photoBase64: dataUrl });
}

async function saveGameResult(dni, result){
  // result: {score, correct, wrong, total, byCat: {catId:{correct,wrong}}}
  const weekInfo = getWeekInfo();
  const ref = fbDb.collection('users').doc(dni);
  await fbDb.runTransaction(async (tx) => {
    const doc = await tx.get(ref);
    const data = doc.exists ? doc.data() : {};
    const stats = Object.assign({ gamesPlayed:0, totalScore:0, bestScore:0, totalCorrect:0, totalWrong:0, weeklyScore:0, weeklyWeekKey:'' }, data.stats || {});
    const byCategory = Object.assign({}, data.byCategory || {});

    stats.gamesPlayed = (stats.gamesPlayed||0) + 1;
    stats.totalScore = (stats.totalScore||0) + result.score;
    stats.bestScore = Math.max(stats.bestScore||0, result.score);
    stats.totalCorrect = (stats.totalCorrect||0) + result.correct;
    stats.totalWrong = (stats.totalWrong||0) + result.wrong;
    stats.lastPlayed = firebase.firestore.FieldValue.serverTimestamp();

    // Ranking semanal: si cambió la semana desde la última partida, arranca
    // en 0 solo; si sigue siendo la misma semana, se acumula.
    if(stats.weeklyWeekKey !== weekInfo.weekKey){
      stats.weeklyScore = 0;
      stats.weeklyWeekKey = weekInfo.weekKey;
    }
    stats.weeklyScore = (stats.weeklyScore||0) + result.score;

    Object.keys(result.byCat || {}).forEach(catId => {
      const prev = byCategory[catId] || {correct:0, wrong:0};
      byCategory[catId] = {
        correct: (prev.correct||0) + (result.byCat[catId].correct||0),
        wrong: (prev.wrong||0) + (result.byCat[catId].wrong||0)
      };
    });

    let history = Array.isArray(data.history) ? data.history.slice() : [];
    history.push({
      score: result.score, correct: result.correct, wrong: result.wrong,
      total: result.total, date: new Date().toISOString()
    });
    if (history.length > 20) history = history.slice(history.length - 20);

    tx.set(ref, { stats, byCategory, history }, { merge: true });
  });
}

// Entrenamiento personal: el jugador elige los procedimientos y repasa, pero
// esto NO debe sumar al ranking (no toca stats.totalScore/gamesPlayed/bestScore
// ni el historial). Solo actualiza byCategory, para que "Mis estadísticas"
// pueda mostrar en qué procedimientos conviene reforzar la lectura.
async function saveTrainingResult(dni, result){
  // result: {byCat: {catId:{correct,wrong}}}
  const ref = fbDb.collection('users').doc(dni);
  await fbDb.runTransaction(async (tx) => {
    const doc = await tx.get(ref);
    const data = doc.exists ? doc.data() : {};
    const byCategory = Object.assign({}, data.byCategory || {});

    Object.keys(result.byCat || {}).forEach(catId => {
      const prev = byCategory[catId] || {correct:0, wrong:0};
      byCategory[catId] = {
        correct: (prev.correct||0) + (result.byCat[catId].correct||0),
        wrong: (prev.wrong||0) + (result.byCat[catId].wrong||0)
      };
    });

    tx.set(ref, { byCategory }, { merge: true });
  });
}

// Solo para administradores: les permite resetear su propio tiempo de espera
// de "jugar y sumar al ranking" (las 12 horas) cuando necesitan probar la app
// varias veces seguidas, sin tener que esperar.
async function adminResetRankingCooldown(dni){
  const ref = fbDb.collection('users').doc(dni);
  const doc = await ref.get();
  if(!doc.exists) return;
  await ref.update({ 'stats.lastPlayed': firebase.firestore.FieldValue.delete() });
}

// Restablecimiento "de verdad" de contraseña, para administradores.
// Llama a una función serverless (api/admin-reset-password.js) que usa el SDK de
// administrador de Firebase (requiere una clave de servicio configurada en Vercel)
// para generar una contraseña temporal nueva para el DNI indicado.
async function adminResetPassword(targetDni){
  if(!fbAuth.currentUser){
    throw new Error('No hay una sesión de administrador activa.');
  }
  const idToken = await fbAuth.currentUser.getIdToken();
  let resp;
  try{
    resp = await fetch('/api/admin-reset-password', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ idToken, targetDni })
    });
  }catch(e){
    throw new Error('No se pudo contactar al servidor. Revisá tu conexión a internet.');
  }
  let data = {};
  try{ data = await resp.json(); }catch(e){ /* respuesta vacía */ }
  if(!resp.ok){
    const messages = {
      not_admin: 'Tu usuario no tiene permisos de administrador.',
      user_not_found: 'No existe ningún usuario registrado con ese DNI.',
      invalid_dni: 'El DNI debe tener 7 u 8 dígitos, sin puntos ni espacios.',
      missing_fields: 'Faltan datos para procesar el pedido.',
      not_configured: 'Esta función todavía no está configurada en el servidor (faltan las credenciales de Firebase Admin en Vercel).'
    };
    throw new Error(messages[data.error] || 'No se pudo restablecer la contraseña. Probá de nuevo en un momento.');
  }
  return data.tempPassword;
}

async function fetchGlobalRanking(limit){
  limit = limit || 20;
  const snap = await fbDb.collection('users').orderBy('stats.bestScore', 'desc').limit(limit).get();
  const list = [];
  snap.forEach(doc => {
    const d = doc.data();
    list.push({
      dni: d.dni,
      displayName: d.displayName || d.dni,
      bestScore: (d.stats && d.stats.bestScore) || 0,
      gamesPlayed: (d.stats && d.stats.gamesPlayed) || 0,
      totalCorrect: (d.stats && d.stats.totalCorrect) || 0,
      totalWrong: (d.stats && d.stats.totalWrong) || 0
    });
  });
  return list;
}

// Ranking de la semana actual (el que importa para la competencia). Se trae
// un lote más grande ordenado por stats.weeklyScore (campo fijo, no cambia
// de nombre cada semana) y se filtra del lado del cliente por la semana
// actual, así no hace falta crear ningún índice compuesto nuevo en Firestore:
// a alguien que no jugó esta semana, weeklyWeekKey le va a quedar de una
// semana vieja y se descarta acá.
async function fetchWeeklyRanking(weekKey, limit){
  limit = limit || 20;
  const snap = await fbDb.collection('users').orderBy('stats.weeklyScore', 'desc').limit(300).get();
  const list = [];
  snap.forEach(doc => {
    const d = doc.data();
    const stats = d.stats || {};
    if(stats.weeklyWeekKey !== weekKey) return;
    list.push({
      dni: d.dni,
      displayName: d.displayName || d.dni,
      photoBase64: d.photoBase64 || null,
      weeklyScore: stats.weeklyScore || 0,
      gamesPlayed: stats.gamesPlayed || 0,
      totalCorrect: stats.totalCorrect || 0,
      totalWrong: stats.totalWrong || 0
    });
  });
  list.sort((a, b) => b.weeklyScore - a.weeklyScore);
  return list.slice(0, limit);
}

// Corona al campeón de la semana PASADA si todavía nadie lo hizo (lo hace,
// de forma automática y silenciosa, quien sea que abra la pantalla de
// Ranking primero después de que una semana termine). Queda guardado para
// siempre en weekly_champions/{weekKey}, así que no se vuelve a recalcular.
async function crownWeeklyChampionIfNeeded(){
  const current = getWeekInfo();
  const prev = getPrevWeekInfo(current);
  const champRef = fbDb.collection('weekly_champions').doc(prev.weekKey);
  const existing = await champRef.get();
  if(existing.exists) return existing.data();

  const snap = await fbDb.collection('users').orderBy('stats.weeklyScore', 'desc').limit(300).get();
  let best = null;
  snap.forEach(doc => {
    const d = doc.data();
    const stats = d.stats || {};
    if(stats.weeklyWeekKey !== prev.weekKey) return;
    const score = stats.weeklyScore || 0;
    if(!best || score > best.score){
      best = { dni: d.dni, displayName: d.displayName || d.dni, score };
    }
  });
  if(!best || best.score <= 0) return null; // nadie jugó esa semana: no hay campeón

  const champion = {
    dni: best.dni,
    displayName: best.displayName,
    score: best.score,
    weekKey: prev.weekKey,
    weekNum: prev.weekNum,
    year: prev.year,
    crownedAt: firebase.firestore.FieldValue.serverTimestamp()
  };
  try{
    await champRef.set(champion);
  }catch(e){
    console.error('No se pudo coronar al campeón de la semana pasada', e);
    return null;
  }
  return champion;
}

async function fetchChampionHistory(limit){
  limit = limit || 10;
  const snap = await fbDb.collection('weekly_champions').orderBy('weekKey', 'desc').limit(limit).get();
  const list = [];
  snap.forEach(doc => list.push(doc.data()));
  return list;
}

// Lista de jugadores ya registrados, para mostrar en "Desafiar a nuevo
// jugador" (así alguien nuevo ve con quién puede jugar, sin tener que saber
// de memoria el DNI de nadie). Se excluye al propio usuario.
async function fetchRegisteredPlayers(myDni, limit){
  limit = limit || 30;
  const snap = await fbDb.collection('users').orderBy('createdAt', 'desc').limit(limit + 1).get();
  const list = [];
  snap.forEach(doc => {
    const d = doc.data();
    if(d.dni === myDni) return;
    list.push({ dni: d.dni, displayName: d.displayName || d.dni });
  });
  return list.slice(0, limit);
}

/* ================= REPORTES DE PREGUNTAS ================= */
// Un jugador reporta una pregunta que no le pareció de seguridad, para que el
// administrador la revise. Queda en status "pending" hasta que se marque
// como revisada desde el panel de administrador.
async function reportQuestion(data){
  await fbDb.collection('questionReports').add({
    dni: data.dni,
    name: data.name || data.dni,
    qid: data.qid || null,
    question: data.question || '',
    options: data.options || [],
    correctAnswer: data.correctAnswer || null,
    catId: data.catId || null,
    catName: data.catName || null,
    context: data.context || '',
    comment: data.comment || '',
    status: 'pending',
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  });
}

// Excluye una pregunta del banco de preguntas activo (el admin confirmó que
// no es de seguridad). qid es el id estable calculado con questionId() en
// data.js. meta es solo para poder ver de qué pregunta se trata mirando la
// colección directamente en Firestore (no se usa para filtrar).
async function excludeQuestion(qid, meta){
  if(!qid) throw new Error('Falta el id de la pregunta.');
  await fbDb.collection('excludedQuestions').doc(qid).set({
    qid,
    question: (meta && meta.question) || '',
    catId: (meta && meta.catId) || null,
    catName: (meta && meta.catName) || null,
    excludedBy: (meta && meta.excludedBy) || null,
    excludedAt: firebase.firestore.FieldValue.serverTimestamp()
  });
}

// Se llama una vez al iniciar la app (jugador logueado o invitado) para
// saber qué preguntas no mostrar más. Si falla (sin conexión, etc.) se sigue
// jugando con todas las preguntas.
async function fetchExcludedQuestionIds(){
  const snap = await fbDb.collection('excludedQuestions').get();
  return snap.docs.map(d => d.id);
}

// Resuelve un reporte pendiente: 'deleted' (el admin confirmó que la
// pregunta no es de seguridad y ya la excluyó) o 'kept' (el admin revisó y
// decidió que la pregunta está bien, no se toca nada más).
async function resolveQuestionReport(reportId, resolution){
  await fbDb.collection('questionReports').doc(reportId).update({
    status: 'reviewed',
    resolution: resolution || 'kept',
    reviewedAt: firebase.firestore.FieldValue.serverTimestamp()
  });
}

// Solo para el panel de administrador.
async function fetchPendingQuestionReports(limit){
  limit = limit || 50;
  const snap = await fbDb.collection('questionReports')
    .where('status', '==', 'pending')
    .orderBy('createdAt', 'desc')
    .limit(limit)
    .get();
  const list = [];
  snap.forEach(doc => list.push({ id: doc.id, ...doc.data() }));
  return list;
}

async function markQuestionReportReviewed(reportId){
  await fbDb.collection('questionReports').doc(reportId).update({
    status: 'reviewed',
    reviewedAt: firebase.firestore.FieldValue.serverTimestamp()
  });
}
