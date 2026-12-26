// Mapeo aproximado: qué procedimientos (categorías de preguntas) se relacionan con
// cada una de las 9 Reglas para Salvar Vidas. Se usa para elegir una pregunta "de bonus"
// relacionada al tema cuando el jugador elige una regla, en el Desafío 1 a 1.
// Los procedimientos que no se pudieron relacionar claramente con ninguna regla se
// repartieron igual entre las 9 (para no dejarlos afuera del juego), de forma fija.
const RULE_CATEGORY_MAP = {
  "excavaciones": [
    "duc005",
    "duc009",
    "duc010",
    "duc011",
    "ob001",
    "ob058",
    "com001",
    "duc015",
    "gen023",
    "gen043",
    "ob007",
    "ob036",
    "ob060"
  ],
  "linea_fuego": [
    "duc007",
    "duc008",
    "gen027",
    "gen030",
    "ob029",
    "ob045",
    "ob064",
    "du001",
    "gen056",
    "gen024",
    "gen045",
    "ob011",
    "ob042",
    "ob061"
  ],
  "cargas_suspendidas": [
    "izaje",
    "gen046",
    "gen052",
    "ob005",
    "ob033",
    "duc002",
    "gen001",
    "gen025",
    "gen047",
    "ob013",
    "ob043",
    "ob062"
  ],
  "espacios_confinados": [
    "gen017",
    "gen041",
    "ob021",
    "ob057",
    "duc003",
    "gen004",
    "gen032",
    "gen053",
    "ob014",
    "ob048",
    "ob069"
  ],
  "aislamiento_energia": [
    "gen005",
    "gen029",
    "ic018",
    "lmt001",
    "duc004",
    "gen011",
    "gen033",
    "ic019",
    "ob016",
    "ob049",
    "ob071"
  ],
  "permiso_trabajo": [
    "gen008",
    "gen026",
    "gen028",
    "gen050",
    "duc006",
    "gen012",
    "gen036",
    "ic020",
    "ob018",
    "ob051",
    "ob073"
  ],
  "trabajos_altura": [
    "altura",
    "gen022",
    "gen040",
    "lmt002",
    "lmt003",
    "lmt004",
    "ob006",
    "duc012",
    "gen016",
    "gen037",
    "ic021",
    "ob027",
    "ob052",
    "ob074"
  ],
  "seguridad_vial": [
    "gen006",
    "gen007",
    "gen009",
    "gen031",
    "gen054",
    "gen055",
    "log001",
    "ob075",
    "duc013",
    "gen018",
    "gen038",
    "ob002",
    "ob030",
    "ob053",
    "pre001"
  ],
  "adicciones": [
    "gen021",
    "gen048",
    "duc014",
    "gen020",
    "gen039",
    "ob004",
    "ob034",
    "ob059"
  ]
};
