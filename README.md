# SauceDemo – Testes End-to-End (E2E)

Projeto de automação de Testes End-to-End (E2E) para o site [SauceDemo](https://www.saucedemo.com), desenvolvido com **Playwright** e **TypeScript**, seguindo o padrão **Page Object Model (POM)** e boas práticas, como a criação e reutilização de **Fixtures** para compartilhar recursos e preparar os cenários de teste.

> 📌 **Status:** Concluído.

---

## 📑 Sumário

1. [Visão geral](#visão-geral)
2. [Pré-requisitos e instalação](#pré-requisitos-e-instalação)
3. [Configuração de ambiente](#configuração-de-ambiente)
4. [Execução dos testes](#execução-dos-testes)

---

## Visão geral

O objetivo deste projeto é validar os principais fluxos do site [SauceDemo](https://www.saucedemo.com), simulando o comportamento real de um usuário.

Esse projeto contém 24 cenários de teste automatizados, incluindo autenticação, controle de acesso a páginas protegidas, gerenciamento do carrinho, ordenação de produtos e finalização da compra. A cobertura contempla ainda situações comuns, como tentativas de autenticação com credenciais inválidas, campos vazios e informações de checkout incompletas.

---

## Pré-requisitos e instalação

[Node.js](https://nodejs.org) (recomenda-se a versão LTS).

```bash
# 1. Clona o repositório
git clone <repository-url>
cd saucedemo-playwright-e2e

# 2. Instala as dependências
npm install

# 3. Instala o navegador utilizado pelo Playwright
npx playwright install chromium
```

---

## Configuração de ambiente

Crie um arquivo `.env` na raiz do projeto com o seguinte conteúdo:

```env
BASE_URL=https://www.saucedemo.com
```

---

## Execução dos testes

```bash
# Executa todos os testes
npx playwright test

# Executa um arquivo específico
npx playwright test tests/authentication-spec.ts

# Executa um teste pelo título
npx playwright test -g "should add a product to the shopping cart"

# Executa com o modo de interface do Playwright
npx playwright test --ui

# Executa os testes com o navegador visível
npx playwright test --headed

# Abre o relatório da última execução
npx playwright show-report
```

---