// Lógica de "Desafiar a otro jugador": duelo 1 a 1 estilo Preguntados.
// - El que desafía arranca primero.
// - Se usan TODOS los procedimientos (sin elegir), con una cola de preguntas
//   compartida y barajada una sola vez al crear el desafío: así ambos jugadores
//   responden exactamente las mismas preguntas.
// - Mientras un jugador responde bien, sigue jugando. Al errar, le toca al rival.
// - Cada 4 respuestas correctas seguidas, el jugador elige una de las 9 Reglas
//   para Salvar Vidas que todavía no ganó, y la siguiente pregunta es "de bonus"
//   para esa regla: si la responde bien, gana la regla y sigue jugando; si la
//   responde mal, pierde el turno (la regla queda disponible para probar de nuevo).
// - Gana el desafío quien junta las 9 reglas primero.

// Guardamos solo una REFERENCIA liviana (catId + índice) por pregunta, no el
// contenido completo: así la cola de ~1070 preguntas pesa unos pocos KB y no
// se acerca al límite de 1 MiB por documento de Firestore. El contenido real
// (texto, opciones, explicación) se resuelve en el cliente contra CATEGORIES
// (data.js), que ya está cargado igual que para el modo normal.
function buildSharedQuestionQueue(){
  const flat = [];
  CATEGORIES.forEach(c => {
    c.questions.forEach((q, qIdx) => {
      flat.push({ catId: c.id, qIdx });
    });
  });
  // shuffle (Fisher-Yates)
  for(let i = flat.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [flat[i], flat[j]] = [flat[j], flat[i]];
  }
  return flat;
}

// Resuelve una referencia de la cola {catId, qIdx} al contenido real de la pregunta.
function resolveQueueRef(ref){
  if(!ref) return null;
  const cat = CATEGORIES.find(c => c.id === ref.catId);
  if(!cat) return null;
  const q = cat.questions[ref.qIdx];
  if(!q) return null;
  return {
    catId: cat.id, catName: cat.name, catColor: cat.color,
    q: q.q, options: q.options, correct: q.correct, explanation: q.explanation
  };
}

// Elige una pregunta "de bonus" relacionada al tema de la regla de vida elegida
// (ver rule-category-map.js). Se elige en el momento, del lado del cliente: no
// hace falta que viaje por la cola compartida porque solo la juega quien eligió
// la regla. Si por algún motivo no hay mapeo cargado, cae en una pregunta cualquiera.
function pickBonusQuestion(ruleId){
  let catIds = (typeof RULE_CATEGORY_MAP !== 'undefined' && RULE_CATEGORY_MAP[ruleId]) || [];
  let pool = CATEGORIES.filter(c => catIds.includes(c.id));
  if(pool.length === 0) pool = CATEGORIES; // respaldo, no debería pasar
  const cat = pool[Math.floor(Math.random() * pool.length)];
  const qIdx = Math.floor(Math.random() * cat.questions.length);
  const q = cat.questions[qIdx];
  return {
    catId: cat.id, catName: cat.name, catColor: cat.color,
    q: q.q, options: q.options, correct: q.correct, explanation: q.explanation
  };
}

function challengesCol(){
  return fbDb.collection('challenges');
}

async function createChallenge(challengerDni, challengerName, challengedDniRaw){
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

  const queue = buildSharedQuestionQueue();

  const doc = {
    challengerDni, challengerName,
    challengedDni, challengedName: rivalProfile.displayName || challengedDni,
    // Arranca activo de una: el que desafía ya puede jugar su turno de inmediato,
    // no hace falta esperar a que el rival "acepte" (se pierde tiempo si no).
    status: 'active',
    createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    currentTurn: challengerDni,
    currentIndex: 0,
    streak: 0,
    pendingRuleChoice: false,
    pendingRuleId: null,
    player1: { dni: challengerDni, name: challengerName, rulesWon: [] },
    player2: { dni: challengedDni, name: rivalProfile.displayName || challengedDni, rulesWon: [] },
    answers: [],
    queue,
    winnerDni: null
  };
  const ref = await challengesCol().add(doc);
  return ref.id;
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

// Procesa la respuesta del jugador cuyo turno es. isBonus=true si estaba jugando por una regla.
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

    const queue = data.queue || [];
    const idx = data.currentIndex || 0;
    const answers = Array.isArray(data.answers) ? data.answers.slice() : [];
    answers.push({
      index: idx, playerDni: dni, correct: !!isCorrect,
      isBonus: !!isBonus, ruleId: isBonus ? ruleId : null,
      at: new Date().toISOString()
    });
    if(answers.length > 200) answers.splice(0, answers.length - 200);

    const player = Object.assign({}, data[mySlot]);
    let streak = data.streak || 0;
    let currentTurn = data.currentTurn;
    let pendingRuleChoice = false;
    let pendingRuleId = null;
    let status = data.status;
    let winnerDni = data.winnerDni || null;
    let nextIndex = idx + 1;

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

    // si se acabó la cola, volvemos a barajar (con las mismas preguntas) para no trabar la partida
    let newQueue = queue;
    if(nextIndex >= queue.length){
      const reshuffled = queue.slice();
      for(let i = reshuffled.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1));
        [reshuffled[i], reshuffled[j]] = [reshuffled[j], reshuffled[i]];
      }
      newQueue = queue.concat(reshuffled);
    }

    const update = {
      answers,
      currentIndex: nextIndex,
      streak,
      currentTurn,
      pendingRuleChoice,
      pendingRuleId,
      status,
      winnerDni,
      [mySlot]: player
    };
    if(newQueue !== queue) update.queue = newQueue;

    tx.update(ref, update);
  });
}
