# Sabor & Ponto — Cardápio Digital

## Descrição da solução

Aplicação web de cardápio digital. O frontend permite visualizar e filtrar os produtos, adicioná-los ao carrinho e enviar pedidos. A API REST fornece o catálogo, permite o CRUD de produtos e registra pedidos, calculando os valores com base nos preços do servidor.

O catálogo inicial tem seis produtos demonstrativos. Produtos e pedidos são mantidos apenas em memória durante a execução; não há banco de dados, persistência após reiniciar, processamento de pagamentos nem integração com serviços externos. As imagens dos produtos são arquivos locais copiados do projeto Lovable.

## Ferramentas utilizadas

- **Lovable:** criação inicial da interface e origem das imagens do cardápio.
- **React e TypeScript:** construção da interface do frontend.
- **Vite e TanStack Start/Router:** desenvolvimento e navegação do frontend.
- **Tailwind CSS e Radix UI:** estilos e componentes visuais.
- **Node.js e Express 5:** servidor HTTP e API REST.
- **`Map` do Node.js:** armazenamento temporário de produtos e pedidos.
- **npm:** instalação de dependências e execução dos scripts.
- **Vitest e Node.js Test Runner:** testes do frontend e da API, respectivamente.

## Estrutura

```text
ProvaRenanIA/
├── frontend/         # interface do cardápio e imagens locais
└── backend/
    ├── Src/
    │   ├── config/       # armazenamento em memória e carga inicial do catálogo
    │   ├── controller/   # entrada e saída HTTP
    │   ├── model/        # modelos Product e Order
    │   ├── router/       # endpoints REST
    │   └── service/      # validação e regras de negócio
    ├── tests/            # testes da API
    ├── index.js          # inicialização, catálogo e servidor
    └── README.md         # este guia
```

## Instalação e execução

Pré-requisitos: Node.js e npm instalados. Não é necessário configurar banco de dados ou criar um arquivo `.env`.

Na raiz do repositório, instale as dependências do frontend e da API:

```sh
npm run install:all
```

Inicie os serviços em **dois terminais separados**, ambos na raiz do repositório. No primeiro terminal, execute a API:

```sh
npm run dev:menu-api
```

No segundo terminal, execute o frontend:

```sh
npm run dev:frontend
```

Abra **http://localhost:8080** no navegador para visualizar o cardápio. A API fica disponível em `http://localhost:3001`; o catálogo pode ser consultado em `http://localhost:3001/api/products`.

Mantenha os dois terminais abertos durante o uso. Para executar somente o backend, instale suas dependências com `npm run install:backend` e inicie-o com `npm run dev:menu-api`. Dentro da pasta `backend/`, os comandos equivalentes são `npm install` e `npm run dev`.

O arquivo `.env.example` é opcional e permite alterar a porta da API ou a origem liberada pelo CORS:

```dotenv
PORT=3001
FRONTEND_ORIGIN=http://localhost:8080
```

## Armazenamento

Os seis produtos demonstrativos são carregados na memória ao iniciar o servidor. Produtos criados e pedidos registrados permanecem disponíveis enquanto o processo estiver rodando e são apagados ao reiniciar ou encerrar o servidor. Não há persistência entre execuções.

## Endpoints

Os preços são inteiros em centavos. O catálogo inicial contém seis produtos fictícios e é inserido sem substituir registros existentes.

| Método | Endpoint | Operação |
| --- | --- | --- |
| `GET` | `/api/products` | Lista produtos |
| `GET` | `/api/products?category=lanches` | Filtra por categoria |
| `GET` | `/api/products/:id` | Consulta produto |
| `POST` | `/api/products` | Cadastra produto |
| `PUT` | `/api/products/:id` | Atualiza produto |
| `DELETE` | `/api/products/:id` | Exclui produto |
| `GET` | `/api/orders` | Lista pedidos registrados |
| `POST` | `/api/orders` | Valida e registra um pedido |

### Criar produto

```http
POST /api/products
Content-Type: application/json
```

```json
{
  "name": "X-Frango",
  "description": "Pão, frango e queijo.",
  "priceCents": 2490,
  "category": "lanches"
}
```

`id` é opcional; se omitido, a API gera um identificador. `PUT` recebe `name`, `description`, `priceCents` e `category`. As categorias aceitas são `lanches` e `bebidas`.

Resposta `201`:

```json
{
  "product": {
    "id": "x-frango",
    "name": "X-Frango",
    "description": "Pão, frango e queijo.",
    "priceCents": 2490,
    "category": "lanches"
  }
}
```

### Registrar pedido

```http
POST /api/orders
Content-Type: application/json
```

```json
{
  "items": [
    { "productId": "x-burger", "quantity": 2 },
    { "productId": "refrigerante", "quantity": 1 }
  ]
}
```

A API rejeita pedidos vazios, produtos inexistentes e quantidades fora do intervalo de 1 a 99. Os preços e o total são obtidos do catálogo no servidor, não dos valores enviados pelo navegador. A resposta `201` inclui o identificador, os itens com subtotais e `totalCents`.

Exemplo de resposta:

```json
{
  "order": {
    "id": "uuid-do-pedido",
    "items": [
      {
        "productId": "x-burger",
        "name": "X-Burger",
        "category": "lanches",
        "priceCents": 2290,
        "quantity": 2,
        "subtotalCents": 4580
      }
    ],
    "totalCents": 4580
  }
}
```

Erros de validação retornam JSON `{ "message": "..." }` com status `400`, `404` ou `409`. Erros inesperados são registrados no servidor e retornam `500`.

## Integração com o frontend

O frontend usa `VITE_API_URL` (padrão `http://localhost:3001`) para consultar produtos e enviar pedidos. O servidor usa a porta `3001` por padrão e libera a origem definida em `FRONTEND_ORIGIN` (padrão `http://localhost:8080`).

## Testes

### Testes automatizados

Execute os testes do frontend e da API na raiz do repositório:

```sh
npm run test:frontend
npm run test:menu-api
```

Os testes do frontend usam Vitest; os testes da API usam o Node.js Test Runner. Os cenários cobertos incluem:

- **Adicionar produtos:** adicionar o mesmo produto novamente aumenta sua quantidade; adicionar produtos diferentes atualiza a contagem e os subtotais do carrinho.
- **Enviar pedido pelo frontend:** envia à API apenas os identificadores e as quantidades e monta a confirmação com o pedido retornado pelo servidor.
- **Cadastrar produtos pela API:** verifica que um produto criado aparece no catálogo e pode ser atualizado e excluído.
- **Finalizar pedido pela API:** rejeita carrinho vazio, combina itens repetidos, calcula subtotal e total usando os preços do servidor e disponibiliza o pedido em `GET /api/orders`.

Última execução: **frontend — 6 testes aprovados; API — 2 testes aprovados**. Não é necessário banco de dados.

### Teste manual do fluxo completo

Com a API e o frontend iniciados conforme as instruções acima:

1. Abra `http://localhost:8080`.
2. Adicione o **X-Burger** duas vezes e o **Refrigerante Lata** uma vez.
3. Confirme no carrinho **3 itens** e total **R$ 51,80**.
4. Clique em **Finalizar pedido** e confira a confirmação, os produtos, as quantidades e o total.
5. Confirme que o carrinho voltou a ficar vazio. Nenhum pagamento é realizado.

O fluxo foi validado no navegador: a confirmação exibiu os subtotais (R$ 45,80 e R$ 6,00), o total de R$ 51,80 e o carrinho foi esvaziado.

Para gerar o build do frontend:

```sh
npm run build:frontend
```
