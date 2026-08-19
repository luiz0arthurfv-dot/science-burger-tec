# ScienceBurg Tech

Hambúrgueres artesanais inspirados no universo tech. Cada mordida
é um commit de sabor na branch do seu apetite.

## Visão geral

Front-end do **ScienceBurg Tech** (v2 — redesign): site
institucional + cardápio interativo + carrinho de compras, com
nova identidade visual: fundo quase preto, laranja como cor
primária, verde-menta como acento secundário, cards de produto
com foto/badge/kcal.

Esta versão foi construída em cima da mesma arquitetura da
entrega anterior (HTML/CSS/JS puro, sem framework, mesma
organização de pastas) — apenas o design e o conteúdo foram
atualizados para o novo layout de referência.

## Arquitetura

```text
Frontend (implementado nesta etapa)
    HTML   → páginas estáticas (index.html, pages/*.html)
    CSS    → tokens de design + componentes + páginas + responsivo
    JS     → módulos vanilla, sem framework/build step

Backend futuro (apenas planejado, ver backend/README.md)
    Python
    FastAPI
```

## Estrutura de pastas

```text
science-burger-tech/
│
├── index.html                 # página inicial (hero)
│
├── pages/
│   ├── cardapio.html          # cardápio completo (tabs + grid de produtos)
│   ├── sobre.html             # sobre a marca
│   ├── localizacao.html       # endereço, contato, horário, mapa (placeholder)
│   └── pedidos.html           # "Meus Pedidos" — histórico mockado
│
├── css/
│   ├── main.css               # entry point (apenas @imports, nessa ordem)
│   ├── variables.css          # tokens de design (cores, fontes, radii)
│   ├── reset.css              # reset + estilos base
│   ├── components.css         # botões, tags, cards, terminal-box
│   ├── header.css             # header + footer (chrome compartilhado)
│   ├── hero.css                # home: hero + card de status flutuante
│   ├── cardapio.css             # tabs com contagem + grid de produtos
│   ├── sobre.css                  # página sobre
│   ├── localizacao.css              # mapa + cards de info
│   ├── pedidos.css                    # histórico de pedidos
│   ├── cart.css                        # carrinho (drawer)
│   └── responsive.css                   # breakpoints, carregado por último
│
├── js/
│   ├── main.js                # bootstrap: chama init() de cada módulo presente
│   ├── navigation.js          # menu mobile, link ativo
│   ├── cardapio.js            # dados de produtos (mock), tabs, render do grid
│   ├── cart.js                # estado do carrinho, drawer, total, persistência
│   ├── pedidos.js             # histórico de pedidos (mock)
│   └── animations.js          # reveal-on-scroll
│
├── assets/
│   ├── images/                # (placeholder) fotos de produtos
│   ├── icons/                 # (placeholder) ícones extraídos
│   └── fonts/                 # (placeholder) fontes self-hosted
│
├── backend/                     # esqueleto documentado do backend Python (não implementado)
│   ├── app/
│   │   ├── main.py
│   │   ├── routes/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── database/
│   ├── tests/
│   ├── requirements.txt
│   └── README.md
│
└── README.md                    # este arquivo
```

## O que mudou nesta versão (v2)

- **Nova identidade visual**: paleta escurecida (quase preto),
  laranja como cor primária (antes era verde neon), verde-menta
  como acento secundário.
- **Marca renomeada**: "Science Burger Tech" → **ScienceBurg
  Tech**, com novo logo (ícone de chip em quadrado laranja).
- **Novo cardápio**: produtos renomeados com trocadilhos de
  linguagens de programação (GitHub, JavaScript, HTML, CSS, C++,
  Python Burger), cada card com foto (placeholder ilustrado),
  badge (Mais Pedido / Novo / Picante / Leve) e contagem de kcal.
- **Tabs com contador dinâmico**: cada categoria mostra a
  quantidade de itens, calculada a partir do array de produtos
  (nunca fica dessincronizado).
- **Nova página "Meus Pedidos"**: histórico de pedidos mockado
  (`pages/pedidos.html` + `js/pedidos.js`), preparado para
  futuramente consumir `GET /api/orders`.
- **Página de contato virou "Localização"**: sem formulário —
  apenas mapa (placeholder) e cards de endereço/contato/horário,
  conforme o novo design de referência.
- **Removido "Monte seu Burger" e o modal de produto**: o novo
  design não inclui essas telas; adicionar ao carrinho agora
  acontece direto pelo botão "+ Pedir" de cada card.
- **Footer com bloco de formas de pagamento** estilizado como
  terminal (`$ pagamento --status=ok`).

## Como executar

Front-end HTML/CSS/JS puro — nenhum build step é necessário.

```bash
cd science-burger-tech
python3 -m http.server 8000
# depois acesse http://localhost:8000
```

## Pontos que ainda são mockados / dependem do backend

Sinalizados no código com `TODO BACKEND PYTHON`:

- `products` em `js/cardapio.js` — hoje é um array local; no
  futuro virá de `GET /api/products`.
- `mockOrders` em `js/pedidos.js` — hoje é um array local; no
  futuro virá de `GET /api/orders`.
- `createOrder()` em `js/cart.js` — hoje apenas loga no console;
  no futuro fará `POST /api/orders`.
- Mapa da página de localização: placeholder visual, sem
  integração real com Google Maps/Mapbox.

## Design System

**Cores**: `--bg-0/1/2/3`, `--line`, `--text-hi/md/lo`,
`--orange`, `--orange-dim`, `--green`, `--green-dim`, `--cyan`,
`--red` (ver `css/variables.css`).

**Tipografia**: Space Grotesk (títulos, bold/800 nos headlines),
Inter (texto corrido), JetBrains Mono (labels, preços, blocos de
terminal).

**Componentes**: botões (`.btn-primary`, `.btn-ghost`,
`.btn-outline-green`), `.tag`, `.term-box` (bloco estilo
terminal reutilizado no hero/sobre/footer), `.product-card`,
`.menu-tab`, `.order-card`, `.cart-drawer`.
