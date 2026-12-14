# Diagrama de Casos de Uso (UML) — Viva Sua Profissão

O diagrama segue a notação **UML 2.x**, com atores em boneco palito, fronteira do sistema, casos de uso escritos obrigatoriamente com **verbo no infinitivo** e relacionamentos explícitos **`<<include>>`** e **`<<extend>>`**.

![Diagrama de Casos de Uso UML do portal Viva Sua Profissão](diagrams/casos-de-uso-uml.svg)

## Especificação dos Elementos

### Atores
- **Visitante:** qualquer usuário que acessa o portal para ler páginas públicas e conhecer o projeto.
- **Jovem Estudante:** especialização (herança) de *Visitante*; utiliza o simulador interativo de afinidade neural e preenche o formulário para baixar o Guia de Profissões em PDF ou tirar dúvidas.
- **Administrador (Grupo Powerspark):** mantém e atualiza trilhas, categorias, tags e metadados de SEO do portal.

### Casos de Uso (Verbo no Infinitivo)
1. **Explorar Página Inicial**
2. **Explorar Trilhas e Artigos**
3. **Filtrar Trilhas por Categoria e Tag**
4. **Simular Afinidade Neural**
5. **Consultar Sobre o Projeto**
6. **Enviar Formulário de Lead ou Dúvida**
7. **Validar Dados do Formulário**
8. **Baixar Guia de Profissões (PDF)**
9. **Gerenciar Conteúdo e Taxonomia (SEO)**

### Relacionamentos Obrigatórios
- **`<<include>>` (`Enviar Formulário de Lead ou Dúvida` ➔ `Validar Dados do Formulário`):** todo envio do formulário exige obrigatoriamente a validação dos campos (nome, e-mail, seleção de trilha, mensagem condicional e aceite).
- **`<<extend>>` (`Baixar Guia de Profissões (PDF)` ➔ `Enviar Formulário de Lead ou Dúvida`):** após confirmação válida, o fluxo se estende liberando o download do e-book em PDF.
- **`<<extend>>` (`Filtrar Trilhas por Categoria e Tag` ➔ `Explorar Trilhas e Artigos`):** comportamento opcional acionado quando o usuário aplica filtros de taxonomia ou busca.
