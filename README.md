# Site da Ebbi Edu

Site institucional publicado em [ebbi.com.br](https://ebbi.com.br), feito em [Astro](https://astro.build) e hospedado no GitHub Pages.

| Página | Arquivo |
|---|---|
| Curso NR-1 para Gestores (`/`) | `src/pages/index.astro` |
| Roda NR-1 (`/autoavaliacao_nr-1`) | `src/pages/autoavaliacao_nr-1.astro` |
| Página não encontrada | `src/pages/404.astro` |

## Desenvolvimento

Requer Node 22.23.4 ou mais novo.

```sh
npm install
npm run dev      # servidor local
npm run verify   # tipos, build e checagens de links e SEO
npm run imagens  # recria ícones e imagens de compartilhamento
```

## Onde mudar

- **Contato, títulos, descrições e IDs de análise:** `src/config.ts`. Ao mudar o conteúdo de uma página, atualize `atualizadaEm`, usada no sitemap.
- **Textos e perguntas:** `src/data/`. A mesma fonte alimenta as páginas, os dados estruturados e o `llms-full.txt`.
- **Cores dos temas claro e escuro:** `src/styles/global.css`.

## Publicação

Todo push na `main` roda `.github/workflows/deploy.yml`: build, checagens, Lighthouse e publicação. Se uma checagem falhar, o site no ar não muda.

O Google Analytics e o Tag Manager só carregam depois que o visitante aceita os cookies.

---

Desenvolvido por [LeadSoft® Soluções Web](https://www.leadsoft.inf.br/).
