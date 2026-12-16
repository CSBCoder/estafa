// ESTAFA · configuración de la Lotería ESTAFA del Niño. La edita Josemi; la web lo calcula todo.
window.LOTERIA = {
  nombre: "Lotería ESTAFA del Niño",
  desde: "2026-12-15",          // primer día del bloque 5 (cada SH ganada en estos días es un boleto)
  hasta: "2026-12-28",          // último día del bloque 5
  cifras: 4,                    // números de 0000 a 9999, uno distinto por boleto
  sorteo: "2027-01-06",
  sorteo_nombre: "Lotería del Niño",
  moneda: "cc",

  // Bote: lo pone Josemi aparte del presupuesto de ESTAFA. Las donaciones lo suben y se reparten con los mismos %.
  bote_base: 500000,
  reparto: [["Primer premio", 0.5], ["Segundo premio", 0.3], ["Tercer premio", 0.2]],
  donaciones: [
    // {quien: "Nombre", cc: 50000},
  ],

  // Quien comenta y/o da endorse al artículo multiplica sus boletos. Pon aquí sus Citizen ID.
  multiplicador: 2,
  minimo_con_bonus: 0,          // boletos mínimos para quien comenta aunque no tenga SH (0 = no hay mínimo)
  bonus: [
    // 9049098,
  ],

  // Los números se reparten al azar con esta semilla. Mientras cerrada sea false la web solo enseña cuántos
  // boletos lleva cada uno; con cerrada: true (después del 28 dic y con la lista de bonus completa) salen los números.
  semilla: "ESTAFA-NINO-2027",
  cerrada: false,

  // Números premiados del Niño (1.º, 2.º y 3.º), completos o solo las últimas cifras. Si un número no lo tiene
  // ningún boleto, ese premio queda desierto y su dinero pasa a la caja de ESTAFA.
  resultado: [null, null, null]
};
