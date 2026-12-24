const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',

  // A API é pública e outra pessoa pode mudar os dados no meio do teste.
  // Se algum item falhar, o Playwright tenta mais uma vez, desde o 4.1.
  retries: 1,

  // "list" mostra o resultado no terminal e "html" gera o relatório
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    // Endereço da API. A barra no final é necessária: sem ela, o "v2" se perde.
    baseURL: 'https://petstore.swagger.io/v2/',
    extraHTTPHeaders: { Accept: 'application/json' },
  },
});
