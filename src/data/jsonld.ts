import type { Pergunta } from './faq';

export function faqJsonLd(itens: Pergunta[]): object {
  return {
    '@type': 'FAQPage',
    mainEntity: itens.map((i) => ({
      '@type': 'Question',
      name: i.pergunta,
      acceptedAnswer: { '@type': 'Answer', text: i.resposta },
    })),
  };
}
