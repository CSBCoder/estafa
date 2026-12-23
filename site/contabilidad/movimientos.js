// ESTAFA · contabilidad del concurso "¡Despega del fondo!". Esta es la "base de datos": edítala aquí.
// tipo: donacion (+), premios (−), devolucion (+), gasto (−). El importe va siempre en positivo.
// fecha: "AAAA-MM-DD" o, si no se sabe el día, "AAAA-MM". torneo: número de bloque o null.
// Apunta los movimientos en orden: la página los muestra tal cual y va sumando el saldo.
window.CONTA = {
  moneda: "cc",
  tope_bloque: 400000,   // tope con el que se calculan los bloques desde el 3 (los bloques 1 y 2 tenían 600.000)
  movimientos: [
    {fecha: "2026-10",    tipo: "donacion",   quien: "Divo",        torneo: null, concepto: "Donación inicial", importe: 1000000, nota: ""},
    {fecha: "2026-10",    tipo: "donacion",   quien: "Calvosotelo", torneo: null, concepto: "Donación",         importe: 200000,  nota: ""},
    {fecha: "2026-10",    tipo: "donacion",   quien: "gatoflauta",  torneo: null, concepto: "Donación",         importe: 100000,  nota: ""},
    {fecha: "2026-11-03", tipo: "premios",    quien: "",            torneo: 1,    concepto: "Premios del bloque 1 (20 oct – 2 nov)", importe: 599989, nota: "Cifra calculada por la web (tope de 600.000)"},
    {fecha: "2026-11",    tipo: "devolucion", quien: "",            torneo: 1,    concepto: "Premios del bloque 1 no aceptados", importe: 202994, nota: "Total devuelto al final"},
    {fecha: "2026-11-14", tipo: "donacion",   quien: "Calvosotelo", torneo: null, concepto: "Donación",         importe: 100000,  nota: ""},
    {fecha: "2026-11-17", tipo: "premios",    quien: "",            torneo: 2,    concepto: "Premios del bloque 2 (3–16 nov)", importe: 599999, nota: "Pagado. Si alguien lo devuelve, apuntar la devolución"},
    {fecha: "2026-11",    tipo: "donacion",   quien: "AL Toni",     torneo: null, concepto: "Donación",         importe: 40000,   nota: "Falta el día exacto"},
    {fecha: "2026-12",    tipo: "donacion",   quien: "moas",        torneo: null, concepto: "Donación",         importe: 400000,  nota: ""},
    {fecha: "2026-12-05", tipo: "devolucion", quien: "",            torneo: 2,    concepto: "Devoluciones (cuadre de caja)", importe: 83847, nota: "Diferencia entre la caja real (926.853) y la calculada (843.006)"},
    {fecha: "2026-12",    tipo: "donacion",   quien: "Calvosotelo", torneo: null, concepto: "Donación",         importe: 200000,  nota: ""},
    {fecha: "2026-12",    tipo: "devolucion", quien: "",            torneo: 2,    concepto: "Premios no aceptados", importe: 47226, nota: "Apuntado al bloque 2 (el último pagado)"},
    {fecha: "2026-12",    tipo: "premios",    quien: "",            torneo: 3,    concepto: "Premios del bloque 3 (17–30 nov)", importe: 396480, nota: "31 premiados, factor ×0,56, sin recorte (tope 400.000)"},
    {fecha: "2026-12-13", tipo: "devolucion", quien: "",            torneo: 2,    concepto: "Premios del bloque 2 cancelados", importe: 45325, nota: "Cuadre de caja: real 822.924, calculado 777.599"},
    {fecha: "2026-12-13", tipo: "donacion",   quien: "Josemi",      torneo: null, concepto: "Donación del organizador", importe: 100000, nota: ""},
    {fecha: "2026-12-16", tipo: "devolucion", quien: "",            torneo: 3,    concepto: "Premios del bloque 3 caducados", importe: 89600, nota: "8 donaciones no aceptadas (day 6.966): Meditation Mode, x7BlueSea Vargas2Sfc, KOL1N, l3vant1n, Victor Rodriguez Balseiro, Sergio Salvage, sergio ramon, Personahumana"},
    {fecha: "2026-12-19", tipo: "premios",    quien: "",            torneo: 4,    concepto: "Premios del bloque 4 (1–14 dic)", importe: 400005, nota: "20 premiados, factor ×1,05, recortados al 63 % por el tope de 400.000"},
    {fecha: "2026-12-22", tipo: "devolucion", quien: "",            torneo: 4,    concepto: "Premios del bloque 4 caducados", importe: 128478, nota: "5 donaciones no aceptadas (day 6.972): Fbforce 59.603, tolosa1975 34.437, Napoleon Empotraparte IV 19.868, Tardivas 10.596, Paulo.Freire 3.974"}
  ]
};
