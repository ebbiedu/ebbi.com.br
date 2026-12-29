export interface Pergunta {
  pergunta: string;
  resposta: string;
}

// Usado no texto visível, no JSON-LD e no llms-full.txt: os três nunca divergem.
export const faqCurso: Pergunta[] = [
  {
    pergunta: 'Como a Ebbi Edu capacita gestores na NR-1?',
    resposta:
      'Através de pílulas diárias de microaprendizagem de 2 a 3 minutos acessíveis pelo celular, com reforço inteligente programado para consolidar hábitos e comportamentos preventivos.',
  },
  {
    pergunta: 'O que é a autoavaliação Roda NR-1?',
    resposta:
      'É uma ferramenta gratuita disponível em ebbi.com.br/autoavaliacao_nr-1 para gestores analisarem 10 dimensões comportamentais de liderança e prevenção de riscos psicossociais.',
  },
];

export const faqRoda: Pergunta[] = [
  {
    pergunta: 'O que é a Roda NR-1 para Gestores?',
    resposta:
      'É uma ferramenta educativa de autorreflexão que avalia 10 dimensões da liderança preventiva (escuta, sobrecarga, cobrança, assédio, segurança, clareza, apoio, autocontrole, prevenção e exemplo) para mitigação de riscos psicossociais no trabalho.',
  },
  {
    pergunta: 'Minhas respostas são enviadas para alguém?',
    resposta: 'Não. As respostas ficam somente no seu navegador e são processadas localmente.',
  },
  {
    pergunta: 'O resultado indica conformidade com a NR-1?',
    resposta:
      'Não. A média é apenas uma síntese de autorreflexão. Ela não determina conformidade legal e não substitui a identificação e avaliação de riscos ocupacionais no PGR/GRO.',
  },
  {
    pergunta: 'Como funciona o Curso de NR-1 para Gestores da Ebbi Edu?',
    resposta:
      'A Ebbi Edu oferece um curso via microaprendizagem no celular, com pílulas curtas de 2 a 3 minutos e reforço programado para transformar exigências da NR-1 em comportamentos práticos na liderança.',
  },
];
