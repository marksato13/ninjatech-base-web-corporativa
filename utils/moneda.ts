/**
 * Formato de soles. Los montos viajan en céntimos enteros, nunca en flotante:
 * un redondeo mal hecho descuadra una caja (03-CAPAS-BASE).
 */
export function formatearSoles(centimos: number): string {
  if (!Number.isSafeInteger(centimos)) {
    throw new TypeError(`El monto debe ser un entero en céntimos; llegó ${centimos}`);
  }
  const signo = centimos < 0 ? "-" : "";
  const absoluto = Math.abs(centimos);
  const soles = Math.trunc(absoluto / 100).toLocaleString("en-US");
  const resto = String(absoluto % 100).padStart(2, "0");
  return `${signo}S/ ${soles}.${resto}`;
}
