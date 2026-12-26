// Lógica de "Desafiar a otro jugador": duelo 1 a 1 estilo Preguntados.
// - El que desafía arranca primero, y arranca jugando ya mismo (no hace falta
//   que el rival acepte nada).
// - Antes de CADA pregunta normal, el jugador gira la ruleta de las 9 Reglas
//   para Salvar Vidas: cae en una al azar, y la pregunta es del tema de esa
//   regla (ver rule-category-map.js). Mientras responde bien, sigue girando y
//   jugando. Al errar, le toca al rival.
// - Cada 4 respuestas correctas seguidas, en vez de girar de nuevo, el jugador
//   ELIGE (no al azar) una de las 9 Reglas que todavía no ganó, e intenta una
//   pregunta de bonus por ella: si la responde bien, gana la regla (insignia) y
//   sigue jugando; si la responde mal, pierde el turno (la regla sigue disponible).
// - Gana el desafío quien junta las 9 reglas primero.
//
// Como cada pregunta se elige en el momento según el tema de la ruleta, ya no
// hace falta una cola compartida de preguntas: el contenido se resuelve
// directamente del lado del cliente contra CATEGORIES (data.js), filtrado por
// rule-category-map.js. Esto también evita cualquier problema de tamaño de
// documento en Firestore (el documento del desafío solo guarda estado, nunca
// preguntas completas).
function pickQuestionForRule(ruleId){
  let catIds = (typeof RULE_CATEGORY_MAP !== 'undefined' && RULE_CATEGORY_MAP[ruleId]) || [];
  let pool = CATEGORIES.filter(c => catIds.includes(c.id));
  if(pool.length === 0) pool = CATEGORIES; // respaldo, no debería pasar
  const excluded = (typeof _excludedQuestionIds !== 'undefined' && _excludedQuestionIds) || new Set();

  // Intentamos armar la pregunta evitando las que el administrador excluyó
  // (reportadas como "no es de seguridad"). Si por mala suerte un procedimiento
  // se queda sin preguntas disponibles, probamos otro antes de rendirnos.
  for(let attempt = 0; attempt < 10; attempt++){
    const cat = pool[Math.floor(Math.random() * pool.length)];
    const available = cat.questions
      .map((q, i) => ({ q, qid: questionId(cat.id, q.q) }))
      .filter(item => !excluded.has(item.qid));
    if(available.length === 0) continue;
    const picked = available[Math.floor(Math.random() * available.length)];
    return {
      catId: cat.id, catName: cat.name, catColor: cat.color,
      qid: picked.qid,
      q: picked.q.q, options: picked.q.options, correct: picked.q.correct, explanation: picked.q.explanation
    };
  }
  // Respaldo final (no debería llegar acá salvo que se excluya prácticamente todo).
  const cat = pool[Math.floor(Math.random() * pool.length)];
  const qIdx = Math.floor(Math.random() * cat.questions.length);
  const q = cat.questions[qIdx];
  return {
    catId: cat.id, catName: cat.name, catColor: cat.color,
    qid: questionId(cat.id, q.q),
    q: q.q, options: q.options, correct: q.correct, explanation: q.explanation
  };
}

function challengesCol(){
  return fbDb.collection('challenges');
}

async function createChallenge(challengerDni, challengerName, challengedDniRaw, challengerPhoto){
  const challengedDni = (challengedDniRaw || '').trim();
  if(!/^[0-9]{7,8}$/.test(challengedDni)){
    throw new Error('Ingresá un DNI válido (7 u 8 dígitos).');
  }
  if(challengedDni === challengerDni){
    throw new Error('No podés desafiarte a vos mismo.');
  }
  const rivalProfile = await getUserProfile(challengedDni);
  if(!rivalProfile){
    throw new Error('No existe ningún jugador registrado con ese DNI.');
  }

  // Máximo 5 desafíos ACTIVOS (sin terminar) a la vez por jugador, contando
  // tanto los que armó como los que le armaron a él. Si uno termina, libera
  // lugar para uno nuevo (no es un contador que resetea a medianoche).
  const activeCount = await countActiveChallenges(challengerDni);
  if(activeCount >= 5){
    throw new Error('Ya tenés 5 desafíos activos a la vez (el máximo). Terminá alguno para poder armar uno nuevo.');
  }

  const doc = {
    challengerDni, challengerName,
    challengedDni, challengedName: rivalProfile.displayName || challengedDni,
    // Arranca activo de una: el que desafía ya puede jugar su turno de inmediato,
    // no hace falta esperar a que el rival "acepte" (se pierde tiempo si no).
    status: 'active',
    createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    currentTurn: challengerDni,
    streak: 0,
    pendingRuleChoice: false,
    player1: { dni: challengerDni, name: challengerName, photo: challengerPhoto || null, rulesWon: [] },
    player2: { dni: challengedDni, name: rivalProfile.displayName || challengedDni, photo: rivalProfile.photoBase64 || null, rulesWon: [] },
    answers: [],
    winnerDni: null
  };
  const ref = await challengesCol().add(doc);
  return ref.id;
}

async function countActiveChallenges(dni){
  const [asP1, asP2] = await Promise.all([
    challengesCol().where('challengerDni', '==', dni).where('status', '==', 'active').get(),
    challengesCol().where('challengedDni', '==', dni).where('status', '==', 'active').get()
  ]);
  const ids = new Set();
  asP1.forEach(d => ids.add(d.id));
  asP2.forEach(d => ids.add(d.id));
  return ids.size;
}

// Solo para administradores: libera (cancela) todos sus desafíos activos,
// propios o en los que lo desafiaron, para poder seguir probando sin chocar
// con el límite de 5 a la vez.
async function adminResetMyActiveChallenges(dni){
  const [asP1, asP2] = await Promise.all([
    challengesCol().where('challengerDni', '==', dni).where('status', '==', 'active').get(),
    challengesCol().where('challengedDni', '==', dni).where('status', '==', 'active').get()
  ]);
  const ids = new Set();
  asP1.forEach(d => ids.add(d.id));
  asP2.forEach(d => ids.add(d.id));
  await Promise.all(Array.from(ids).map(id =>
    challengesCol().doc(id).update({ status: 'cancelled' })
  ));
  return ids.size;
}

async function listMyChallenges(dni){
  // activos o recién terminados donde participa el jugador (como challenger o challenged)
  const [asP1, asP2] = await Promise.all([
    challengesCol().where('challengerDni', '==', dni).where('status', 'in', ['active','finished']).get(),
    challengesCol().where('challengedDni', '==', dni).where('status', 'in', ['active','finished']).get()
  ]);
  const map = new Map();
  asP1.forEach(d => map.set(d.id, { id: d.id, ...d.data() }));
  asP2.forEach(d => map.set(d.id, { id: d.id, ...d.data() }));
  return Array.from(map.values());
}

// ----- Amigos (para desafiar rápido sin tipear el DNI cada vez) -----
function friendsCol(dni){
  return fbDb.collection('users').doc(dni).collection('friends');
}

async function addFriend(myDni, friendDniRaw){
  const friendDni = (friendDniRaw || '').trim();
  if(!/^[0-9]{7,8}$/.test(friendDni)){
    throw new Error('Ingresá un DNI válido (7 u 8 dígitos).');
  }
  if(friendDni === myDni){
    throw new Error('No podés agregarte a vos mismo.');
  }
  const profile = await getUserProfile(friendDni);
  if(!profile){
    throw new Error('No existe ningún jugador registrado con ese DNI.');
  }
  await friendsCol(myDni).doc(friendDni).set({
    dni: friendDni,
    name: profile.displayName || friendDni,
    addedAt: firebase.firestore.FieldValue.serverTimestamp()
  });
  return { dni: friendDni, name: profile.displayName || friendDni };
}

async function listFriends(myDni){
  const snap = await friendsCol(myDni).get();
  const list = [];
  snap.forEach(d => list.push(d.data()));
  list.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
  return list;
}

async function getChallenge(challengeId){
  const doc = await challengesCol().doc(challengeId).get();
  return doc.exists ? { id: doc.id, ...doc.data() } : null;
}

function watchChallenge(challengeId, cb){
  return challengesCol().doc(challengeId).onSnapshot(doc => {
    if(doc.exists) cb({ id: doc.id, ...doc.data() });
  });
}

// Which player slot ("player1"/"player2") corresponds to this dni
function slotForDni(challenge, dni){
  if(challenge.player1.dni === dni) return 'player1';
  if(challenge.player2.dni === dni) return 'player2';
  return null;
}
function otherSlot(slot){ return slot === 'player1' ? 'player2' : 'player1'; }

// Procesa la respuesta del jugador cuyo turno es.
// - isBonus=true: estaba jugando por ganar una regla de vida (la eligió él mismo).
// - isBonus=false: pregunta normal, la que tocó al girar la ruleta (topicRuleId
//   guarda qué regla/tema tocó, solo para mostrarlo en el historial).
async function submitChallengeAnswer(challengeId, dni, isCorrect, isBonus, ruleId){
  const ref = challengesCol().doc(challengeId);
  return fbDb.runTransaction(async (tx) => {
    const doc = await tx.get(ref);
    if(!doc.exists) throw new Error('El desafío ya no existe.');
    const data = doc.data();
    if(data.status !== 'active') throw new Error('Este desafío ya no está activo.');
    if(data.currentTurn !== dni) throw new Error('No es tu turno.');

    const mySlot = slotForDni(data, dni);
    if(!mySlot) throw new Error('No participás de este desafío.');

    const answers = Array.isArray(data.answers) ? data.answers.slice() : [];
    answers.push({
      playerDni: dni, correct: !!isCorrect,
      isBonus: !!isBonus, ruleId: ruleId || null,
      at: new Date().toISOString()
    });
    if(answers.length > 200) answers.splice(0, answers.length - 200);

    const player = Object.assign({}, data[mySlot]);
    let streak = data.streak || 0;
    let currentTurn = data.currentTurn;
    let pendingRuleChoice = false;
    let status = data.status;
    let winnerDni = data.winnerDni || null;

    if(isBonus){
      if(isCorrect){
        const rulesWon = Array.isArray(player.rulesWon) ? player.rulesWon.slice() : [];
        if(!rulesWon.includes(ruleId)) rulesWon.push(ruleId);
        player.rulesWon = rulesWon;
        streak = 0;
        if(rulesWon.length >= 9){
          status = 'finished';
          winnerDni = dni;
        }
        // sigue el mismo turno
      } else {
        streak = 0;
        currentTurn = (mySlot === 'player1') ? data.player2.dni : data.player1.dni;
      }
    } else {
      if(isCorrect){
        streak += 1;
        if(streak >= 4){
          pendingRuleChoice = true;
        }
      } else {
        streak = 0;
        currentTurn = (mySlot === 'player1') ? data.player2.dni : data.player1.dni;
      }
    }

    tx.update(ref, {
      answers,
      streak,
      currentTurn,
      pendingRuleChoice,
      status,
      winnerDni,
      [mySlot]: player
    });
  });
}
