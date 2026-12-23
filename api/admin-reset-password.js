// Función serverless de Vercel: restablece "de verdad" la contraseña de un usuario.
// La llama el panel de administrador de la app (ver adminResetPassword en auth.js).
//
// Requiere, configuradas como variables de entorno en Vercel (Project Settings ->
// Environment Variables), las credenciales de una cuenta de servicio de Firebase:
//   FIREBASE_PROJECT_ID
//   FIREBASE_CLIENT_EMAIL
//   FIREBASE_PRIVATE_KEY
// Esos tres valores salen del archivo JSON que genera Firebase en:
//   Firebase Console -> ícono de engranaje -> Configuración del proyecto
//   -> pestaña "Cuentas de servicio" -> "Generar nueva clave privada".
// Son credenciales sensibles: nunca deben subirse al repositorio ni compartirse
// por chat, solo cargarse directamente en Vercel.

const admin = require('firebase-admin');

const EMAIL_DOMAIN = 'ops-trivia.app';
// Mismo listado que ADMIN_DNIS en index.html. Si agregás un admin ahí, agregalo acá también.
const ADMIN_DNIS = ['42806344'];

function isConfigured(){
  return !!(process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY);
}

if (isConfigured() && !admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')
    })
  });
}

function randomPassword(length){
  length = length || 10;
  // Sin caracteres ambiguos (0/O, 1/l/I) para que sea fácil de dictar o transcribir.
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
  let out = '';
  for (let i = 0; i < length; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method_not_allowed' });
    return;
  }

  if (!isConfigured()) {
    res.status(501).json({ error: 'not_configured' });
    return;
  }

  try {
    const body = req.body || {};
    const idToken = body.idToken;
    const targetDni = (body.targetDni || '').toString().trim();

    if (!idToken || !targetDni) {
      res.status(400).json({ error: 'missing_fields' });
      return;
    }
    if (!/^[0-9]{7,8}$/.test(targetDni)) {
      res.status(400).json({ error: 'invalid_dni' });
      return;
    }

    // Quién pide el reseteo: se identifica por su propio token de Firebase (no por
    // nada que mande el cliente sin verificar), y su DNI sale del email interno
    // (dni{DNI}@ops-trivia.app), así que no hace falta consultar Firestore para esto.
    const decoded = await admin.auth().verifyIdToken(idToken);
    const callerEmail = decoded.email || '';
    const match = callerEmail.match(/^dni(\d+)@/);
    const callerDni = match ? match[1] : null;

    if (!callerDni || !ADMIN_DNIS.includes(callerDni)) {
      res.status(403).json({ error: 'not_admin' });
      return;
    }

    const targetEmail = `dni${targetDni}@${EMAIL_DOMAIN}`;
    let userRecord;
    try {
      userRecord = await admin.auth().getUserByEmail(targetEmail);
    } catch (e) {
      res.status(404).json({ error: 'user_not_found' });
      return;
    }

    const tempPassword = randomPassword(10);
    await admin.auth().updateUser(userRecord.uid, { password: tempPassword });

    res.status(200).json({ ok: true, dni: targetDni, tempPassword });
  } catch (e) {
    console.error('admin-reset-password error', e);
    res.status(500).json({ error: 'internal_error' });
  }
};
