/**
 * cart.js
 * ------------------------------------------------------------
 * Owns all cart-related behavior:
 *  - add / remove line items;
 *  - total calculation;
 *  - open / close the cart drawer;
 *  - persisting the cart in the browser (localStorage) so it
 *    survives navigation between pages.
 *
 * State shape (one entry per line item):
 *   { id, name, price, qty }
 *
 * Products are added directly from their "+ Pedir" button (see
 * js/cardapio.js) — there is no product detail modal in this
 * design, matching the reference screens.
 *
 * TODO BACKEND PYTHON
 * Today the cart lives entirely in the browser (localStorage).
 * Once the Python backend exists, "Finalizar pedido" should
 * call createOrder() below, which will POST the cart to:
 *
 *   POST /api/orders
 * ------------------------------------------------------------
 */
window.SBT = window.SBT || {};

SBT.cart = (function () {

  const STORAGE_KEY = 'sbt_cart';
  let items = loadFromStorage();

  function loadFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      console.warn('SBT.cart: could not read cart from storage', err);
      return [];
    }
  }

  function saveToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
      console.warn('SBT.cart: could not persist cart', err);
    }
  }

  function addItem(product, qty = 1) {
    const existing = items.find((i) => i.id === product.id);
    if (existing) {
      existing.qty += qty;
    } else {
      items.push({ id: product.id, name: product.name, price: product.price, qty });
    }
    saveToStorage();
    render();
  }

  function removeItem(productId) {
    items = items.filter((i) => i.id !== productId);
    saveToStorage();
    render();
  }

  function getTotal() {
    return items.reduce((sum, i) => sum + i.price * i.qty, 0);
  }

  function getItemCount() {
    return items.reduce((sum, i) => sum + i.qty, 0);
  }

  function formatPrice(value) {
    return `R$ ${value.toFixed(2).replace('.', ',')}`;
  }

  function render() {
    const badge = document.querySelector('.cart-badge');
    const list = document.getElementById('cartItems');
    const emptyState = document.getElementById('cartEmpty');
    const totalEl = document.getElementById('cartTotal');

    if (badge) badge.textContent = String(getItemCount());
    if (totalEl) totalEl.textContent = formatPrice(getTotal());

    if (!list) return;
    list.innerHTML = '';

    if (!items.length) {
      if (emptyState) emptyState.style.display = 'block';
      return;
    }
    if (emptyState) emptyState.style.display = 'none';

    items.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'cart-row';
      row.innerHTML = `
        <div class="cart-thumb" aria-hidden="true">🍔</div>
        <div class="cart-row-info">
          <div class="cart-row-name">${item.name}</div>
          <span class="cart-row-meta">${item.qty}x · ${formatPrice(item.price)}</span>
        </div>
        <button type="button" class="cart-row-remove" aria-label="Remover ${item.name} do carrinho">remover</button>
      `;
      row.querySelector('.cart-row-remove').addEventListener('click', () => removeItem(item.id));
      list.appendChild(row);
    });
  }

  function openDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const backdrop = document.getElementById('cartBackdrop');
    const openBtn = document.getElementById('cartOpen');
    if (!drawer) return;
    drawer.classList.add('show');
    if (backdrop) backdrop.classList.add('show');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const backdrop = document.getElementById('cartBackdrop');
    const openBtn = document.getElementById('cartOpen');
    if (!drawer) return;
    drawer.classList.remove('show');
    if (backdrop) backdrop.classList.remove('show');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
  }

  /**
   * TODO BACKEND PYTHON
   * Placeholder for the future order submission flow.
   *
   *   POST /api/orders
   *   body: { items, total }
   */
  async function createOrder() {
    const orderData = { items, total: getTotal() };
    console.info('[SBT] Pedido pronto para envio futuro ao backend Python:', orderData);
    // Futuramente:
    // const response = await fetch('/api/orders', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(orderData)
    // });
    // return response.json();
  }

  function initEvents() {
    const openBtn = document.getElementById('cartOpen');
    const closeBtn = document.getElementById('cartClose');
    const backdrop = document.getElementById('cartBackdrop');
    const checkoutBtn = document.getElementById('cartCheckout');

    if (openBtn) openBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);
    if (checkoutBtn) checkoutBtn.addEventListener('click', createOrder);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDrawer();
    });
  }

  function init() {
    initEvents();
    render();
  }

  return {
    init,
    addItem,
    removeItem,
    getTotal,
    getItemCount,
    createOrder,
    openDrawer,
    closeDrawer
  };
})();
