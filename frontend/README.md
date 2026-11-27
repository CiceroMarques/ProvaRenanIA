# Sabor & Ponto — Cardápio Digital

Aplicação de cardápio digital com frontend responsivo e backend REST para consultar produtos, administrar o catálogo e registrar pedidos. Os seis produtos iniciais são fictícios. O pedido é salvo no banco de dados, mas não há integração nem cobrança de pagamento.

## Tecnologias

- Frontend: React, TypeScript, TanStack Start e Vite.
- Backend: JavaScript, Node.js, Express 5.
- Persistência: PostgreSQL com Sequelize.
- Testes: Vitest (frontend) e Node.js Test Runner (API).

## Estrutura

```text
Src/
├── app.js
├── config/
│   ├── database.js
│   └── seed.js
├── controller/
├── model/
├── router/
└── service/
index.js
src/
├── components/
├── lib/
└── routes/
tests/
└── backend.test.js
```

- `Src/config`: conexão PostgreSQL e carga inicial do catálogo.
- `Src/model`: modelos Sequelize de produtos e pedidos.
- `Src/service`: validação e regras de negócio.
- `Src/controller`: tratamento das requisições e respostas HTTP.
- `Src/router`: endpoints REST.
- `src/lib/menu-api.ts`: comunicação do frontend com a API.

## Requisitos

- Node.js 24 ou compatível com `--env-file-if-exists`.
- PostgreSQL acessível pelo backend.
- npm.

## Instalação e configuração

Na raiz do projeto:

```sh
npm install
```

Copie `.env.example` para `.env` e informe os dados do seu PostgreSQL:

```dotenv
DATABASE_URL=postgres://usuario:senha@localhost:5432/menu_mingle_moment
DATABASE_SSL=false
PORT=3001
FRONTEND_ORIGIN=http://localhost:5173
VITE_API_URL=http://localhost:3001
```

Crie previamente o banco `menu_mingle_moment`. Em hospedagens que exigem SSL, configure `DATABASE_SSL=true`. Não coloque credenciais no código nem as envie ao repositório.

## Execução

Abra dois terminais na raiz do projeto:

```sh
npm run dev:api
```

```sh
npm run dev
```

A API inicia na porta `3001` por padrão e o Vite inicia o frontend. A primeira inicialização cria as tabelas e cadastra seis produtos fictícios sem sobrescrever registros já existentes. Ajuste `PORT`, `FRONTEND_ORIGIN` e `VITE_API_URL` quando usar portas ou domínios diferentes. `VITE_API_URL` é a origem do backend, sem o sufixo `/api`.

Para executar o backend sem modo de observação:

```sh
npm run start:api
```

## Endpoints

Os exemplos assumem a API em `http://localhost:3001`.

| Método   | Endpoint            | Descrição                                                             |
| -------- | ------------------- | --------------------------------------------------------------------- |
| `GET`    | `/api/products`     | Lista os produtos. Aceita `?category=lanches` ou `?category=bebidas`. |
| `GET`    | `/api/products/:id` | Consulta um produto.                                                  |
| `POST`   | `/api/products`     | Cadastra um produto.                                                  |
| `PUT`    | `/api/products/:id` | Substitui os dados de um produto.                                     |
| `DELETE` | `/api/products/:id` | Remove um produto.                                                    |
| `GET`    | `/api/orders`       | Lista pedidos registrados.                                            |
| `POST`   | `/api/orders`       | Valida e registra um pedido.                                          |

### Criar produto

`POST /api/products`

```json
{
  "id": "x-burger",
  "name": "X-Burger",
  "description": "Pão, hambúrguer e queijo.",
  "priceCents": 2290,
  "category": "lanches"
}
```

O campo `id` é opcional para novos produtos. `priceCents` deve ser um inteiro não negativo; as categorias aceitas são `lanches` e `bebidas`. `PUT` recebe os quatro campos do produto (`name`, `description`, `priceCents` e `category`).

### Registrar pedido

`POST /api/orders`

```json
{
  "items": [
    { "productId": "x-burger", "quantity": 2 },
    { "productId": "refrigerante", "quantity": 1 }
  ]
}
```

O backend rejeita pedidos vazios, produtos inexistentes e quantidades fora do intervalo de 1 a 99. O preço e o total são calculados no servidor a partir do catálogo atual; o cliente não pode definir os valores. A resposta contém o identificador do pedido, o resumo dos itens e o total em centavos.

Erros são retornados em JSON no formato `{ "message": "..." }`, com códigos HTTP apropriados (`400`, `404` e `409`). Erros inesperados são registrados no log do servidor e retornam `500`.

## Integração e persistência

O frontend carrega produtos por `GET /api/products` e envia o carrinho para `POST /api/orders` ao finalizar. Os filtros de categoria continuam locais e os arquivos de imagem existentes permanecem no frontend. A API calcula os valores com dados do PostgreSQL e registra um resumo imutável do pedido. A confirmação exibida não representa pagamento ou integração com serviços externos.

## Testes

```sh
npm test
npm run test:api
```

Os testes da API verificam os endpoints e as regras de validação usando modelos isolados; não exigem uma instância PostgreSQL. O servidor em execução, por sua vez, exige `DATABASE_URL` válido.
