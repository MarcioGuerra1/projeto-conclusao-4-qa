const { test, expect } = require('@playwright/test');

// Aqui eu trago os dados do animal, da usuária e do pedido
const { animal, usuaria, pedido } = require('../data/massa.json');

// Os testes rodam em ordem, porque a consulta depende do cadastro e da venda.
// Se um falhar, os seguintes não são executados.
test.describe.configure({ mode: 'serial' });

// Mostro a resposta da API no terminal, para acompanhar a execução
function mostrarResposta(chamada, resposta, corpo) {
  console.log(`\n${chamada} -> status ${resposta.status()}`);
  console.log(JSON.stringify(corpo, null, 2));
}

test.describe('Venda do Bichento para a Hermione Granger', () => {
  test('4.1 - Cadastrar o gato Bichento', async ({ request }) => {
    // Envio os dados do Bichento para a API
    const resposta = await request.post('pet', { data: animal });
    expect(resposta.status()).toBe(200);

    const corpo = await resposta.json();
    mostrarResposta('POST /pet', resposta, corpo);

    // Confiro se a API devolveu o mesmo animal que eu cadastrei
    expect(corpo.id).toBe(animal.id);
    expect(corpo.name).toBe('Bichento');
    expect(corpo.category.name).toBe('gato');
    expect(corpo.status).toBe('available');
  });

  test('4.2 - Cadastrar a usuária Hermione Granger', async ({ request }) => {
    const resposta = await request.post('user', { data: usuaria });
    expect(resposta.status()).toBe(200);

    const corpo = await resposta.json();
    mostrarResposta('POST /user', resposta, corpo);

    // No cadastro, a API devolve o id da usuária como texto, no campo message
    expect(corpo.code).toBe(200);
    expect(corpo.message).toBe(String(usuaria.id));
  });

  test('4.3 - Vender o Bichento para a Hermione', async ({ request }) => {
    // O pedido da PetStore não tem campo para o comprador.
    // Por isso, só consigo informar o animal (petId).
    const resposta = await request.post('store/order', { data: pedido });
    expect(resposta.status()).toBe(200);

    const corpo = await resposta.json();
    mostrarResposta('POST /store/order', resposta, corpo);

    expect(corpo.id).toBe(pedido.id);
    expect(corpo.petId).toBe(animal.id);
    expect(corpo.quantity).toBe(1);
    expect(corpo.status).toBe('placed');
    expect(corpo.complete).toBe(true);
  });

  test('4.4 - Consultar o status do Bichento após a venda', async ({ request }) => {
    const resposta = await request.get(`pet/${animal.id}`);
    expect(resposta.status()).toBe(200);

    const corpo = await resposta.json();
    mostrarResposta(`GET /pet/${animal.id}`, resposta, corpo);

    expect(corpo.id).toBe(animal.id);
    expect(corpo.name).toBe('Bichento');

    // Atenção: em uma loja, eu esperaria "sold" (vendido).
    // Este teste registra o que a API faz hoje: o animal continua "available".
    expect(corpo.status).toBe('available');
  });

  test('4.5 - Consultar a ordem de venda', async ({ request }) => {
    const resposta = await request.get(`store/order/${pedido.id}`);
    expect(resposta.status()).toBe(200);

    const corpo = await resposta.json();
    mostrarResposta(`GET /store/order/${pedido.id}`, resposta, corpo);

    // Confiro se é o pedido que eu fiz e se ele é do Bichento
    expect(corpo.id).toBe(pedido.id);
    expect(corpo.petId).toBe(animal.id);
    expect(corpo.status).toBe('placed');
    expect(corpo.complete).toBe(true);
  });
});
