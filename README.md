# Projeto de Conclusão 4 – Testes de API com Playwright

Testes automatizados da API pública [Swagger PetStore](https://petstore.swagger.io), feitos com Playwright e JavaScript. O cenário é a venda do gato **Bichento** para a usuária **Hermione Granger**.

## Vídeo da execução

[Assistir ao vídeo no Loom](https://www.loom.com/share/31ff2cf5df3841d49ddfd80850631b7a)

## Testes

| Item | Teste | Requisição | O que é validado |
|---|---|---|---|
| 4.1 | Cadastrar o gato Bichento | `POST /pet` | status 200, id, nome, categoria e status `available` |
| 4.2 | Cadastrar a usuária Hermione Granger | `POST /user` | status 200 e id da usuária no campo `message` |
| 4.3 | Vender o Bichento para a Hermione | `POST /store/order` | status 200, número do pedido, id do animal, quantidade e status `placed` |
| 4.4 | Consultar o status do animal após a venda | `GET /pet/{id}` | status 200, id, nome e status `available` |
| 4.5 | Consultar a ordem de venda | `GET /store/order/{id}` | status 200, número do pedido, id do animal e status `placed` |

## Estrutura do projeto

```
projeto-conclusao-4-qa/
├── data/
│   └── massa.json               # dados do animal, da usuária e do pedido
├── tests/
│   └── venda-bichento.spec.js   # testes 4.1 a 4.5
├── playwright.config.js         # endereço da API e relatórios
├── package.json
└── README.md
```

## Como executar

É preciso ter o [Node.js](https://nodejs.org) instalado. Os testes são só de API, então não é necessário instalar navegadores.

```bash
npm install
npm test
```

Para abrir o relatório em HTML:

```bash
npm run report
```

## Pontos de atenção

- **O pedido não identifica o comprador.** O pedido da PetStore não tem campo para o usuário, então a venda não fica ligada à Hermione.
- **O animal continua `available` depois da venda.** Em uma loja, o esperado seria `sold`. O teste 4.4 registra o comportamento atual da API.
- **A API é pública.** Outras pessoas podem alterar os mesmos dados. Por isso, os testes rodam em sequência e, se um falhar, o conjunto é executado mais uma vez desde o 4.1.

## Tecnologias

- Playwright Test
- JavaScript
- Node.js

---

Marcio Guerra – QA | Analista de Teste
