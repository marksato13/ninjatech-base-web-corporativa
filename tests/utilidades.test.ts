import assert from "node:assert/strict";
import { test } from "node:test";
import { asignarAnclas } from "../lib/anclas.ts";
import { dniValido, rucValido } from "../utils/documento.ts";
import { fechaLima } from "../utils/fecha.ts";
import { formatearSoles } from "../utils/moneda.ts";

test("anclas: la primera usa el tipo, las repetidas se numeran", () => {
  assert.deepEqual(asignarAnclas([{ tipo: "texto" }, { tipo: "servicios" }, { tipo: "texto" }]), [
    "texto",
    "servicios",
    "texto-2",
  ]);
});

test("anclas: el ancla explícita manda", () => {
  assert.deepEqual(asignarAnclas([{ tipo: "texto", ancla: "metodo" }, { tipo: "texto" }]), ["metodo", "texto"]);
});

test("anclas: dos iguales detienen el build", () => {
  assert.throws(() => asignarAnclas([{ tipo: "texto" }, { tipo: "preguntas", ancla: "texto" }]), /comparten el ancla/);
});

test("RUC: acepta uno con dígito verificador correcto y rechaza el resto", () => {
  assert.equal(rucValido("20100047218"), true);
  assert.equal(rucValido("20100047219"), false);
  assert.equal(rucValido("30100047218"), false);
  assert.equal(rucValido("2010004721"), false);
});

test("DNI: exactamente 8 dígitos", () => {
  assert.equal(dniValido("12345678"), true);
  assert.equal(dniValido("1234567"), false);
  assert.equal(dniValido("1234567a"), false);
});

test("soles: céntimos enteros con separador de miles", () => {
  assert.equal(formatearSoles(123450), "S/ 1,234.50");
  assert.equal(formatearSoles(5), "S/ 0.05");
  assert.equal(formatearSoles(-100), "-S/ 1.00");
  assert.throws(() => formatearSoles(1.5), TypeError);
});

test("fecha: UTC se muestra en hora de Lima", () => {
  assert.match(fechaLima("2026-12-19T05:00:00Z"), /19\/12\/2026,? 00:00/);
});
