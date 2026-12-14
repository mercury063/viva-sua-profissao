# Viva Sua Profissão — Grupo Powerspark

Portal educacional de orientação profissional voltado para **jovens em fase de escolha de carreira**, explicando de forma acessível, visual e escaneável como funcionam as profissões ligadas a **Inteligência Artificial e Redes Neurais Profundas (Deep Learning)**.

- **Site publicado (GitHub Pages):** `https://mercury063.github.io/viva-sua-profissao/`
- **Documentação Consolidada (PDF Único):** [`docs/documentacao-viva-sua-profissao.pdf`](docs/documentacao-viva-sua-profissao.pdf)
- **Guia de Carreiras Entregue no Formulário:** [`assets/docs/guia-carreiras-redes-neurais.pdf`](assets/docs/guia-carreiras-redes-neurais.pdf)

---

## Equipe — Grupo Powerspark

| Integrante | Papel e Entregas Principais |
| :--- | :--- |
| **Mateus Santos** | Arquitetura HTML5/CSS3/JS, ilustrações e simulador interativo em SVG, conteúdo técnico de Redes Neurais, versionamento Git/GitHub Pages e apresentação. |
| **João Pedro** | Curadoria de mercado para jovens, redação escaneável dos artigos, taxonomia (Categorias e Tags) e revisão de SEO. |
| **Guilherme** | Modelagem do Mapa de Navegação (Sitemap) e Diagrama de Casos de Uso (UML), atualização do Quadro Kanban e testes de responsividade mobile. |

> *Nota de transparência:* Como João Pedro e Guilherme não possuem contas individuais no GitHub, os commits foram integrados de forma organizada por etapas através da conta `mercury063` (Mateus Santos), mantendo a atribuição das entregas registrada no [Quadro Kanban](docs/kanban.md) e em [`sobre.html`](sobre.html).

---

## Arquitetura & Taxonomia do Site

- **Páginas Principais:**
  - `index.html` — Página Inicial com proposta de valor, Bento Grid e **Mapa Neural de Afinidade** (SVG interativo).
  - `trilhas.html` — Catálogo dinâmico filtrável por **4 Categorias** e **8 Tags** + busca textual.
  - `sobre.html` — Página institucional do projeto e do Grupo Powerspark.
  - `contato.html` — Landing page de conversão com formulário validado em JS e liberação do Guia PDF.
  - `404.html` — Página de fallback amigável.
- **4 Páginas Completas de Conteúdo (`trilhas/`):**
  - `trilhas/engenheiro-deep-learning.html` (*Arquitetura Neural*)
  - `trilhas/visao-computacional-multimodal.html` (*IA Multimodal*)
  - `trilhas/pesquisa-llms-ciencia-dados.html` (*Dados & Linguagem*)
  - `trilhas/guia-primeiro-projeto-neural.html` (*Guia de Carreira*)
- **SEO Técnico:** `sitemap.xml`, `robots.txt`, tags semânticas HTML5, `<title>` e `<meta description>` individuais, Open Graph e atributo `alt` preenchido em 100% das imagens.

---

## Documentação de Apoio (`docs/`)

- [Quadro Kanban Atualizado](docs/kanban.md)
- [Mapa de Navegação (Sitemap)](docs/sitemap.md) • [SVG Vetorial](docs/diagrams/sitemap.svg)
- [Diagrama de Casos de Uso (UML)](docs/casos-de-uso-uml.md) • [SVG Vetorial](docs/diagrams/casos-de-uso-uml.svg)
- [Roteiro da Apresentação (15/12)](docs/roteiro-apresentacao.md)
- [PDF Único de Entrega](docs/documentacao-viva-sua-profissao.pdf)
