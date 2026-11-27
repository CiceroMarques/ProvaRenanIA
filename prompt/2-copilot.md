# PROMPT PARA GITHUB COPILOT — DESENVOLVIMENTO DO BACKEND

## 1. Objetivo

Preciso que você desenvolva a estrutura Backend do projeto **menu-mingle-moment**, utilizando como referência obrigatória o projeto Backend disponibilizado abaixo.

Antes de iniciar qualquer implementação, analise cuidadosamente o projeto BASE para compreender sua arquitetura, organização de pastas, padrões de nomenclatura, configuração, implementação das rotas, controllers, models e services.

O objetivo é reproduzir uma estrutura semelhante à do projeto BASE, adaptando-a às necessidades do projeto FrontEnd.

## 2. Caminhos dos projetos

**Projeto FrontEnd (onde deverá ser desenvolvido o Backend):**

`C:\Users\cicero62460606\Documents\ProvaDesenvolvimentoIA\menu-mingle-moment`

**Projeto BASE Backend (referência obrigatória):**

`C:\Users\cicero62460606\Documents\AulaRenan CRUD Objeto\aula-exemplo-backend-jp-2026`

Atenção:
- O projeto BASE deve ser utilizado como referência de arquitetura e implementação.
- O desenvolvimento deverá acontecer dentro da pasta do projeto FrontEnd.
- Não altere ou exclua arquivos do projeto BASE.
- Não substitua o FrontEnd existente.
- Preserve os componentes, páginas, estilos e funcionalidades já desenvolvidos.

## 3. Análise obrigatória do projeto BASE

Antes de programar, faça uma análise completa do projeto BASE e identifique:

- Organização das pastas e arquivos.
- Configuração do servidor.
- Forma de inicialização da aplicação.
- Organização dos Controllers.
- Estrutura dos Models.
- Funcionamento dos Routers.
- Responsabilidades dos Services.
- Configurações de conexão e persistência de dados.
- Bibliotecas e dependências utilizadas.
- Padrão de tratamento de erros.
- Padrão de nomenclatura e organização do código.
- Forma como as operações CRUD são implementadas.

Utilize o mesmo padrão de arquitetura sempre que possível, adaptando apenas o que for necessário para atender ao projeto `menu-mingle-moment`.

Não crie uma arquitetura diferente sem necessidade.

## 4. Estrutura de pastas obrigatória

Dentro do projeto FrontEnd, crie a estrutura Backend seguindo o padrão identificado no projeto BASE.

A estrutura deverá conter:

```text
menu-mingle-moment/
│
├── Src/
│   ├── config/
│   ├── controller/
│   ├── model/
│   ├── router/
│   └── service/
│
├── index.js
├── package.json
├── README.md
│
└── (demais arquivos existentes do FrontEnd)
```

Observações:
- Respeite a estrutura de pastas solicitada.
- Utilize JavaScript.
- Mantenha a separação de responsabilidades.
- Não concentre toda a lógica do Backend no arquivo index.js.
- Adapte os nomes dos arquivos conforme as entidades e funcionalidades identificadas no FrontEnd.
- Respeite os padrões de importação e exportação utilizados pelo projeto BASE.

## 5. Tecnologias

Utilize JavaScript como linguagem principal, seguindo as tecnologias e bibliotecas identificadas no projeto BASE.

Antes de adicionar qualquer dependência, verifique se ela já está presente no projeto ou se existe uma alternativa utilizada no Backend de referência.

Não introduza frameworks ou bibliotecas desnecessárias.

## 6. Integração com o FrontEnd

Analise o projeto `menu-mingle-moment` para identificar:

- Quais páginas e funcionalidades existem.
- Quais informações são apresentadas ao usuário.
- Quais formulários e campos são utilizados.
- Quais entidades precisam ser armazenadas.
- Quais operações precisam ser realizadas pelo Backend.
- Quais informações precisam ser enviadas e recebidas entre FrontEnd e Backend.

Com base nessa análise, desenvolva o Backend de maneira compatível com o FrontEnd existente.

Não invente funcionalidades que não tenham relação com o projeto.

Implemente as rotas necessárias para permitir a comunicação entre FrontEnd e Backend.

## 7. Operações CRUD

Implemente as operações CRUD necessárias para as entidades identificadas no projeto:

- **Create:** cadastrar novos registros.
- **Read:** consultar e listar registros.
- **Update:** atualizar registros existentes.
- **Delete:** excluir registros.

Cada operação deverá respeitar a organização da arquitetura:

- Model: representação e acesso aos dados.
- Service: regras de negócio e processamento.
- Controller: recebimento das requisições e retorno das respostas.
- Router: definição dos endpoints.
- Config: configurações necessárias para o funcionamento do Backend.

Não coloque regras de negócio diretamente nas rotas ou no index.

## 8. Arquivo index.js

Crie o arquivo `index.js` como ponto de entrada do Backend.

Ele deverá ser responsável por:

- Inicializar o servidor.
- Configurar os middlewares necessários.
- Configurar o tratamento de requisições JSON.
- Registrar as rotas.
- Configurar a comunicação com o FrontEnd quando necessário.
- Iniciar o servidor na porta definida pelo projeto.

Siga o padrão encontrado no Backend de referência.

## 9. README.md — Documentação

Crie um arquivo README.md completo, explicando o funcionamento do Backend.

A documentação deverá conter:

1. Nome e descrição do projeto.
2. Objetivo do Backend.
3. Tecnologias utilizadas.
4. Estrutura de pastas.
5. Responsabilidade de cada diretório.
6. Instalação das dependências.
7. Configuração necessária para execução.
8. Como iniciar o servidor.
9. Porta utilizada.
10. Endpoints disponíveis.
11. Métodos HTTP utilizados.
12. Exemplos de requisições e respostas.
13. Explicação das operações CRUD.
14. Integração entre FrontEnd e Backend.

A documentação deverá ser escrita em português e refletir exatamente o que foi implementado.

## 10. Validação e testes

Após finalizar a implementação:

- Verifique se todas as dependências estão instaladas.
- Verifique se os imports e exports estão corretos.
- Verifique se o servidor inicia sem erros.
- Teste todas as rotas implementadas.
- Teste as operações CRUD.
- Verifique se os dados estão sendo persistidos corretamente, conforme a tecnologia utilizada no projeto BASE.
- Verifique se o Backend consegue receber e responder às requisições do FrontEnd.
- Corrija eventuais erros encontrados.

Não considere o projeto concluído apenas porque os arquivos foram criados. É necessário validar o funcionamento.

## 11. Restrições importantes

- Não modifique o projeto BASE.
- Não apague arquivos existentes do FrontEnd.
- Não recrie o FrontEnd.
- Não altere desnecessariamente o layout ou os estilos.
- Não utilize TypeScript.
- Não utilize Python ou outras linguagens para implementar o Backend.
- Utilize JavaScript como tecnologia principal.
- Não crie funcionalidades sem relação com o projeto.
- Não deixe arquivos com códigos incompletos ou apenas exemplos fictícios.
- Não documente funcionalidades que não foram implementadas.

## 12. Ordem de execução

Execute as etapas na seguinte ordem:

**Etapa 1:** Analise o projeto BASE Backend e identifique seus padrões.

**Etapa 2:** Analise o projeto FrontEnd `menu-mingle-moment` e identifique suas entidades e funcionalidades.

**Etapa 3:** Compare os dois projetos e defina como adaptar a arquitetura do Backend.

**Etapa 4:** Crie a estrutura de pastas e arquivos dentro do projeto FrontEnd.

**Etapa 5:** Implemente Models, Services, Controllers, Routers e configurações.

**Etapa 6:** Desenvolva o arquivo index.js.

**Etapa 7:** Realize a integração necessária com o FrontEnd existente.

**Etapa 8:** Crie o README.md com a documentação completa.

**Etapa 9:** Execute os testes e corrija os problemas encontrados.

## 13. Resultado esperado

Ao finalizar, espero ter:

- Backend desenvolvido dentro do projeto `menu-mingle-moment`.
- Estrutura organizada conforme o projeto BASE.
- Pastas Src/config, controller, model, router e service.
- Arquivo index.js funcional.
- Arquivo package.json configurado.
- Arquivo README.md completo.
- Operações CRUD implementadas conforme as necessidades do FrontEnd.
- Comunicação funcional entre FrontEnd e Backend.
- Código organizado, reutilizável e seguindo os padrões do projeto de referência.

**IMPORTANTE:** Trabalhe diretamente nos arquivos do projeto, utilizando o modo Agent. Não quero apenas sugestões ou exemplos de código. Quero que você analise, implemente, integre, teste e documente o Backend completo, respeitando a arquitetura do projeto BASE.