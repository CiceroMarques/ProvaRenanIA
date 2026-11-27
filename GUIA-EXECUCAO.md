# Organização e execução

Este diretório foi mantido como raiz principal para preservar os arquivos e o histórico já existentes. `documentos/` e `prompt/` foram preservadas sem alterações.

## Estrutura

```text
ProvaRenanIA/
├── backend/       # API JavaScript do cardápio
├── documentos/    # Especificações existentes, preservadas
├── frontend/      # Cardápio digital
├── prompt/        # Prompts existentes, preservados
├── GUIA-EXECUCAO.md
└── package.json   # Atalhos para instalar, executar e testar
```

Os diretórios originais `menu-mingle-moment` e `aula-exemplo-backend-jp-2026` continuam intactos em seus caminhos. `frontend/` preserva o histórico Git do frontend. `backend/` é uma implementação JavaScript própria do cardápio, adaptada a partir da arquitetura do projeto Backend de referência, sem copiar o CRUD de Pessoa.

## Instalação

Requer Node.js 24 ou compatível com `--env-file-if-exists` e npm.

Na raiz:

```sh
npm run install:all
```

O backend funciona sem banco de dados. Produtos e pedidos são mantidos em memória e reiniciam junto com o servidor. Não é necessário criar `.env`; copie `backend/.env.example` apenas se quiser mudar a porta ou a origem CORS.

O frontend usa `VITE_API_URL=http://localhost:3001` por padrão.

## Execução

Inicie os serviços em terminais separados, sempre na raiz:

```sh
npm run dev:frontend
```

```sh
npm run dev:menu-api
```

- `frontend/` serve o cardápio, normalmente na porta `8080`.
- `backend/` serve a API do cardápio, na porta `3001` por padrão.

O comando `npm run dev:menu-api` inicia `backend/`, que atende às chamadas de catálogo e pedidos do frontend. O projeto frontend também conserva seus arquivos de API originais; os atalhos da raiz e os scripts `dev:api`/`start:api` do frontend usam o backend centralizado em memória.

## Testes

```sh
npm run test:frontend
npm run test:menu-api
npm run build:frontend
```

A suíte da API valida as rotas sem conexão PostgreSQL. Os dados da API são temporários e desaparecem ao reiniciar o servidor.
