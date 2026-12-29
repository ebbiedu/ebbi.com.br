<div align="center">

<a href="https://ebbi.com.br"><img src="public/og/inicio.png" alt="Ebbi Edu: gestores preparados protegem pessoas e resultados. Curso NR-1 para Gestores." width="720"></a>

# Site da Ebbi Edu

**Microaprendizagem para transformar conhecimento em comportamento.**

[![Build e deploy](https://github.com/ebbiedu/leadsoft-ebbi-website/actions/workflows/deploy.yml/badge.svg)](https://github.com/ebbiedu/leadsoft-ebbi-website/actions/workflows/deploy.yml)
[![Astro 7](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)](https://astro.build)
[![TypeScript 6](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-ebbi.com.br-263ED4?logo=github&logoColor=white)](https://ebbi.com.br)

[Ver o site](https://ebbi.com.br) · [Fazer a autoavaliação](https://ebbi.com.br/autoavaliacao_nr-1) · [Falar com a Ebbi Edu](mailto:atendimento@ebbi.com.br)

</div>

## Sobre

A **Ebbi Edu** é uma plataforma corporativa de microaprendizagem focada em NR-1, riscos psicossociais e liderança preventiva. Este repositório contém o site institucional, que apresenta o **Curso de NR-1 para Gestores** e oferece a **Roda NR-1**, uma autoavaliação gratuita.

O site é estático: o Astro gera HTML pronto no build e o GitHub Pages o entrega, sem servidor nem banco de dados.

## Sumário

- [Páginas](#páginas)
- [Recursos](#recursos)
- [Tecnologias](#tecnologias)
- [Como rodar](#como-rodar)
- [Comandos](#comandos)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Como funciona](#como-funciona)
- [Como editar o conteúdo](#como-editar-o-conteúdo)
- [Qualidade](#qualidade)
- [Publicação](#publicação)
- [Como contribuir](#como-contribuir)
- [Créditos](#créditos)

## Páginas

| Endereço | Conteúdo | Arquivo |
|---|---|---|
| [`/`](https://ebbi.com.br) | Curso, plataforma, método, dúvidas e contato | [`index.astro`](src/pages/index.astro) |
| [`/autoavaliacao_nr-1`](https://ebbi.com.br/autoavaliacao_nr-1) | Roda NR-1: 30 afirmações em 10 dimensões | [`autoavaliacao_nr-1.astro`](src/pages/autoavaliacao_nr-1.astro) |
| `404` | Página não encontrada | [`404.astro`](src/pages/404.astro) |

O build também gera [`sitemap.xml`](https://ebbi.com.br/sitemap.xml), [`robots.txt`](https://ebbi.com.br/robots.txt), [`llms.txt`](https://ebbi.com.br/llms.txt) e [`llms-full.txt`](https://ebbi.com.br/llms-full.txt).

## Recursos

- **Temas claro e escuro:** segue o sistema e guarda a escolha do visitante.
- **Responsivo:** testado de 320 a 1440 px de largura.
- **Acessível:** navegação por teclado, textos alternativos, contraste adequado e respeito a "reduzir movimento".
- **Rápido:** imagens em AVIF e WebP, fonte hospedada no próprio site e pouco JavaScript.
- **SEO:** título, descrição e imagem de compartilhamento por página, além de dados estruturados (JSON-LD).
- **Legível por IAs:** `llms.txt` com o resumo e `llms-full.txt` com todo o conteúdo em Markdown.
- **Privacidade:** as respostas da Roda NR-1 ficam no navegador, e as ferramentas de análise só carregam após o aceite de cookies.

## Tecnologias

| Tecnologia | Uso |
|---|---|
| [Astro](https://astro.build) | Geração do site estático, componentes e otimização de imagens |
| [TypeScript](https://www.typescriptlang.org) | Dados, arquivos gerados e scripts das páginas |
| CSS puro | Estilos por componente, com variáveis para os temas |
| [Inter](https://rsms.me/inter/), via [Fontsource](https://fontsource.org) | Tipografia |
| [sharp](https://sharp.pixelplumbing.com) | Criação dos ícones e das imagens de compartilhamento |
| [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) | Medição de qualidade a cada publicação |
| [GitHub Actions](https://docs.github.com/actions) e [GitHub Pages](https://docs.github.com/pages) | Integração, publicação e hospedagem |

## Como rodar

Você precisa do [Git](https://git-scm.com) e do [Node.js](https://nodejs.org) 22.23.4 ou mais novo. A Action usa o Node 24.

```sh
git clone https://github.com/ebbiedu/leadsoft-ebbi-website.git
cd leadsoft-ebbi-website
npm ci
npm run dev
```

Abra <http://localhost:4321>. Não há variáveis de ambiente para configurar.

## Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | Inicia o servidor local, com recarga automática |
| `npm run build` | Gera o site em `dist/` |
| `npm run preview` | Serve o conteúdo de `dist/` |
| `npm run check:types` | Confere os tipos |
| `npm run check:site` | Confere links, SEO, sitemap e `llms.txt` em `dist/` (rode o build antes) |
| `npm run verify` | Roda tipos, build e checagens, como na Action |
| `npm run imagens` | Recria os ícones e as imagens de compartilhamento |

## Estrutura do projeto

```text
.
├── .github/workflows/deploy.yml   # Checagens e publicação
├── public/                        # Arquivos copiados sem alteração
│   ├── assets/                    # Vídeo de demonstração
│   ├── og/                        # Imagens de compartilhamento
│   └── CNAME                      # Domínio do site
├── scripts/
│   ├── check-site.mjs             # Checagens do site gerado
│   └── gerar-imagens.mjs          # Ícones e imagens de compartilhamento
├── src/
│   ├── assets/                    # Imagens otimizadas no build
│   ├── components/                # Cabeçalho, rodapé, dúvidas e aviso de cookies
│   ├── data/                      # Textos, perguntas e dados estruturados
│   ├── layouts/Base.astro         # Estrutura e metadados de todas as páginas
│   ├── pages/                     # Páginas e arquivos gerados
│   ├── scripts/roda.ts            # Cálculo e radar da Roda NR-1
│   ├── styles/global.css          # Cores dos temas e estilos comuns
│   └── config.ts                  # Contatos, metadados e IDs de análise
├── astro.config.mjs
└── lighthouserc.json              # Notas mínimas do Lighthouse
```

## Como funciona

**Uma fonte para cada conteúdo.** As perguntas da Roda NR-1 e as dúvidas frequentes ficam em `src/data/`. Delas saem o texto das páginas, os dados estruturados e o `llms-full.txt`.

**Roda NR-1.** O visitante responde a 30 afirmações, de 1 (nunca) a 5 (consistentemente). A nota de cada dimensão é a média das suas três respostas, e a nota geral é a média das dez dimensões. O cálculo acontece no navegador, e o resultado pode ser impresso ou salvo em PDF.

> [!IMPORTANT]
> A Roda NR-1 é uma ferramenta educativa. Ela não determina conformidade legal nem substitui a avaliação de riscos ocupacionais no PGR/GRO.

**Cookies.** O Google Analytics e o Tag Manager só carregam depois do aceite. A escolha pode ser revista em "Preferências de cookies", no rodapé.

**Endereços.** O build gera `autoavaliacao_nr-1.html`, que o GitHub Pages serve sem a extensão. Assim, os links antigos continuam válidos.

## Como editar o conteúdo

| Para mudar | Edite |
|---|---|
| E-mail, WhatsApp, redes e IDs de análise | `src/config.ts` |
| Título e descrição de uma página | `paginas`, em `src/config.ts` |
| Benefícios, plataforma e método | `src/data/home.ts` |
| Dúvidas frequentes | `src/data/faq.ts` |
| Dimensões e afirmações da Roda NR-1 | `src/data/roda.ts` |
| Demais textos | O arquivo da página, em `src/pages/` |
| Cores dos temas | `src/styles/global.css` |
| Imagens de compartilhamento | `scripts/gerar-imagens.mjs`; depois, `npm run imagens` |

Ao mudar o conteúdo de uma página, atualize também a data `atualizadaEm` em `src/config.ts`, usada no sitemap.

Para criar uma página, adicione o arquivo em `src/pages/` e registre os metadados em `paginas`. Ela entra no sitemap automaticamente; inclua o link também em `src/pages/llms.txt.ts`.

## Qualidade

A Action só publica se todas as checagens passarem:

- tipos sem erros;
- links e âncoras internos válidos;
- metadados, dados estruturados, textos alternativos, sitemap e `llms.txt` presentes e coerentes;
- notas mínimas no Lighthouse, na mediana de três execuções por página:

| Desempenho | Acessibilidade | Boas práticas | SEO |
|:---:|:---:|:---:|:---:|
| 95 | 100 | 100 | 100 |

O mínimo de desempenho é menor porque a medição varia com a carga da máquina da Action.

## Publicação

Todo push na `main` constrói, confere e publica o site em [ebbi.com.br](https://ebbi.com.br). Pull requests passam pelas mesmas checagens, sem publicar. Se algo falhar, a versão no ar não muda.

Também é possível publicar manualmente em **Actions → Build e deploy → Run workflow**.

## Como contribuir

1. Crie uma branch a partir da `main`.
2. Faça a mudança e rode `npm run verify`.
3. Confira a página nos temas claro e escuro, no celular e no computador.
4. Abra um pull request explicando o que mudou e por quê.

Encontrou um problema? [Abra uma issue](https://github.com/ebbiedu/leadsoft-ebbi-website/issues).

## Créditos

Desenvolvido por [LeadSoft® Soluções Web](https://www.leadsoft.inf.br/) para a [Ebbi Edu](https://ebbi.com.br).

O conteúdo, a marca e as imagens pertencem aos seus respectivos titulares. Este repositório não tem uma licença de código aberto.
