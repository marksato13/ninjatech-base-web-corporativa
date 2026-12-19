/** Las fechas se guardan en UTC y se convierten a America/Lima solo al mostrarlas. */
const ZONA = "America/Lima";

export function fechaLima(instanteUtc: string | Date): string {
  const fecha = typeof instanteUtc === "string" ? new Date(instanteUtc) : instanteUtc;
  if (Number.isNaN(fecha.getTime())) throw new RangeError(`Fecha no válida: ${String(instanteUtc)}`);
  return new Intl.DateTimeFormat("es-PE", {
    timeZone: ZONA,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(fecha);
}
