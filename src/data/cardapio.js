// Cardápio fictício para portfólio. Preços em centavos.
const foto = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
export { foto };

export const LOJA = {
  nome: 'Brasa & Pão',
  slogan: 'Hambúrguer artesanal na brasa',
  whatsapp: '5514999990000',
  telefone: '(14) 99999-0000',
  endereco: 'Rua das Brasas, 120 – Centro',
  cidade: 'Bauru – SP',
  instagram: '@brasaepao',
  // 0 = domingo. Minutos desde 00:00; 1440+ = madrugada seguinte.
  horarios: {
    0: [18 * 60, 23 * 60 + 30],
    2: [18 * 60, 23 * 60 + 30],
    3: [18 * 60, 23 * 60 + 30],
    4: [18 * 60, 23 * 60 + 30],
    5: [18 * 60, 24 * 60 + 60],
    6: [18 * 60, 24 * 60 + 60],
  },
  tempoEntrega: '35–50 min',
};

export const DIAS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];

export const BAIRROS = [
  { id: 'centro', nome: 'Centro', taxa: 500 },
  { id: 'vila-universitaria', nome: 'Vila Universitária', taxa: 600 },
  { id: 'jardim-america', nome: 'Jardim América', taxa: 700 },
  { id: 'altos-da-cidade', nome: 'Altos da Cidade', taxa: 800 },
  { id: 'vila-cardia', nome: 'Vila Cardia', taxa: 600 },
  { id: 'jardim-estoril', nome: 'Jardim Estoril', taxa: 900 },
  { id: 'nucleo-geisel', nome: 'Núcleo Geisel', taxa: 1000 },
];

export const CATEGORIAS = [
  { id: 'burgers', nome: 'Burgers' },
  { id: 'frango-veg', nome: 'Frango & Veg' },
  { id: 'combos', nome: 'Combos' },
  { id: 'acompanhamentos', nome: 'Acompanhamentos' },
  { id: 'bebidas', nome: 'Bebidas & Shakes' },
  { id: 'sobremesas', nome: 'Sobremesas' },
];

export const ADICIONAIS = [
  { id: 'bacon', nome: 'Bacon crocante', preco: 500 },
  { id: 'cheddar', nome: 'Cheddar extra', preco: 400 },
  { id: 'blend', nome: 'Blend extra 90 g', preco: 900 },
  { id: 'ovo', nome: 'Ovo', preco: 300 },
  { id: 'cebola', nome: 'Cebola caramelizada', preco: 400 },
  { id: 'jalapeno', nome: 'Jalapeño', preco: 350 },
];

const B = ['bacon', 'cheddar', 'blend', 'ovo', 'cebola', 'jalapeno'];

export const PRODUTOS = [
  { id: 'smash-duplo', categoria: 'burgers', nome: 'Smash Duplo', preco: 3290, foto: foto('photo-1607013251379-e6eecfffe234'), descricao: 'Dois smash de 90 g com crosta, cheddar inglês derretido, picles da casa e molho Brasa no pão brioche.', tags: ['mais pedido'], adicionais: B },
  { id: 'brasa-classico', categoria: 'burgers', nome: 'Brasa Clássico', preco: 2890, foto: foto('photo-1571091718767-18b5b1457add'), descricao: 'Blend de 160 g na brasa, queijo prato, alface americana, tomate, cebola roxa e maionese verde.', tags: [], adicionais: B },
  { id: 'cheddar-melt', categoria: 'burgers', nome: 'Cheddar Melt', preco: 3490, foto: foto('photo-1572802419224-296b0aeee0d9'), descricao: 'Dois blends de 120 g, muito cheddar cremoso, cebola caramelizada e pão australiano.', tags: ['queijudo'], adicionais: B },
  { id: 'bacon-brasa', categoria: 'burgers', nome: 'Bacon Brasa', preco: 3590, foto: foto('photo-1603064752734-4c48eff53d05'), descricao: 'Blend de 160 g, bacon em tiras, cheddar, cebola roxa, tomate e barbecue defumado da casa.', tags: [], adicionais: B },
  { id: 'costela-bbq', categoria: 'burgers', nome: 'Costela BBQ', preco: 3890, foto: foto('photo-1549611016-3a70d82b5040'), descricao: 'Blend de costela 180 g, queijo coalho maçaricado, repolho roxo agridoce e barbecue de rapadura.', tags: ['da casa'], adicionais: B },
  { id: 'trufado', categoria: 'burgers', nome: 'Trufado', preco: 4290, foto: foto('photo-1596956470007-2bf6095e7e16'), descricao: 'Blend de 180 g, brie, cogumelos salteados, rúcula e maionese de trufa negra.', tags: ['premium'], adicionais: B },
  { id: 'kids', categoria: 'burgers', nome: 'Brasinha Kids', preco: 2290, foto: foto('photo-1572448862527-d3c904757de6'), descricao: 'Blend de 90 g, queijo prato e ketchup no pão macio. Acompanha batata pequena.', tags: [], adicionais: ['bacon', 'cheddar'] },

  { id: 'chicken-crispy', categoria: 'frango-veg', nome: 'Chicken Crispy', preco: 2990, foto: foto('photo-1606755962773-d324e0a13086'), descricao: 'Sobrecoxa empanada no panko, coleslaw, picles e maionese de alho no brioche.', tags: ['crocante'], adicionais: ['bacon', 'cheddar', 'jalapeno'] },
  { id: 'chicken-monster', categoria: 'frango-veg', nome: 'Chicken Monster', preco: 3990, foto: foto('photo-1606149059549-6042addafc5a'), descricao: 'Três filés crocantes, cheddar, bacon, molho picante e cebola crispy. Para dividir (ou não).', tags: ['gigante'], adicionais: ['bacon', 'cheddar', 'jalapeno'] },
  { id: 'veggie-horta', categoria: 'frango-veg', nome: 'Veggie da Horta', preco: 3190, foto: foto('photo-1525059696034-4967a8e1dca2'), descricao: 'Hambúrguer de grão-de-bico e cogumelos, queijo, abacate, mix de folhas e molho de iogurte.', tags: ['vegetariano'], adicionais: ['cheddar', 'cebola', 'jalapeno'] },

  { id: 'combo-smash', categoria: 'combos', nome: 'Combo Smash', preco: 4490, foto: foto('photo-1551782450-a2132b4ba21d'), descricao: 'Smash Duplo + batata frita média + refrigerante lata.', tags: ['economize R$ 9'], adicionais: B },
  { id: 'combo-casal', categoria: 'combos', nome: 'Combo Casal', preco: 8990, foto: foto('photo-1561758033-d89a9ad46330'), descricao: '2 burgers clássicos + batata rústica grande + onion rings + 2 refrigerantes.', tags: ['para 2'], adicionais: [] },

  { id: 'batata-frita', categoria: 'acompanhamentos', nome: 'Batata Frita', preco: 1590, foto: foto('photo-1630384060421-cb20d0e0649d'), descricao: 'Palito fino, sequinha, com sal de ervas e maionese da casa.', tags: [], adicionais: ['cheddar', 'bacon'] },
  { id: 'batata-rustica', categoria: 'acompanhamentos', nome: 'Batata Rústica', preco: 1890, foto: foto('photo-1598679253544-2c97992403ea'), descricao: 'Com casca, alecrim e alho confitado. Acompanha molho de queijo.', tags: [], adicionais: ['cheddar', 'bacon'] },
  { id: 'onion-rings', categoria: 'acompanhamentos', nome: 'Onion Rings', preco: 1790, foto: foto('photo-1639024471283-03518883512d'), descricao: 'Anéis de cebola empanados na cerveja, com barbecue para mergulhar.', tags: [], adicionais: [] },

  { id: 'refri-lata', categoria: 'bebidas', nome: 'Refrigerante lata', preco: 690, foto: foto('photo-1544241907-f3f1f5ded15a'), descricao: 'Cola, cola zero, guaraná ou laranja – avise na observação.', tags: [], adicionais: [] },
  { id: 'shake-oreo', categoria: 'bebidas', nome: 'Shake de Cookies', preco: 2190, foto: foto('photo-1572490122747-3968b75cc699'), descricao: 'Sorvete de baunilha batido com biscoito de chocolate e calda. 400 ml.', tags: [], adicionais: [] },
  { id: 'shake-morango', categoria: 'bebidas', nome: 'Shake de Morango', preco: 1990, foto: foto('photo-1579954115545-a95591f28bfc'), descricao: 'Morangos frescos, sorvete de creme e chantilly. 400 ml.', tags: [], adicionais: [] },
  { id: 'shake-brownie', categoria: 'bebidas', nome: 'Shake Brownie Overload', preco: 2490, foto: foto('photo-1594488506255-a8bbfdeedbaf'), descricao: 'Chocolate belga, pedaços de brownie e calda quente. 500 ml.', tags: ['exagerado'], adicionais: [] },

  { id: 'brownie', categoria: 'sobremesas', nome: 'Brownie com sorvete', preco: 1690, foto: foto('photo-1636743715220-d8f8dd900b87'), descricao: 'Brownie quentinho de chocolate meio amargo com bola de sorvete de creme.', tags: [], adicionais: [] },
];

export const FOTOS = {
  hero: foto('photo-1676887451694-713019c9031f', 2000),
  destaque: foto('photo-1607013251379-e6eecfffe234', 1200),
  grelha: foto('photo-1554306297-0c86e837d24b', 1200),
  chapa: foto('photo-1522244451342-a41bf8a13d73', 1200),
  servindo: foto('photo-1571805618149-3a772570ebcd', 1200),
  maos: foto('photo-1590915063357-4cd7e69899ca', 1200),
};
