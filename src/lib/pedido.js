// Regras do pedido: preços em centavos (inteiros) para não ter erro de arredondamento.

export const PEDIDO_MINIMO_ENTREGA = 3000; // R$ 30,00
export const FRETE_GRATIS_A_PARTIR = 12000; // R$ 120,00

const formatador = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

/** 2590 -> "R$ 25,90" */
export function formatarPreco(centavos) {
  return formatador.format((Number(centavos) || 0) / 100).replace(/ /g, ' ');
}

/** Preço de uma unidade do produto com os adicionais escolhidos. */
export function precoUnitario(produto, adicionaisIds = [], catalogoAdicionais = []) {
  const extras = adicionaisIds.reduce((soma, id) => {
    const adicional = catalogoAdicionais.find((a) => a.id === id);
    return soma + (adicional ? adicional.preco : 0);
  }, 0);
  return produto.preco + extras;
}

/** Chave que identifica itens iguais no carrinho (mesmo produto, adicionais e observação). */
export function chaveItem(produtoId, adicionaisIds = [], observacao = '') {
  return [produtoId, [...adicionaisIds].sort().join('+'), observacao.trim().toLowerCase()].join('|');
}

/** Reducer do carrinho. Estado: lista de { chave, produtoId, adicionais, observacao, quantidade, unitario }. */
export function carrinhoReducer(estado, acao) {
  switch (acao.tipo) {
    case 'adicionar': {
      const { produtoId, adicionais = [], observacao = '', quantidade = 1, unitario } = acao;
      if (!produtoId || quantidade < 1) return estado;
      const chave = chaveItem(produtoId, adicionais, observacao);
      const existente = estado.find((i) => i.chave === chave);
      if (existente) {
        return estado.map((i) => (i.chave === chave ? { ...i, quantidade: Math.min(20, i.quantidade + quantidade) } : i));
      }
      return [...estado, { chave, produtoId, adicionais: [...adicionais].sort(), observacao: observacao.trim(), quantidade: Math.min(20, quantidade), unitario }];
    }
    case 'quantidade': {
      if (acao.quantidade <= 0) return estado.filter((i) => i.chave !== acao.chave);
      return estado.map((i) => (i.chave === acao.chave ? { ...i, quantidade: Math.min(20, acao.quantidade) } : i));
    }
    case 'remover':
      return estado.filter((i) => i.chave !== acao.chave);
    case 'limpar':
      return [];
    default:
      return estado;
  }
}

export const CUPONS = {
  BRASA10: { tipo: 'percentual', valor: 10, descricao: '10% de desconto no primeiro pedido' },
  FRITAS: { tipo: 'fixo', valor: 1200, minimo: 6000, descricao: 'R$ 12 off em pedidos acima de R$ 60' },
};

/** Desconto em centavos para o cupom, ou 0 se inválido/não aplicável. */
export function calcularDesconto(subtotal, codigo) {
  const cupom = CUPONS[String(codigo ?? '').trim().toUpperCase()];
  if (!cupom) return 0;
  if (cupom.minimo && subtotal < cupom.minimo) return 0;
  const desconto = cupom.tipo === 'percentual' ? Math.round((subtotal * cupom.valor) / 100) : cupom.valor;
  return Math.min(desconto, subtotal);
}

/** Totais do pedido. modo: 'entrega' | 'retirada'. bairro: { taxa } ou null. */
export function calcularTotais(itens, { modo = 'entrega', bairro = null, cupom = '' } = {}) {
  const subtotal = itens.reduce((s, i) => s + i.unitario * i.quantidade, 0);
  const desconto = calcularDesconto(subtotal, cupom);
  const base = subtotal - desconto;
  let entrega = 0;
  if (modo === 'entrega') {
    entrega = bairro ? bairro.taxa : 0;
    if (base >= FRETE_GRATIS_A_PARTIR) entrega = 0;
  }
  const faltaMinimo = modo === 'entrega' ? Math.max(0, PEDIDO_MINIMO_ENTREGA - base) : 0;
  const quantidade = itens.reduce((s, i) => s + i.quantidade, 0);
  return { subtotal, desconto, entrega, total: base + entrega, faltaMinimo, quantidade };
}

const soDigitos = (t) => String(t ?? '').replace(/\D/g, '');

/** Valida os dados do checkout. Devolve um objeto { campo: mensagem }. */
export function validarPedido(dados, totais) {
  const erros = {};
  if (!totais || totais.quantidade === 0) erros.itens = 'Seu carrinho está vazio.';
  if (!dados.nome || dados.nome.trim().length < 2) erros.nome = 'Informe seu nome.';
  const tel = soDigitos(dados.telefone);
  if (tel.length < 10 || tel.length > 11) erros.telefone = 'Telefone com DDD, só números.';
  if (dados.modo === 'entrega') {
    if (!dados.bairro) erros.bairro = 'Escolha o bairro.';
    if (!dados.endereco || dados.endereco.trim().length < 5) erros.endereco = 'Informe rua e número.';
    if (totais && totais.faltaMinimo > 0) erros.itens = `Pedido mínimo para entrega: ${formatarPreco(PEDIDO_MINIMO_ENTREGA)}.`;
  }
  if (!['pix', 'cartao', 'dinheiro'].includes(dados.pagamento)) erros.pagamento = 'Escolha a forma de pagamento.';
  if (dados.pagamento === 'dinheiro' && dados.troco) {
    const troco = Math.round(parseFloat(String(dados.troco).replace(',', '.')) * 100);
    if (!Number.isFinite(troco) || (totais && troco < totais.total)) erros.troco = 'O troco deve ser maior que o total.';
  }
  return erros;
}

const PAGAMENTOS = { pix: 'Pix', cartao: 'Cartão na entrega', dinheiro: 'Dinheiro' };

/** Monta a mensagem do pedido para o WhatsApp. */
export function montarMensagem({ itens, produtos, adicionais, dados, totais, bairroNome }) {
  const linhas = ['*Novo pedido – Brasa & Pão*', ''];
  for (const item of itens) {
    const produto = produtos.find((p) => p.id === item.produtoId);
    linhas.push(`${item.quantidade}x ${produto ? produto.nome : item.produtoId} – ${formatarPreco(item.unitario * item.quantidade)}`);
    const extras = item.adicionais.map((id) => adicionais.find((a) => a.id === id)?.nome).filter(Boolean);
    if (extras.length) linhas.push(`   + ${extras.join(', ')}`);
    if (item.observacao) linhas.push(`   Obs.: ${item.observacao}`);
  }
  linhas.push('', `Subtotal: ${formatarPreco(totais.subtotal)}`);
  if (totais.desconto) linhas.push(`Desconto (${String(dados.cupom).toUpperCase()}): -${formatarPreco(totais.desconto)}`);
  if (dados.modo === 'entrega') linhas.push(`Entrega: ${totais.entrega ? formatarPreco(totais.entrega) : 'grátis'}`);
  linhas.push(`*Total: ${formatarPreco(totais.total)}*`, '');
  linhas.push(`Nome: ${dados.nome.trim()}`, `Telefone: ${dados.telefone.trim()}`);
  if (dados.modo === 'entrega') {
    linhas.push(`Entrega em: ${dados.endereco.trim()} – ${bairroNome}`);
    if (dados.complemento) linhas.push(`Complemento: ${dados.complemento.trim()}`);
  } else {
    linhas.push('Vou retirar no balcão.');
  }
  let pagamento = PAGAMENTOS[dados.pagamento] ?? dados.pagamento;
  if (dados.pagamento === 'dinheiro' && dados.troco) pagamento += ` (troco para R$ ${String(dados.troco).trim()})`;
  linhas.push(`Pagamento: ${pagamento}`);
  return linhas.join('\n');
}

export function linkWhatsApp(numero, texto) {
  return `https://wa.me/${soDigitos(numero)}?text=${encodeURIComponent(texto)}`;
}

/**
 * Situação da loja num horário. horarios: { [diaSemana 0-6]: [abre, fecha] } em minutos desde 00:00;
 * fecha pode passar de 1440 (madrugada do dia seguinte).
 */
export function situacaoLoja(data, horarios) {
  const dia = data.getDay();
  const minutos = data.getHours() * 60 + data.getMinutes();
  const ontem = horarios[(dia + 6) % 7];
  if (ontem && ontem[1] > 1440 && minutos < ontem[1] - 1440) return { aberto: true, fechaAs: ontem[1] - 1440 };
  const hoje = horarios[dia];
  if (hoje && minutos >= hoje[0] && minutos < hoje[1]) return { aberto: true, fechaAs: hoje[1] % 1440 };
  for (let i = 0; i < 7; i++) {
    const d = (dia + i) % 7;
    const h = horarios[d];
    if (h && (i > 0 || minutos < h[0])) return { aberto: false, proximoDia: d, abreAs: h[0], hoje: i === 0 };
  }
  return { aberto: false };
}

export const hora = (min) => `${String(Math.floor(min / 60) % 24).padStart(2, '0')}h${min % 60 ? String(min % 60).padStart(2, '0') : ''}`;
