// Las 9 Reglas para Salvar Vidas de OPS. Se usan como "insignias" (estilo sticker de
// Preguntados) que cada jugador va ganando durante un Desafío 1 a 1: al llegar a 4
// respuestas correctas seguidas, el jugador elige una de estas reglas e intenta
// ganarla respondiendo una pregunta más. El primero en juntar las 9 gana la partida.
// Los iconos son ilustraciones propias (no una reproducción del póster de la empresa).

const LIFE_RULES = [
  {
    id: 'excavaciones',
    name: 'Excavaciones',
    color: '#a8432f',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16"/><path d="M6 20l2-7h8l2 7"/><path d="M9 13l2-6 3 1-1 5"/><circle cx="16" cy="6" r="2"/></svg>'
  },
  {
    id: 'linea_fuego',
    name: 'Área de Proyección y Contacto',
    color: '#c0392b',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>'
  },
  {
    id: 'cargas_suspendidas',
    name: 'Cargas Suspendidas',
    color: '#6c4ba6',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v6"/><path d="M9 8a3 3 0 0 0 6 0"/><path d="M7 11l-2 3v4a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-4l-2-3"/><path d="M7 15h10"/></svg>'
  },
  {
    id: 'espacios_confinados',
    name: 'Espacios Confinados',
    color: '#d98a2e',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v9a7 3 0 0 0 14 0V6"/><circle cx="12" cy="14" r="2.2"/><path d="M12 16.2V20"/></svg>'
  },
  {
    id: 'aislamiento_energia',
    name: 'Aislamiento de Energía',
    color: '#1f7a74',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><circle cx="12" cy="15.5" r="1.4"/></svg>'
  },
  {
    id: 'permiso_trabajo',
    name: 'Permiso de Trabajo',
    color: '#5a8f3c',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="1.5"/><path d="M9 3.5h6v2H9z"/><path d="M8 11l2 2 4-4M8 16h6"/></svg>'
  },
  {
    id: 'trabajos_altura',
    name: 'Trabajos en Altura',
    color: '#2b6ca3',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4.5" r="2"/><path d="M12 7v6M12 13l-4 6M12 13l4 6M8 10h8"/><path d="M4 3v18M20 3v18" stroke-dasharray="2 2"/></svg>'
  },
  {
    id: 'seguridad_vial',
    name: 'Seguridad Vial',
    color: '#8a8a2e',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16l1.5-5.5A2 2 0 0 1 7.4 9h9.2a2 2 0 0 1 1.9 1.5L20 16"/><rect x="3.5" y="16" width="17" height="4" rx="1.3"/><circle cx="7.5" cy="20" r="1.3"/><circle cx="16.5" cy="20" r="1.3"/></svg>'
  },
  {
    id: 'adicciones',
    name: 'Adicciones',
    color: '#2a3a6b',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2h4v4l3 4v9a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2v-9l3-4z"/><path d="M9 13h6"/><path d="M3 3l18 18" stroke="#fff"/></svg>'
  }
];

function getLifeRuleById(id){
  return LIFE_RULES.find(r => r.id === id) || null;
}
