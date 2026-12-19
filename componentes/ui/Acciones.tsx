import type { AccionSitio } from "@/schemas/sitio";

/** Botones de acción de una sección. Cada uno lleva a un destino real. */
export function Acciones({ acciones }: { acciones: AccionSitio[] }) {
  if (acciones.length === 0) return null;

  return (
    <p className="acciones">
      {acciones.map((accion) => (
        <a key={accion.destino} href={accion.destino} data-enfasis={accion.enfasis}>
          {accion.etiqueta}
        </a>
      ))}
    </p>
  );
}
