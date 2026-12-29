export const site = {
  url: 'https://ebbi.com.br',
  nome: 'Ebbi Edu',
  descricao:
    'Plataforma corporativa de microaprendizagem focada em treinamentos de NR-1, riscos psicossociais e liderança preventiva.',
  email: 'atendimento@ebbi.com.br',
  telefone: '+5541991870043',
  whatsapp:
    'https://wa.me/5541991870043?text=Ol%C3%A1%21%20Gostaria%20de%20conhecer%20o%20Curso%20de%20NR-1%20para%20Gestores%20da%20Ebbi%20Edu.',
  instagram: 'https://www.instagram.com/ebbi.edu/',
  leadsoft: 'https://www.leadsoft.inf.br/',
  ga: 'G-WS73ME08YN',
  gtm: 'GTM-5B59TW4B',
  verificacaoGoogle: 'kyTtsy3eJTIhwWFv1Oua7whLlvcBMK9vGu38mtBVx1M',
} as const;

export interface Pagina {
  caminho: string;
  titulo: string;
  descricao: string;
  og: string;
  ogAlt: string;
  /** Data da última mudança de conteúdo (AAAA-MM-DD), usada no sitemap. */
  atualizadaEm: string;
}

export const paginas = {
  inicio: {
    caminho: '/',
    titulo: 'Curso NR-1 para Gestores | Ebbi Edu',
    descricao:
      'Curso de NR-1 para Gestores da Ebbi Edu: microaprendizagem prática para prevenção de riscos psicossociais e segurança psicológica no trabalho.',
    og: '/og/inicio.png',
    ogAlt: 'Ebbi Edu: gestores preparados protegem pessoas e resultados. Curso NR-1 para Gestores.',
    atualizadaEm: '2026-12-29',
  },
  roda: {
    caminho: '/autoavaliacao_nr-1',
    titulo: 'Roda NR-1: autoavaliação para gestores | Ebbi Edu',
    descricao:
      'Autoavaliação gratuita Roda NR-1 para Gestores: avalie 10 dimensões da liderança preventiva e da gestão de riscos psicossociais no trabalho.',
    og: '/og/autoavaliacao-nr-1.png',
    ogAlt: 'Ebbi Edu: Roda NR-1 para Gestores, autoavaliação gratuita em 10 dimensões da liderança preventiva.',
    atualizadaEm: '2026-12-29',
  },
} satisfies Record<string, Pagina>;

export function absoluta(caminho: string): string {
  return new URL(caminho, site.url).href;
}
