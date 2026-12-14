# Mapa de Navegação (Sitemap) — Viva Sua Profissão

O Mapa de Navegação abaixo representa a hierarquia real das telas publicadas no portal **Viva Sua Profissão** (Grupo Powerspark).

![Mapa de Navegação Sitemap do portal Viva Sua Profissão](diagrams/sitemap.svg)

## Hierarquia das Telas Reais

1. **Nível 0 — Raiz (`index.html`)**
   - Proposta de valor clara para jovens escolhendo carreira.
   - Menu principal persistente (`Início`, `Trilhas & Artigos`, `Sobre o Projeto`, `Contato`, CTA `Baixar Guia PDF`).
   - Simulador Interativo **Mapa Neural de Afinidade** (`index.html#neural-simulator`) com links diretos para as 4 trilhas.
2. **Nível 1 — Seções Principais**
   - **Catálogo de Trilhas (`trilhas.html`):** suporta filtragem por URL (`?categoria=...`, `?tag=...`, `?q=...`) e busca em tempo real.
   - **Sobre o Projeto (`sobre.html`):** missão do projeto e apresentação do **Grupo Powerspark** (Mateus Santos, João Pedro e Guilherme).
   - **Contato & Conversão (`contato.html`):** formulário validado para captação de leads e envio de dúvidas + links institucionais.
3. **Nível 2 — Páginas de Conteúdo e Entregável**
   - `trilhas/engenheiro-deep-learning.html` *(Categoria: Arquitetura Neural)*
   - `trilhas/visao-computacional-multimodal.html` *(Categoria: IA Multimodal)*
   - `trilhas/pesquisa-llms-ciencia-dados.html` *(Categoria: Dados & Linguagem)*
   - `trilhas/guia-primeiro-projeto-neural.html` *(Categoria: Guia de Carreira)*
   - `assets/docs/guia-carreiras-redes-neurais.pdf` *(Download liberado após validação do formulário em `contato.html`)*
4. **Suporte e SEO**
   - `404.html` (fallback amigável), `sitemap.xml` e `robots.txt`.
