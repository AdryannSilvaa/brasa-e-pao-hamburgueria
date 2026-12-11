import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  formatarPreco, precoUnitario, chaveItem, carrinhoReducer, calcularDesconto, calcularTotais,
  validarPedido, montarMensagem, linkWhatsApp, situacaoLoja, hora, PEDIDO_MINIMO_ENTREGA,
} from '../src/lib/pedido.js';
import { filtrarProdutos } from '../src/lib/filtro.js';
import { PRODUTOS, ADICIONAIS, BAIRROS, CATEGORIAS, LOJA } from '../src/data/cardapio.js';

const smash = PRODUTOS.find((p) => p.id === 'smash-duplo');

test('formata preços em reais', () => {
  assert.equal(formatarPreco(2590), 'R$ 25,90');
  assert.equal(formatarPreco(123456), 'R$ 1.234,56');
  assert.equal(formatarPreco(0), 'R$ 0,00');
});

test('preço unitário soma os adicionais', () => {
  assert.equal(precoUnitario(smash, ['bacon', 'cheddar'], ADICIONAIS), 3290 + 500 + 400);
  assert.equal(precoUnitario(smash, ['inexistente'], ADICIONAIS), 3290);
});

test('a chave ignora a ordem dos adicionais e maiúsculas da observação', () => {
  assert.equal(chaveItem('x', ['b', 'a'], 'Sem Cebola '), chaveItem('x', ['a', 'b'], 'sem cebola'));
  assert.notEqual(chaveItem('x', ['a']), chaveItem('x', ['b']));
});

test('carrinho junta itens iguais e separa diferentes', () => {
  let c = carrinhoReducer([], { tipo: 'adicionar', produtoId: 'smash-duplo', unitario: 3290 });
  c = carrinhoReducer(c, { tipo: 'adicionar', produtoId: 'smash-duplo', unitario: 3290, quantidade: 2 });
  c = carrinhoReducer(c, { tipo: 'adicionar', produtoId: 'smash-duplo', adicionais: ['bacon'], unitario: 3790 });
  assert.equal(c.length, 2);
  assert.equal(c[0].quantidade, 3);
});

test('carrinho altera, limita e remove quantidades', () => {
  let c = carrinhoReducer([], { tipo: 'adicionar', produtoId: 'brownie', unitario: 1690 });
  const chave = c[0].chave;
  c = carrinhoReducer(c, { tipo: 'quantidade', chave, quantidade: 50 });
  assert.equal(c[0].quantidade, 20);
  c = carrinhoReducer(c, { tipo: 'quantidade', chave, quantidade: 0 });
  assert.equal(c.length, 0);
  c = carrinhoReducer([{ chave: 'a', quantidade: 1, unitario: 1 }], { tipo: 'limpar' });
  assert.deepEqual(c, []);
});

test('cupons: percentual, fixo com mínimo e inválido', () => {
  assert.equal(calcularDesconto(5000, 'brasa10'), 500);
  assert.equal(calcularDesconto(5000, 'FRITAS'), 0);
  assert.equal(calcularDesconto(7000, 'FRITAS'), 1200);
  assert.equal(calcularDesconto(7000, 'NADA'), 0);
});

test('totais com taxa de entrega, frete grátis e pedido mínimo', () => {
  const centro = BAIRROS[0];
  const pouco = [{ unitario: 2000, quantidade: 1 }];
  const t1 = calcularTotais(pouco, { modo: 'entrega', bairro: centro });
  assert.equal(t1.entrega, 500);
  assert.equal(t1.faltaMinimo, PEDIDO_MINIMO_ENTREGA - 2000);
  assert.equal(calcularTotais(pouco, { modo: 'retirada', bairro: centro }).total, 2000);
  const muito = [{ unitario: 4000, quantidade: 3 }];
  const t2 = calcularTotais(muito, { modo: 'entrega', bairro: centro, cupom: 'BRASA10' });
  assert.equal(t2.desconto, 1200);
  assert.equal(t2.entrega, 500); // 12000 - 1200 = 10800 < 12000: ainda paga entrega
  assert.equal(t2.total, 10800 + 500);
});

test('validação do checkout', () => {
  const totais = { quantidade: 2, total: 6000, faltaMinimo: 0 };
  const ok = { nome: 'Ana', telefone: '(14) 99999-1234', modo: 'entrega', bairro: 'centro', endereco: 'Rua A, 10', pagamento: 'pix' };
  assert.deepEqual(validarPedido(ok, totais), {});
  const erros = validarPedido({ ...ok, nome: '', telefone: '123', endereco: '', pagamento: '' }, totais);
  assert.deepEqual(Object.keys(erros).sort(), ['endereco', 'nome', 'pagamento', 'telefone']);
  assert.ok(validarPedido({ ...ok, pagamento: 'dinheiro', troco: '50' }, totais).troco);
  assert.deepEqual(validarPedido({ ...ok, pagamento: 'dinheiro', troco: '100' }, totais), {});
  assert.ok(validarPedido(ok, { ...totais, faltaMinimo: 500 }).itens);
  assert.deepEqual(validarPedido({ ...ok, modo: 'retirada', bairro: '', endereco: '' }, totais), {});
});

test('mensagem do WhatsApp traz itens, adicionais, total e endereço', () => {
  const itens = carrinhoReducer([], { tipo: 'adicionar', produtoId: 'smash-duplo', adicionais: ['bacon'], observacao: 'sem picles', quantidade: 2, unitario: 3790 });
  const dados = { nome: 'Ana', telefone: '14999991234', modo: 'entrega', endereco: 'Rua A, 10', pagamento: 'dinheiro', troco: '100', cupom: '' };
  const totais = calcularTotais(itens, { modo: 'entrega', bairro: BAIRROS[0] });
  const msg = montarMensagem({ itens, produtos: PRODUTOS, adicionais: ADICIONAIS, dados, totais, bairroNome: 'Centro' });
  assert.match(msg, /2x Smash Duplo – R\$ 75,80/);
  assert.match(msg, /\+ Bacon crocante/);
  assert.match(msg, /Obs\.: sem picles/);
  assert.match(msg, /\*Total: R\$ 80,80\*/);
  assert.match(msg, /Rua A, 10 – Centro/);
  assert.match(msg, /troco para R\$ 100/);
  assert.equal(linkWhatsApp('+55 (14) 9999', 'a b'), 'https://wa.me/55149999?text=a%20b');
});

test('situação da loja: aberta, fechada e madrugada de sábado', () => {
  const h = LOJA.horarios;
  // 2026-12-08 é terça-feira
  assert.equal(situacaoLoja(new Date(2026, 11, 8, 19, 0), h).aberto, true);
  const antes = situacaoLoja(new Date(2026, 11, 8, 15, 0), h);
  assert.equal(antes.aberto, false);
  assert.equal(antes.hoje, true);
  // segunda fechada: próxima abertura terça
  const seg = situacaoLoja(new Date(2026, 11, 7, 20, 0), h);
  assert.equal(seg.aberto, false);
  assert.equal(seg.proximoDia, 2);
  // sábado 00:30 ainda é o expediente de sexta
  assert.equal(situacaoLoja(new Date(2026, 11, 12, 0, 30), h).aberto, true);
  assert.equal(hora(18 * 60), '18h');
  assert.equal(hora(23 * 60 + 30), '23h30');
});

test('dados do cardápio são consistentes', () => {
  const ids = new Set();
  for (const p of PRODUTOS) {
    assert.ok(!ids.has(p.id), `id repetido ${p.id}`);
    ids.add(p.id);
    assert.ok(CATEGORIAS.some((c) => c.id === p.categoria), p.id);
    assert.ok(Number.isInteger(p.preco) && p.preco > 0, p.id);
    for (const a of p.adicionais) assert.ok(ADICIONAIS.some((x) => x.id === a), `${p.id}:${a}`);
  }
  for (const c of CATEGORIAS) assert.ok(PRODUTOS.some((p) => p.categoria === c.id), c.id);
});

test('busca ignora acentos e combina com a categoria', () => {
  assert.ok(filtrarProdutos(PRODUTOS, { busca: 'pao' }).length > 0);
  assert.deepEqual(filtrarProdutos(PRODUTOS, { busca: 'VEGETARIANO' }).map((p) => p.id), ['veggie-horta']);
  assert.ok(filtrarProdutos(PRODUTOS, { categoria: 'bebidas' }).every((p) => p.categoria === 'bebidas'));
  assert.equal(filtrarProdutos(PRODUTOS, { categoria: 'sobremesas', busca: 'bacon' }).length, 0);
});
