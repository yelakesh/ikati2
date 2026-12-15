// Las imágenes nuevas se guardan como URL completa (Supabase Storage).
// Las antiguas solo tienen el nombre del archivo, que estaba en el servidor.
export function urlImagen(base: string, carpeta: string, valor: string | null | undefined): string {
  if (!valor) return '';
  return valor.startsWith('http') ? valor : `${base}/${carpeta}/${valor}`;
}
