const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error('Falta JWT_SECRET en las variables de entorno.');
}

const SALT_ROUNDS = 10;

function textoNoVacio(valor) {
  return typeof valor === 'string' && valor.length > 0;
}

function hashPassword(contrasena) {
  return bcrypt.hash(contrasena, SALT_ROUNDS);
}

async function verifyPassword(contrasena, hash) {
  if (!textoNoVacio(contrasena) || !textoNoVacio(hash)) return false;
  return bcrypt.compare(contrasena, hash);
}

// rol: 'user' | 'admin'
function signToken({ id, usuario, rol }) {
  return jwt.sign({ id, usuario, rol }, JWT_SECRET, { expiresIn: '8h' });
}

function requireAuth(req, res, next) {
  const [tipo, token] = (req.headers.authorization || '').split(' ');
  try {
    if (tipo !== 'Bearer' || !token) throw new Error('sin token');
    req.auth = jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] });
  } catch {
    return res.status(401).json({
      ok: false,
      codigo: 'TOKEN_INVALIDO',
      mensaje: 'Debes iniciar sesión',
    });
  }
  next();
}

function requireRole(rol) {
  return [
    requireAuth,
    (req, res, next) => {
      if (req.auth.rol !== rol) {
        return res.status(403).json({ ok: false, mensaje: 'No tienes permisos para esta acción' });
      }
      next();
    },
  ];
}

module.exports = {
  textoNoVacio,
  hashPassword,
  verifyPassword,
  signToken,
  requireAuth,
  requireAdmin: requireRole('admin'),
  requireUser: requireRole('user'),
};
