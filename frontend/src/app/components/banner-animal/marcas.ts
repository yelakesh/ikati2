import { environment } from '../../../environments/environment';
import { urlImagen } from '../../utils/imagen-url';

/** Marcas con logo presentes en una lista de productos (como mucho cuatro). */
export function marcasDe(productos: any[] | undefined): { nombre: string; imagen: string }[] {
  const unicas = new Map<string, { nombre: string; imagen: string }>();
  for (const p of productos ?? []) {
    if (p.marca?.imagen) {
      unicas.set(p.marca.nombre, {
        nombre: p.marca.nombre,
        imagen: urlImagen(environment.imagenesBase, 'imagenesMarcas', p.marca.imagen),
      });
    }
  }
  return [...unicas.values()].slice(0, 4);
}
