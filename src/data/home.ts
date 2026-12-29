export interface Item {
  titulo: string;
  texto: string;
}

export const beneficios: (Item & { icone: 'alvo' | 'seta' | 'cultura' })[] = [
  {
    icone: 'alvo',
    titulo: 'Prevenir riscos',
    texto: 'Reconheça sinais de sobrecarga, conflito e práticas que fragilizam a segurança psicológica.',
  },
  {
    icone: 'seta',
    titulo: 'Agir com segurança',
    texto: 'Transforme as exigências da NR-1 em decisões práticas para a rotina da liderança.',
  },
  {
    icone: 'cultura',
    titulo: 'Fortalecer a cultura',
    texto:
      'Desenvolva gestores mais conscientes, consistentes e preparados para cuidar das pessoas e dos resultados.',
  },
];

export const plataforma: Item[] = [
  { titulo: 'Visão clara da jornada', texto: 'Módulos e Ebbicards organizados por temas essenciais.' },
  {
    titulo: 'Progresso visível',
    texto: 'Indicadores de tempo, resultado e acertos estimulam a continuidade.',
  },
  { titulo: 'Acesso onde estiver', texto: 'Experiência responsiva para aprender no ritmo do trabalho.' },
];

export const metodo: Item[] = [
  {
    titulo: 'Conteúdo curto',
    texto: 'Ebbicards objetivos, pensados para caber na rotina e serem acessados pelo celular.',
  },
  {
    titulo: 'Reforço programado',
    texto: 'Repetições inteligentes ajudam o conhecimento a permanecer disponível no momento de agir.',
  },
  {
    titulo: 'Aplicação real',
    texto: 'Situações, perguntas e reflexões conectam a norma aos desafios cotidianos do gestor.',
  },
];
