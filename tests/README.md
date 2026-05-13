# Automação de Testes - Blog do Agi

Projeto de automação de testes da funcionalidade de pesquisa de artigos do Blog do Agi utilizando Playwright e JavaScript.

## Cenários automatizados

- Pesquisa de artigo com resultado válido
- Pesquisa de artigo inexistente

## Tecnologias utilizadas

- Node.js
- Playwright
- JavaScript

## Instalação do projeto

Clone o repositório:

```bash
git clone URL_DO_REPOSITORIO
```

Instale as dependências:

```bash
npm install
```

## Executar os testes

```bash
npx playwright test
```

## Executar relatório HTML

```bash
npx playwright show-report
```

## Estrutura do projeto

```text
tests/
 └── search.spec.js
playwright.config.js
package.json
README.md
```

## Observações

Os testes foram desenvolvidos utilizando boas práticas de automação web com Playwright, contemplando validações positivas e negativas da funcionalidade de busca do blog.