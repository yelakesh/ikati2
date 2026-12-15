// Almacenamiento de imágenes en Supabase Storage (bucket público "imagenes").
// Requiere en el entorno: SUPABASE_URL y SUPABASE_SERVICE_KEY (clave secreta, nunca en el frontend).
const crypto = require("crypto");

const BUCKET = "imagenes";
const EXTENSIONES = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp", "image/gif": ".gif" };

function config() {
  const base = (process.env.SUPABASE_URL || "").replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_KEY;
  if (!base || !key) throw new Error("Faltan SUPABASE_URL o SUPABASE_SERVICE_KEY");
  return { base, key };
}

function urlPublica(ruta) {
  const { base } = config();
  return `${base}/storage/v1/object/public/${BUCKET}/${ruta}`;
}

// Sube un archivo de multer (memoryStorage) y devuelve su URL pública.
async function subirImagen(file, carpeta) {
  const { base, key } = config();
  const ext = EXTENSIONES[file.mimetype];
  if (!ext) throw new Error("Formato de imagen no permitido");
  const ruta = `${carpeta}/${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;

  const res = await fetch(`${base}/storage/v1/object/${BUCKET}/${ruta}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      apikey: key,
      "Content-Type": file.mimetype,
      "Cache-Control": "public, max-age=31536000",
    },
    body: file.buffer,
  });
  if (!res.ok) throw new Error(`Supabase Storage respondió ${res.status}: ${await res.text()}`);
  return urlPublica(ruta);
}

// Borra una imagen subida a Storage a partir de su URL pública. Ignora URLs ajenas.
async function borrarImagen(url) {
  const marca = `/storage/v1/object/public/${BUCKET}/`;
  const i = (url || "").indexOf(marca);
  if (i === -1) return;
  const { base, key } = config();
  const ruta = url.slice(i + marca.length);
  const res = await fetch(`${base}/storage/v1/object/${BUCKET}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${key}`, apikey: key, "Content-Type": "application/json" },
    body: JSON.stringify({ prefixes: [ruta] }),
  });
  if (!res.ok) throw new Error(`No se pudo borrar ${ruta}: ${res.status}`);
}

module.exports = { subirImagen, borrarImagen, urlPublica, BUCKET };
