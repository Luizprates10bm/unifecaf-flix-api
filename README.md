# UniFECAF Flix API

API RESTful desenvolvida em Node.js, Express e Prisma ORM integrada a um banco de dados MySQL para gerenciamento e consulta do catálogo de filmes do UniFECAF Flix.

## Tecnologias Utilizadas
- **Node.js** e **Express** (servidor e gerenciamento de rotas)
- **Prisma ORM (v5)** (mapeamento objeto-relacional e consultas)
- **MySQL** (banco de dados relacional)
- **Dotenv** e **CORS** (variáveis de ambiente e controle de acesso)

## Estrutura do Projeto
- `database/script_filmes.sql` — Script SQL de criação do banco `db_unifecaf_flix`, da tabela `tbl_filme` e inserção dos registros iniciais.
- `prisma/schema.prisma` — Configuração da conexão e mapeamento da model `Filme`.
- `src/models/filmeModel.js` — Camada de acesso aos dados via Prisma Client.
- `src/controllers/filmeController.js` — Validação de parâmetros, tratamento de erros e respostas HTTP.
- `src/routes/filmeRoutes.js` — Definição dos endpoints da aplicação.
- `src/app.js` — Inicialização do servidor Express na porta `8080`.

## Endpoints da API
- `GET /v1/controle-filmes/filme` — Retorna todos os filmes cadastrados e a quantidade total.
- `GET /v1/controle-filmes/filme/:id` — Retorna os dados de um filme específico a partir do seu ID.
- `GET /v1/controle-filmes/filtro/filme?nome=termo` — Busca filmes cujo título ou sinopse contenham o termo informado.

## Como Executar Localmente
1. Execute o arquivo `database/script_filmes.sql` no MySQL Workbench para criar o banco e popular a tabela.
2. Crie um arquivo `.env` na raiz com a string de conexão (`DATABASE_URL`) e a porta (`PORT=8080`).
3. Instale as dependências do projeto:
   `npm install`
4. Gere o cliente do Prisma:
   `npx prisma generate`
5. Inicie o servidor:
   `node src/app.js`
