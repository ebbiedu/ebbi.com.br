import type { APIRoute } from 'astro';
import { absoluta, paginas, site } from '../config';
import { faqCurso, faqRoda, type Pergunta } from '../data/faq';
import { beneficios, metodo, plataforma, type Item } from '../data/home';
import { avisoClinico, dimensoes, escala } from '../data/roda';

function lista(itens: Item[]): string {
  return itens.map((i) => `- **${i.titulo}**: ${i.texto}`).join('\n');
}
function faq(itens: Pergunta[]): string {
  return itens.map((i) => `#### ${i.pergunta}\n\n${i.resposta}`).join('\n\n');
}

export const GET: APIRoute = () => {
  const texto: string = `# ${site.nome}

> ${site.descricao}

## Curso NR-1 para Gestores

Fonte: ${absoluta(paginas.inicio.caminho)}

Um curso prático para transformar riscos psicossociais em ações concretas de prevenção, liderança e cuidado no trabalho.

### Por que este curso

A NR-1 exige líderes capazes de perceber riscos, conversar com responsabilidade e agir antes que o problema cresça.

${lista(beneficios)}

### Plataforma

A trilha organiza os temas em módulos e mostra ao aluno o que fazer a seguir, no celular ou no computador.

${lista(plataforma)}

### Método Ebbi

${lista(metodo)}

### Dúvidas frequentes sobre o curso

${faq(faqCurso)}

## Roda NR-1 para Gestores

Fonte: ${absoluta(paginas.roda.caminho)}

Autoavaliação gratuita com 30 afirmações em 10 dimensões. Leva cerca de 6 a 8 minutos e as respostas ficam somente no navegador.

Escala: ${escala.map((e, i) => `${i + 1} = ${e}`).join(', ')}.

Importante: ${avisoClinico}

${dimensoes.map((d, i) => `### ${i + 1}. ${d.full}\n\n${d.qs.map((q) => `- ${q}`).join('\n')}`).join('\n\n')}

### Dúvidas frequentes sobre a Roda NR-1

${faq(faqRoda)}

## Contato

- E-mail: ${site.email}
- WhatsApp: ${site.whatsapp}
- Instagram: ${site.instagram}
`;
  return new Response(texto, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
