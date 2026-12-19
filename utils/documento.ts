/** Validación de documentos peruanos. Misma regla que el núcleo (nucleo/comun/documento.py). */

const PESOS_RUC = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2];
const PREFIJOS_RUC = ["10", "15", "16", "17", "20"];

/** RUC de 11 dígitos, prefijo de tipo de contribuyente y dígito verificador (módulo 11). */
export function rucValido(ruc: string): boolean {
  if (!/^\d{11}$/.test(ruc) || !PREFIJOS_RUC.some((p) => ruc.startsWith(p))) return false;
  const suma = PESOS_RUC.reduce((total, peso, i) => total + Number(ruc[i]) * peso, 0);
  let verificador = 11 - (suma % 11);
  if (verificador === 10) verificador = 0;
  else if (verificador === 11) verificador = 1;
  return verificador === Number(ruc[10]);
}

/** DNI: 8 dígitos. No tiene dígito verificador público que se pueda comprobar aquí. */
export function dniValido(dni: string): boolean {
  return /^\d{8}$/.test(dni);
}
