/**
 * Asigna un ancla única a cada sección, en orden.
 *
 * Regla: el ancla explícita manda; si falta, la primera sección de un tipo usa el
 * tipo y las siguientes `tipo-2`, `tipo-3`. Dos anclas iguales detienen el build.
 *
 * Sin dependencias a propósito: se prueba con `node --test` sin compilar nada.
 */
export function asignarAnclas(secciones: ReadonlyArray<{ tipo: string; ancla?: string }>): string[] {
  const vistas = new Map<string, number>();
  const usadas = new Set<string>();
  const resultado: string[] = [];

  for (const seccion of secciones) {
    let ancla = seccion.ancla;
    if (!ancla) {
      const n = (vistas.get(seccion.tipo) ?? 0) + 1;
      vistas.set(seccion.tipo, n);
      ancla = n === 1 ? seccion.tipo : `${seccion.tipo}-${n}`;
    }
    if (usadas.has(ancla)) {
      throw new Error(`Dos secciones de la portada comparten el ancla «${ancla}». Ponle a una un "ancla" distinta.`);
    }
    usadas.add(ancla);
    resultado.push(ancla);
  }

  return resultado;
}
