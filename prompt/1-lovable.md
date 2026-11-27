# Projeto: Cardápio Digital Interativo — Sabor & Ponto

## 1. OBJETIVO

Atue como um desenvolvedor front-end especialista em interfaces modernas, responsivas e acessíveis.

Desenvolva um MVP de um cardápio digital interativo para uma lanchonete fictícia chamada **Sabor & Ponto**.

### Usuário

O sistema será utilizado por clientes de uma lanchonete que desejam visualizar os produtos disponíveis, consultar preços, selecionar itens e montar seus próprios pedidos de maneira simples e intuitiva.

### Problema

A lanchonete deseja modernizar a apresentação dos seus produtos e proporcionar uma experiência digital de escolha e montagem de pedidos, sem depender de um cardápio físico.

### Objetivo da solução

Criar uma aplicação front-end que permita:

- Visualizar produtos disponíveis.
- Consultar preços e descrições.
- Filtrar produtos por categoria.
- Adicionar produtos ao carrinho.
- Aumentar e diminuir quantidades.
- Visualizar subtotais e valor total.
- Confirmar um pedido de maneira simulada.
- Visualizar um resumo do pedido confirmado.

**IMPORTANTE:** Desenvolva somente o front-end. Não implemente autenticação, banco de dados, serviços de backend ou integrações externas.

Todos os dados deverão ser fictícios e claramente identificados como dados demonstrativos.

---

## 2. PÁGINAS E ESTRUTURA DA APLICAÇÃO

### 2.1. Página principal — Cardápio

Criar uma página inicial contendo:

**Cabeçalho:**
- Nome da lanchonete: Sabor & Ponto.
- Subtítulo: Cardápio Digital.
- Ícone ou indicador visual do carrinho.
- Quantidade total de produtos adicionados ao carrinho.

**Apresentação:**
- Título: Nosso Cardápio.
- Texto auxiliar: Escolha seus produtos favoritos.
- Exibir as categorias disponíveis.

**Categorias:**
- Todas.
- Lanches.
- Bebidas.

Ao selecionar uma categoria, apresentar somente os produtos correspondentes.

### 2.2. Catálogo de produtos

Cadastrar seis produtos fictícios, utilizando os seguintes dados:

**Categoria: Lanches**

1. X-Burger
   - Preço: R$ 22,90
   - Descrição: Pão macio, hambúrguer artesanal, queijo e molho especial.

2. X-Salada
   - Preço: R$ 25,90
   - Descrição: Hambúrguer artesanal, queijo, alface, tomate e molho especial.

3. X-Bacon
   - Preço: R$ 28,90
   - Descrição: Hambúrguer artesanal, queijo, bacon crocante e molho especial.

**Categoria: Bebidas**

4. Refrigerante Lata
   - Preço: R$ 6,00
   - Descrição: Refrigerante em lata de 350 ml.

5. Suco Natural
   - Preço: R$ 8,90
   - Descrição: Suco natural de laranja, preparado na hora.

6. Água Mineral
   - Preço: R$ 4,00
   - Descrição: Água mineral sem gás de 500 ml.

Cada produto deverá ser apresentado em um card contendo:
- Imagem ilustrativa.
- Nome do produto.
- Descrição.
- Preço em reais.
- Botão "Adicionar ao carrinho".

As imagens deverão ter dimensões padronizadas e boa qualidade visual.

### 2.3. Carrinho de compras

Criar um painel de carrinho que permita visualizar todos os produtos selecionados.

Cada item deverá apresentar:
- Nome do produto.
- Preço unitário.
- Quantidade selecionada.
- Subtotal do item.
- Botão para aumentar quantidade (+).
- Botão para diminuir quantidade (-).

Apresentar também:
- Quantidade total de itens.
- Valor total do pedido.
- Botão "Finalizar pedido".

O carrinho deverá possuir uma apresentação adequada tanto para computadores quanto para celulares.

### 2.4. Confirmação do pedido

Após o usuário clicar em "Finalizar pedido", validar se existem produtos no carrinho.

Caso o pedido seja válido, apresentar uma tela ou modal de confirmação contendo:

- Mensagem: "Pedido confirmado com sucesso!"
- Número fictício do pedido.
- Lista de produtos selecionados.
- Quantidades.
- Preços unitários.
- Subtotais.
- Valor total.

Incluir um botão "Voltar ao cardápio".

A confirmação será exclusivamente visual e simulada. Não deverá existir envio real de pedidos.

---

## 3. COMPORTAMENTOS E REGRAS DE NEGÓCIO

### 3.1. Adicionar produtos

Quando o usuário clicar em "Adicionar ao carrinho":

- Adicionar o produto ao carrinho.
- Caso o produto já exista, aumentar sua quantidade em uma unidade.
- Atualizar automaticamente a quantidade total de itens.
- Atualizar o valor total do pedido.

### 3.2. Controle de quantidade

Implementar os controles de quantidade:

- Botão (+): aumenta a quantidade em uma unidade.
- Botão (-): diminui a quantidade em uma unidade.
- A quantidade nunca poderá ser negativa.
- Quando a quantidade chegar a zero, remover o produto do carrinho.

### 3.3. Cálculo automático

Todos os cálculos deverão ser realizados automaticamente pelo front-end.

Fórmulas:

Subtotal do produto = Preço unitário × Quantidade.

Valor total = Soma dos subtotais de todos os produtos.

Utilizar formatação monetária brasileira (R$ 0,00).

### 3.4. Filtros por categoria

Permitir que o usuário selecione:

- Todas.
- Lanches.
- Bebidas.

O filtro deverá atualizar os produtos apresentados sem perder os itens já adicionados ao carrinho.

### 3.5. Validações

Implementar as seguintes regras:

- Não permitir finalizar pedidos vazios.
- Caso o carrinho esteja vazio, apresentar a mensagem: "Adicione pelo menos um produto antes de finalizar o pedido."
- Não permitir quantidades negativas.
- Não permitir valores incorretos nos cálculos.
- Impedir múltiplos acionamentos da confirmação durante o processamento visual.

As mensagens deverão ser claras e apresentadas de forma que o usuário consiga identificar e corrigir o problema.

### 3.6. Estados da interface

A aplicação deverá contemplar:

**Estado inicial:**
- Produtos disponíveis.
- Carrinho vazio.
- Valor total igual a R$ 0,00.

**Estado com produtos:**
- Produtos adicionados.
- Quantidades atualizadas.
- Subtotais e total recalculados.

**Estado de carrinho vazio:**
- Exibir mensagem informativa.
- Não permitir finalização.

**Estado de filtro:**
- Apresentar somente os produtos da categoria selecionada.

**Estado de confirmação:**
- Exibir resumo do pedido.
- Informar que a confirmação é simulada.

**Estado após confirmação:**
- Permitir retornar ao cardápio.
- Limpar o carrinho para iniciar uma nova seleção.

---

## 4. LIMITES DO ESCOPO

Este projeto deverá conter exclusivamente funcionalidades de front-end.

### Tecnologias e implementação

- Utilizar a estrutura front-end padrão do projeto gerado pelo Lovable.
- Utilizar componentes reutilizáveis.
- Manter os dados fictícios em estruturas locais, como arrays ou objetos.
- Utilizar estados da aplicação para controlar o carrinho, filtros e confirmação.
- Manter os cálculos centralizados e consistentes.
- Organizar o código de maneira simples e legível.

### Funcionalidades que NÃO devem ser implementadas

- Tela de login.
- Cadastro de usuários.
- Cadastro de produtos.
- Painel administrativo.
- Banco de dados.
- Backend.
- APIs.
- Integrações externas.
- Pagamentos.
- Pix ou cartão.
- Envio real de pedidos.
- Integração com WhatsApp.
- Sistema de entregas.
- Cálculo de frete.
- Cadastro de endereço.
- Histórico de pedidos.
- Cupons de desconto.
- Funcionalidades adicionais não especificadas.

Não ampliar o escopo do MVP.

---

## 5. CRITÉRIOS DE ACEITAÇÃO VISUAL

### Identidade visual

Criar uma identidade visual simples, moderna e acolhedora, relacionada ao segmento de lanchonetes.

Características desejadas:

- Fundo predominantemente claro.
- Cores suaves e receptivas.
- Evitar cores muito chamativas.
- Tipografia de fácil leitura.
- Cards com cantos levemente arredondados.
- Sombras discretas.
- Espaçamentos equilibrados.
- Ícones simples e intuitivos.

Sugestão de paleta:

- Fundo principal: branco ou cinza muito claro.
- Elementos secundários: bege claro.
- Texto principal: cinza escuro.
- Cor de destaque: marrom suave ou terracota discreta.
- Botões: cor de destaque com contraste adequado.

### Responsividade

A aplicação deverá funcionar adequadamente em:

**Computadores:**
- Catálogo organizado em grade de produtos.
- Carrinho facilmente acessível.
- Boa distribuição dos espaços.

**Tablets:**
- Grade adaptável.
- Elementos proporcionais.
- Navegação confortável.

**Celulares:**
- Produtos organizados em uma ou duas colunas, conforme a largura disponível.
- Carrinho adaptado para telas pequenas.
- Botões com dimensões adequadas para toque.
- Textos sem cortes.
- Sem rolagem horizontal indesejada.

### Acessibilidade

- Utilizar HTML semântico.
- Botões com nomes acessíveis.
- Imagens com textos alternativos.
- Contraste adequado entre textos e fundos.
- Navegação por teclado.
- Indicadores visíveis de foco.
- Mensagens de erro compreensíveis.
- Não utilizar apenas cores para indicar erros ou estados.

### Critérios finais de aceitação

O projeto será considerado aprovado quando:

1. Os seis produtos forem apresentados corretamente.
2. Todos os produtos possuírem nome, descrição, preço e categoria.
3. Os filtros por categoria funcionarem.
4. O usuário conseguir adicionar produtos ao carrinho.
5. O usuário conseguir aumentar e diminuir quantidades.
6. Nenhuma quantidade puder ficar negativa.
7. Os produtos forem removidos quando a quantidade chegar a zero.
8. Os subtotais forem calculados corretamente.
9. O valor total for atualizado automaticamente.
10. Não for possível confirmar um pedido vazio.
11. A confirmação apresentar corretamente o resumo do pedido.
12. O carrinho for limpo após a confirmação.
13. A aplicação funcionar em computadores, tablets e celulares.
14. Não existirem funcionalidades de backend, autenticação ou integrações externas.

**ORIENTAÇÃO FINAL:**

Priorize a simplicidade, organização e facilidade de utilização.

Não invente funcionalidades adicionais.

Implemente todos os comportamentos descritos nesta especificação e teste os fluxos principais de interação.

O resultado deverá ser um MVP funcional de cardápio digital, com dados simulados e exclusivamente front-end.