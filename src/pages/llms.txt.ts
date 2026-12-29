import type { APIRoute } from 'astro';
import { absoluta, paginas, site } from '../config';
import { dimensoes } from '../data/roda';

// Formato llmstxt.org, gerado dos mesmos dados das páginas.
export const GET: APIRoute = () => {
  const texto: string = `# ${site.nome}

> ${site.descricao} O produto principal é o Curso de NR-1 para Gestores, feito em pílulas de 2 a 3 minutos (Ebbicards) no celular, com reforço programado.

O site é em português do Brasil. A autoavaliação Roda NR-1 é gratuita, educativa e processada no navegador; ela não determina conformidade legal nem substitui o PGR/GRO.

## Páginas

- [Curso NR-1 para Gestores](${absoluta(paginas.inicio.caminho)}): o curso, a plataforma, o método Ebbi, dúvidas frequentes e contato.
- [Roda NR-1, autoavaliação para gestores](${absoluta(paginas.roda.caminho)}): 30 afirmações em 10 dimensões (${dimensoes.map((d) => d.full.toLowerCase()).join(', ')}).

## Conteúdo completo

- [llms-full.txt](${absoluta('/llms-full.txt')}): todo o conteúdo do site em Markdown, incluindo as 30 afirmações da autoavaliação.
- [sitemap.xml](${absoluta('/sitemap.xml')}): lista das páginas.

## Contato

- E-mail: ${site.email}
- [WhatsApp](${site.whatsapp}): solicitar apresentação do curso.
- [Instagram](${site.instagram})
`;
  return new Response(texto, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
