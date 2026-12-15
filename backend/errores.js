// PostgreSQL devuelve el código 23505 cuando se viola una clave única.
// En `detail` indica las columnas: 'Key (email)=(x@y.com) already exists.'
// Devuelve el texto de las columnas duplicadas, o null si no es un duplicado.
function campoDuplicado(err) {
  if (!err || err.code !== '23505') return null;
  const m = /Key \(([^)]+)\)/.exec(err.detail || '');
  return m ? m[1] : err.constraint || '';
}

module.exports = { campoDuplicado };
