// Capa de autenticación y datos: Firebase Auth (usuario = DNI, vía un email falso interno)
// + Firestore para estadísticas centralizadas de todos los jugadores.
// Requiere que index.html haya cargado antes los SDK de Firebase (app, auth, firestore) y firebase-config.js.

const EMAIL_DOMAIN = 'ops-trivia.app';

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

async function registerUser(dni, displayName, password){
  const email = dniToEmail(dni);
  const cred = await fbAuth.createUserWithEmailAndPassword(email, password);
  const uid = cred.user.uid;
  await fbDb.collection('users').doc(dni).set({
    dni,
    displayName,
    authUid: uid,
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
  return { uid, dni, displayName };
}

async function loginUser(dni, password){
  const email = dniToEmail(dni);
  const cred = await fbAuth.signInWithEmailAndPassword(email, password);
  const doc = await fbDb.collection('users').doc(dni).get();
  const data = doc.exists ? doc.data() : { dni, displayName: dni };
  return { uid: cred.user.uid, dni, displayName: data.displayName || dni };
}

function logoutUser(){
  return fbAuth.signOut();
}

async function getUserProfile(dni){
  const snap = await fbDb.collection('users').doc(dni).get();
  return snap.exists ? snap.data() : null;
}

async function saveGameResult(dni, result){
  // result: {score, correct, wrong, total, byCat: {catId:{correct,wrong}}}
  const ref = fbDb.collection('users').doc(dni);
  await fbDb.runTransaction(async (tx) => {
    const doc = await tx.get(ref);
    const data = doc.exists ? doc.data() : {};
    const stats = Object.assign({ gamesPlayed:0, totalScore:0, bestScore:0, totalCorrect:0, totalWrong:0 }, data.stats || {});
    const byCategory = Object.assign({}, data.byCategory || {});

    stats.gamesPlayed = (stats.gamesPlayed||0) + 1;
    stats.totalScore = (stats.totalScore||0) + result.score;
    stats.bestScore = Math.max(stats.bestScore||0, result.score);
    stats.totalCorrect = (stats.totalCorrect||0) + result.correct;
    stats.totalWrong = (stats.totalWrong||0) + result.wrong;
    stats.lastPlayed = firebase.firestore.FieldValue.serverTimestamp();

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
