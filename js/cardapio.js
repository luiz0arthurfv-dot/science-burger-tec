/**
 * cardapio.js
 * ------------------------------------------------------------
 * Owns everything related to the menu: product data, category
 * tabs (with live item counts) and rendering the product grid.
 *
 * TODO BACKEND PYTHON
 * `products` is currently local/mocked data. Once the Python
 * backend exists, replace it with:
 *
 *   GET /api/products
 *
 * loadProducts() below already isolates that concern so the
 * swap will only touch one function.
 * ------------------------------------------------------------
 */
window.SBT = window.SBT || {};

SBT.cardapio = (function () {

  /**
   * Local/mocked product catalog.
   * category: 'burgers' | 'acompanhamentos' | 'bebidas' | 'sobremesas'
   * badge: optional label shown on the product photo ('MAIS PEDIDO','NOVO','PICANTE','LEVE')
   */
  const products = [
    {
      id: 1,
      name: 'GitHub Burger',
      category: 'burgers',
      description: "Hambúrguer com duas carnes 'commitadas', queijo fundido na branch principal e molho especial open-source. O clássico que controla a versão da sua fome.",
      price: 32.90,
      kcal: 720,
      tags: ['2x Carne 180g', 'Queijo Cheddar', 'Molho Open-Source', '+2 mais'],
      badge: { text: 'Mais Pedido', style: 'orange' },
      emoji: '🍔'
    },
    {
      id: 2,
      name: 'JavaScript Burger',
      category: 'burgers',
      description: 'Um lanche dinâmico, servido de forma assíncrona, acompanhado de cebola caramelizada e bacon crocante. Await o sabor chegar!',
      price: 29.90,
      kcal: 680,
      tags: ['Carne 160g', 'Bacon Crocante', 'Cebola Caramelizada', '+2 mais'],
      badge: { text: 'Novo', style: 'orange' },
      emoji: '🍔'
    },
    {
      id: 3,
      name: 'HTML Burger',
      category: 'burgers',
      description: 'A base de tudo. Pão artesanal brioche, carne grelhada, alface crocante, tomate e queijo. Estruturado para o seu apetite desde a <div> inicial.',
      price: 24.90,
      kcal: 590,
      tags: ['Carne 140g', 'Queijo Prato', 'Alface', '+2 mais'],
      emoji: '🍔'
    },
    {
      id: 4,
      name: 'CSS Burger',
      category: 'burgers',
      description: 'Bonito por fora, estilizado por dentro. Brioche dourado, molho rosé especial, rúcula selvagem e muito queijo derretido. display: flex de sabor.',
      price: 27.90,
      kcal: 640,
      tags: ['Carne 150g', 'Queijo Brie', 'Molho Rosé', '+2 mais'],
      emoji: '🍔'
    },
    {
      id: 5,
      name: 'C++ Burger',
      category: 'burgers',
      description: 'Compilado na brasa, alto desempenho e sem garbage collection. Para quem quer performance máxima. Cuidado com os ponteiros de pimenta.',
      price: 34.90,
      kcal: 780,
      tags: ['Carne 200g Dry-Aged', 'Queijo Gouda', 'Pimenta Jalapeño', '+2 mais'],
      badge: { text: 'Picante', style: 'orange' },
      emoji: '🍔'
    },
    {
      id: 6,
      name: 'Python Burger',
      category: 'burgers',
      description: 'Simples, poderoso e gostoso de ler. Frango grelhado, pesto de manjericão e ricota temperada. Indentado com capricho em cada camada.',
      price: 28.90,
      kcal: 520,
      tags: ['Frango 160g', 'Ricota Temperada', 'Pesto de Manjericão'],
      badge: { text: 'Leve', style: 'green' },
      emoji: '🍔'
    },
    {
      id: 7,
      name: 'Batata Compilada',
      category: 'acompanhamentos',
      description: 'Batata rústica assada, alecrim fresco e lascas de parmesão. Build limpo, sem erros de sabor.',
      price: 16.90,
      kcal: 410,
      tags: ['Batata Rústica', 'Alecrim', 'Parmesão'],
      emoji: '🍟'
    },
    {
      id: 8,
      name: 'Onion Rings .zip',
      category: 'acompanhamentos',
      description: 'Anéis de cebola empanados e crocantes, compactados numa porção generosa.',
      price: 18.90,
      kcal: 460,
      tags: ['Cebola Empanada', 'Molho Barbecue'],
      emoji: '🧅'
    },
    {
      id: 9,
      name: 'Nuggets Array',
      category: 'acompanhamentos',
      description: 'Uma coleção de 8 nuggets de frango crocantes, indexados a partir do zero.',
      price: 19.90,
      kcal: 520,
      tags: ['8 unidades', 'Molho à escolha'],
      emoji: '🍗'
    },
    {
      id: 10,
      name: 'Refresh Cola',
      category: 'bebidas',
      description: 'Refrigerante artesanal 350ml, gelado e cheio de bolhas de performance.',
      price: 8.90,
      kcal: 140,
      tags: ['Artesanal', '350ml'],
      emoji: '🥤'
    },
    {
      id: 11,
      name: 'Suco Runtime',
      category: 'bebidas',
      description: 'Suco natural de frutas da estação, processado na hora — zero conservantes.',
      price: 10.90,
      kcal: 120,
      tags: ['Natural', '400ml'],
      emoji: '🧃'
    },
    {
      id: 12,
      name: 'Café Debug',
      category: 'bebidas',
      description: 'Espresso duplo pra você continuar caçando bugs de fome depois do almoço.',
      price: 9.90,
      kcal: 25,
      tags: ['Espresso duplo'],
      emoji: '☕'
    },
    {
      id: 13,
      name: 'Brownie Segfault',
      category: 'sobremesas',
      description: 'Brownie amanteigado com núcleo de chocolate derretido — quebra qualquer dieta.',
      price: 14.90,
      kcal: 480,
      tags: ['Chocolate 70%', 'Sorvete opcional'],
      emoji: '🍫'
    },
    {
      id: 14,
      name: 'Sorvete Recursivo',
      category: 'sobremesas',
      description: 'Duas bolas de sorvete que se repetem até você pedir pra parar.',
      price: 12.90,
      kcal: 320,
      tags: ['2 bolas', 'Cobertura à escolha'],
      emoji: '🍨'
    }
  ];

  const categoryMeta = {
    burgers: { label: 'Hambúrgueres', icon: '🍔' },
    acompanhamentos: { label: 'Acompanhamentos', icon: '⚡' },
    bebidas: { label: 'Bebidas', icon: '🧪' },
    sobremesas: { label: 'Sobremesas', icon: '⭐' }
  };

  let activeCategory = 'burgers';

  /**
   * Escapes HTML special characters so dynamic text can safely
   * be inserted into innerHTML without being interpreted as HTML.
   */
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  /**
   * TODO BACKEND PYTHON
   * Placeholder for the future async product loading function.
   * Today it just resolves the local `products` array. Swapping
   * this implementation for a real fetch('/api/products') call
   * will not require changes anywhere else, since every caller
   * already treats this as async.
   */
  async function loadProducts() {
    // Futuramente:
    // const response = await fetch('/api/products');
    // return response.json();
    return Promise.resolve(products);
  }

  function formatPrice(value) {
    return `R$ ${value.toFixed(2).replace('.', ',')}`;
  }

  function countLabel() {
    return `// cardapio.json — ${products.length} itens carregados`;
  }

  /**
   * Builds the category tab buttons dynamically, including the
   * live item count per category (so counts never drift out of
   * sync with the actual product data).
   */
  function renderTabs() {
    const tabsWrap = document.getElementById('menuTabs');
    if (!tabsWrap) return;

    tabsWrap.innerHTML = Object.keys(categoryMeta).map((key) => {
      const meta = categoryMeta[key];
      const count = products.filter((p) => p.category === key).length;
      const isActive = key === activeCategory;

      return `
        <button type="button" class="menu-tab${isActive ? ' active' : ''}"
          data-category="${escapeHtml(key)}" role="tab" aria-selected="${isActive}">
          <span class="tab-ico" aria-hidden="true">${escapeHtml(meta.icon)}</span>
          ${escapeHtml(meta.label)}
          <span class="tab-count">${count}</span>
        </button>
      `;
    }).join('');

    tabsWrap.querySelectorAll('.menu-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeCategory = tab.dataset.category;
        renderTabs();
        renderGrid();
      });
    });
  }

  /**
   * Renders the product card grid for the active category.
   */
  function renderGrid() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;

    const filtered = products.filter((p) => p.category === activeCategory);
    const emptyState = document.getElementById('menuEmpty');

    if (!filtered.length) {
      grid.innerHTML = '';
      if (emptyState) emptyState.classList.add('show');
      return;
    }

    if (emptyState) emptyState.classList.remove('show');

    grid.innerHTML = filtered.map((p) => `
      <div class="product-card reveal in">
        <div class="product-media">
          <div class="photo-fallback" aria-hidden="true">${escapeHtml(p.emoji)}</div>
          ${p.badge ? `<span class="product-badge badge-${escapeHtml(p.badge.style)}">${escapeHtml(p.badge.text)}</span>` : ''}
          <span class="product-kcal">${escapeHtml(p.kcal)} kcal</span>
        </div>

        <div class="product-body">
          <div class="product-name">${escapeHtml(p.name)}</div>
          <div class="product-desc">${escapeHtml(p.description)}</div>

          <div class="product-tags">
            ${p.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
          </div>

          <div class="product-foot">
            <div class="product-price">
              <span class="cur">R$</span>${p.price.toFixed(2).replace('.', ',')}
            </div>

            <button
              type="button"
              class="add-btn"
              data-product-id="${escapeHtml(p.id)}"
            >+ Pedir</button>
          </div>
        </div>
      </div>
    `).join('');

    grid.querySelectorAll('[data-product-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const product = products.find(
          (p) => p.id === Number(btn.dataset.productId)
        );

        if (!product || !SBT.cart) return;

        SBT.cart.addItem(
          {
            id: product.id,
            name: product.name,
            price: product.price
          },
          1
        );

        btn.textContent = '✓ Adicionado';
        btn.classList.add('added');

        setTimeout(() => {
          btn.textContent = '+ Pedir';
          btn.classList.remove('added');
        }, 1200);
      });
    });
  }

  function renderMenuMeta() {
    const metaEl = document.getElementById('menuMeta');
    if (metaEl) metaEl.textContent = countLabel();
  }

  async function init() {
    await loadProducts();
    renderMenuMeta();
    renderTabs();
    renderGrid();
  }

  return {
    init,
    getProducts: () => products
  };
})();
