/**
 * pedidos.js
 * ------------------------------------------------------------
 * Renders the "Meus Pedidos" (order history) page.
 *
 * TODO BACKEND PYTHON
 * `mockOrders` is local/mocked data standing in for a real order
 * history. Once the Python backend exists, replace loadOrders()
 * below with:
 *
 *   GET /api/orders
 *
 * (likely scoped to the authenticated user).
 * ------------------------------------------------------------
 */
window.SBT = window.SBT || {};

SBT.pedidos = (function () {

  const mockOrders = [
    { id: '#1337', summary: 'GitHub Burger + Refresh Cola', date: '18/08/2026 · 20:14', total: 41.80, status: 'entregue' },
    { id: '#1298', summary: '2x Python Burger + Batata Compilada', date: '12/08/2026 · 19:47', total: 74.70, status: 'entregue' },
    { id: '#1301', summary: 'C++ Burger + Sorvete Recursivo', date: '19/08/2026 · 21:02', total: 47.80, status: 'preparo' }
  ];

  function formatPrice(value) {
    return `R$ ${value.toFixed(2).replace('.', ',')}`;
  }

  async function loadOrders() {
    // Futuramente:
    // const response = await fetch('/api/orders');
    // return response.json();
    return Promise.resolve(mockOrders);
  }

  function renderOrders(orders) {
    const list = document.getElementById('ordersList');
    const empty = document.getElementById('ordersEmpty');
    if (!list) return;

    if (!orders.length) {
      list.style.display = 'none';
      if (empty) empty.style.display = 'block';
      return;
    }
    if (empty) empty.style.display = 'none';
    list.style.display = 'flex';

    list.innerHTML = orders.map((o) => `
      <div class="order-card">
        <div>
          <div class="order-id">${o.id}</div>
          <div class="order-summary">${o.summary}</div>
          <div class="order-meta">${o.date}</div>
        </div>
        <div style="display:flex; align-items:center; gap:18px;">
          <span class="order-status ${o.status}">${o.status === 'entregue' ? 'Entregue' : 'Em preparo'}</span>
          <span class="order-price">${formatPrice(o.total)}</span>
        </div>
      </div>
    `).join('');
  }

  async function init() {
    const list = document.getElementById('ordersList');
    if (!list) return; // Not on this page.
    const orders = await loadOrders();
    renderOrders(orders);
  }

  return { init };
})();
