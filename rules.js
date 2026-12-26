// Las 9 Reglas para Cuidar Vidas de OPS S.R.L. Se usan como "insignias" (estilo sticker
// de Preguntados) que cada jugador va ganando durante un Desafío 1 a 1: al llegar a 4
// respuestas correctas seguidas, el jugador elige una de estas reglas e intenta
// ganarla respondiendo una pregunta más. El primero en juntar las 9 gana la partida.
// Los logos (badges/*.png) y los colores están tomados del material oficial de la
// empresa ("Reglas para Cuidar Vidas de OPS S.R.L.").

const LIFE_RULES = [
  {
    id: 'seguridad_vial',
    name: 'Seguridad Vial',
    tagline: 'Tu familia te espera, atate a la vida',
    color: '#127c3b',
    icon: 'badges/seguridad_vial.png'
  },
  {
    id: 'permiso_trabajo',
    name: 'Permiso de Trabajo',
    tagline: 'Analizá los riesgos',
    color: '#99a147',
    icon: 'badges/permiso_trabajo.png'
  },
  {
    id: 'espacios_confinados',
    name: 'Espacios Confinados',
    tagline: 'Trabajá con un compañero',
    color: '#b06e38',
    icon: 'badges/espacios_confinados.png'
  },
  {
    id: 'excavaciones',
    name: 'Excavaciones',
    tagline: 'Hacé sólo lo planificado',
    color: '#9f442e',
    icon: 'badges/excavaciones.png'
  },
  {
    id: 'linea_fuego',
    name: 'Área de Proyección y Contacto',
    tagline: 'Usá los EPP siempre',
    color: '#ba4142',
    icon: 'badges/linea_fuego.png'
  },
  {
    id: 'cargas_suspendidas',
    name: 'Cargas Suspendidas',
    tagline: 'No cruces por la zona de peligro',
    color: '#793c6c',
    icon: 'badges/cargas_suspendidas.png'
  },
  {
    id: 'aislamiento_energia',
    name: 'Aislamiento de Energía',
    tagline: 'Verificá siempre que esté bloqueado y etiquetado',
    color: '#3b5070',
    icon: 'badges/aislamiento_energia.png'
  },
  {
    id: 'trabajos_altura',
    name: 'Trabajos en Altura',
    tagline: 'Usá siempre tu arnés y amarrá tus herramientas',
    color: '#3c7b84',
    icon: 'badges/trabajos_altura.png'
  },
  {
    id: 'adicciones',
    name: 'Adicciones',
    tagline: 'Te controlamos para cuidarte',
    color: '#686b7e',
    icon: 'badges/adicciones.png'
  }
];

function getLifeRuleById(id){
  return LIFE_RULES.find(r => r.id === id) || null;
}
