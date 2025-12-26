import type { Location, Threat, NPC } from "../../types";

export const LOCATIONS: Location[] = [
  { name: 'Hospital Abandonado', desc: 'Corredores escuros com macas enferrujadas' },
  { name: 'Mansão Isolada', desc: 'Propriedade decadente no meio da floresta' },
  { name: 'Escola Municipal', desc: 'Prédio antigo com histórico sombrio' },
  { name: 'Cemitério Municipal', desc: 'Túmulos antigos e mausoléus esquecidos' },
  { name: 'Fábrica Desativada', desc: 'Maquinário enferrujado e silêncio pesado' },
  { name: 'Igreja Abandonada', desc: 'Vitrais quebrados e bancos empoeirados' },
  { name: 'Túneis de Esgoto', desc: 'Labirinto úmido sob a cidade' },
  { name: 'Casa de Família', desc: 'Residência comum com atmosfera opressiva' }
];

export const THREATS: Threat[] = [
  { name: 'Criatura do Sangue', element: 'Sangue', desc: 'Entidade carnívora sedenta por vida' },
  { name: 'Manifestação da Morte', element: 'Morte', desc: 'Presença que drena a vitalidade' },
  { name: 'Aberração do Conhecimento', element: 'Conhecimento', desc: 'Ser que desafia a sanidade' },
  { name: 'Culto do Medo', element: 'Medo', desc: 'Fanáticos servindo entidades' },
  { name: 'Espírito Atormentado', element: 'Morte', desc: 'Alma presa por trauma violento' },
  { name: 'Parasita Dimensional', element: 'Energia', desc: 'Criatura que se alimenta de energia vital' },
  { name: 'Amalgama de Carne', element: 'Sangue', desc: 'Fusão grotesca de múltiplas vítimas' }
];

export const NPCS: NPC[] = [
  { name: 'Sobrevivente em Choque', role: 'Testemunha', trait: 'Traumatizado e confuso' },
  { name: 'Pesquisador Obcecado', role: 'Informante', trait: 'Sabe demais para o próprio bem' },
  { name: 'Padre Local', role: 'Aliado', trait: 'Fé abalada mas resiliente' },
  { name: 'Policial Corrupto', role: 'Obstáculo', trait: 'Esconde algo importante' },
  { name: 'Médium Charlatan', role: 'Duvidoso', trait: 'Pode ser fraude ou real' },
  { name: 'Parente da Vítima', role: 'Cliente', trait: 'Desesperado por respostas' },
  { name: 'Ocultista Veterano', role: 'Mentor', trait: 'Conhecimento perigoso' }
];

export const HOOKS = [
  'Desaparecimentos inexplicáveis nas últimas semanas',
  'Mortes suspeitas com marcas estranhas nos corpos',
  'Relatos de vozes e aparições noturnas',
  'Vítimas encontradas em estado catatônico',
  'Símbolos ocultistas descobertos na cena',
  'Animais mortos em círculo ao redor da área'
];

export const COMPLICATIONS = [
  'A polícia está investigando e pode atrapalhar',
  'Um rival chega ao local antes dos agentes',
  'O local será demolido/fechado em 48 horas',
  'Uma tempestade isola a área',
  'Civis inocentes estão em perigo iminente',
  'A entidade está se fortalecendo rapidamente'
];

export const CLUES = [
  'Diário com anotações perturbadoras',
  'Fotografias revelando presenças invisíveis',
  'Gravação de áudio com vozes distorcidas',
  'Objeto ritual escondido',
  'Manchas de sangue que formam padrões',
  'Testemunho contraditório de testemunha',
  'Marca de queimadura em formato de símbolo'
];

export const DIFFICULTY_CONFIG = {
  facil: { threatCount: 1, npcCount: 2, clueCount: 4, complicationCount: 1 },
  media: { threatCount: 1, npcCount: 3, clueCount: 3, complicationCount: 2 },
  dificil: { threatCount: 2, npcCount: 4, clueCount: 2, complicationCount: 3 }
};