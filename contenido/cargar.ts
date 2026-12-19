import { asignarAnclas } from "@/lib/anclas";
import { EsquemaSitio, type Sitio } from "@/schemas/sitio";
import datos from "./sitio.json";

/**
 * Carga y valida el contenido del sitio en tiempo de construcción.
 * Si `sitio.json` no cumple el esquema, el build falla con la ruta exacta del campo.
 */
function cargar(): Sitio {
  const resultado = EsquemaSitio.safeParse(datos);

  if (!resultado.success) {
    const detalle = resultado.error.issues
      .map((problema) => `  · ${problema.path.join(".") || "(raíz)"}: ${problema.message}`)
      .join("\n");
    throw new Error(
      `El contenido de contenido/sitio.json no cumple el esquema:\n${detalle}\n\n` +
        `Revisa schemas/sitio.ts para ver qué espera cada campo.`,
    );
  }

  return resultado.data;
}

export const sitio = cargar();

/** Ancla de cada sección de la portada, en el mismo orden. */
export const anclasPortada = asignarAnclas(sitio.portada);

/**
 * Comprueba que todo destino interno apunte a algo que existe.
 * Un enlace muerto en la portada de un cliente es un defecto de entrega.
 */
export function verificarDestinos(contenido: Sitio = sitio): void {
  const anclasDisponibles = new Set(asignarAnclas(contenido.portada).map((a) => `#${a}`));
  const rutasDisponibles = new Set<string>(["/", ...contenido.paginas.map((p) => p.ruta)]);

  const acciones = contenido.portada.flatMap((s) => ("acciones" in s ? s.acciones : []));
  const rotos: string[] = [];

  for (const elemento of [...contenido.navegacion, ...contenido.pie.enlaces, ...acciones]) {
    const destino = elemento.destino;
    if (/^(https?:|mailto:|tel:)/.test(destino)) continue;

    if (destino.startsWith("#")) {
      if (!anclasDisponibles.has(destino)) {
        rotos.push(`«${elemento.etiqueta}» apunta a ${destino}, que no existe en la portada`);
      }
      continue;
    }

    if (!rutasDisponibles.has(destino)) {
      rotos.push(`«${elemento.etiqueta}» apunta a ${destino}, que no está declarada en paginas`);
    }
  }

  if (rotos.length > 0) {
    throw new Error(`Hay enlaces sin destino:\n${rotos.map((r) => `  · ${r}`).join("\n")}`);
  }
}
