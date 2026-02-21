# CBO API - Express

API RESTful pública desenvolvida em **Node.js** para consultar ocupações com base na [Classificação Brasileira de Ocupações](http://www.mtecbo.gov.br/cbosite/pages/home.jsf) (CBO).

## Tecnologias Utilizadas

- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [SQLite3](https://www.sqlite.org/index.html)

## Instalação

1. **Instale as dependências**:

    ```bash
    npm install
    ```

2. **Inicie a aplicação**:
    - Desenvolvimento:

        ```bash
        npm run dev
        ```

    - Produção:

        ```bash
        npm start
        ```

## Endpoints

| Método | Endpoint       | Descrição                        |
| :----- | :------------- | :------------------------------- |
| GET    | `/cbo`         | Lista todas as ocupações         |
| GET    | `/cbo/:codigo` | Retorna uma ocupação pelo código |

## Observações

- O banco de dados utilizado é um arquivo SQLite localizado em `database/cbo.db`.
- O middleware `CORS` está habilitado para permitir requisições de aplicações frontend externas.
- A rota raiz `/` exibe uma mensagem simples de status indicando que a API está online.
- A pasta `resources/` armazena o arquivo `cbo2002_ocupacao.csv`, fonte oficial da [CBO](http://www.mtecbo.gov.br/cbosite/pages/downloads.jsf), utilizado para popular a tabela ocupacao no banco SQLite.

## Licença

Este projeto está licenciado sob os termos da [Licença MIT](https://opensource.org/licenses/MIT).

## Autor

Rafael Carls
