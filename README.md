# Projeto de Automação Web com Cypress

Este projeto utiliza o Cypress para automação de testes end-to-end em aplicações web. Abaixo estão as instruções para configurar e operar o projeto.

## Pré-requisitos

- Node.js (recomendado versão 18 ou superior)
- npm (gerenciador de pacotes do Node)

## Instalação

1. Clone o repositório ou baixe os arquivos do projeto.
2. No terminal, navegue até a pasta do projeto e execute:
   ```bash
   npm install
   ```
   Isso instalará todas as dependências necessárias, incluindo o Cypress e o reporter Mochawesome.

## Estrutura do Projeto

- `cypress/e2e/`: Contém os testes automatizados.
- `cypress/fixtures/`: Dados de apoio para os testes.
- `cypress/modules/`: Módulos organizados por funcionalidade.
- `cypress/support/`: Comandos customizados, helpers e page objects.
- `cypress/reports/`: Relatórios gerados após a execução dos testes.
- `cypress.config.js`: Configuração do Cypress e do reporter.

## Executando os Testes

- Para abrir a interface do Cypress:
  ```bash
  npx cypress open
  ```
- Para executar os testes em modo headless e gerar relatórios:
  ```bash
  npx cypress run
  ```
  Os relatórios em HTML serão gerados na pasta `cypress/reports/html`.

## Gerando Relatórios

O projeto utiliza o `cypress-mochawesome-reporter` para gerar relatórios detalhados dos testes. Após a execução dos testes, acesse o arquivo `cypress/reports/html/index.html` para visualizar o relatório.

## Personalização

- Adicione novos testes na pasta `cypress/e2e/`.
- Utilize os módulos em `cypress/modules/` para organizar funcionalidades.
- Crie comandos customizados em `cypress/support/commands.js`.

## Suporte

Em caso de dúvidas ou problemas, consulte a [documentação oficial do Cypress](https://docs.cypress.io/) ou entre em contato com o responsável pelo projeto.
