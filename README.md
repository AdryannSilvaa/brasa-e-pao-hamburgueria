# Brasa & Pão · Hamburgueria

Site de hamburgueria artesanal (marca fictícia) feito em **React 19 + Vite**. O cliente monta o pedido no site e finaliza pelo **WhatsApp** com a mensagem já formatada para a cozinha.

**Demo:** https://adryannsilvaa.github.io/brasa-e-pao-hamburgueria/

![Página inicial](docs/home.jpg)

## Funcionalidades

- **Cardápio** com 20 itens em 6 categorias, abas fixas e busca que ignora acentos.
- **Personalização do item:** adicionais com preço, observação livre e quantidade.
- **Sacola** em gaveta lateral, salva no navegador, com barra de progresso para o frete grátis.
- **Checkout:** entrega ou retirada, taxa por bairro, pedido mínimo, cupons (`BRASA10`, `FRITAS`), Pix/cartão/dinheiro com troco e validação dos campos.
- **Pedido pelo WhatsApp:** gera a mensagem com itens, adicionais, observações, totais e endereço.
- **Status da loja em tempo real** (aberto/fechado, próximo horário), inclusive expediente que passa da meia-noite.
- Responsivo (390 px a desktop), acessível (foco visível, diálogos com Esc, `aria-live`) e respeita `prefers-reduced-motion`.

## Como rodar

```bash
npm install
npm run dev     # ambiente local
npm test        # testes das regras de negócio (node:test)
npm run build   # build de produção em dist/
```

## Estrutura

```
src/
  lib/pedido.js      regras: preços em centavos, carrinho (reducer), cupons, totais, validação, mensagem, horário
  lib/filtro.js      busca sem acento e filtro por categoria
  lib/carrinho.jsx   contexto do carrinho com persistência em localStorage
  data/cardapio.js   produtos, adicionais, bairros e horários
  components/        Navbar, Sacola, ModalProduto, CardProduto, StatusLoja, Rodapé
  pages/             Início, Cardápio, Pedido, A casa, 404
tests/pedido.test.js 12 testes
```

Preços são guardados em **centavos** (inteiros) para evitar erros de arredondamento. O deploy no GitHub Pages roda pelo GitHub Actions só depois que os testes passam.

## Outros projetos do mesmo modelo

- [Aurum Imports](https://adryannsilvaa.github.io/aurum-imports/) · concessionária de carros de luxo
- [Serra Aurora](https://adryannsilvaa.github.io/serra-aurora-hotel/) · hotel boutique

Fotos: [Unsplash](https://unsplash.com). Nome, endereço e telefone são fictícios.

Feito por [Adryan Silva](https://github.com/AdryannSilvaa) · Licença MIT
