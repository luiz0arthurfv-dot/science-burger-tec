/**
 * main.js
 * ------------------------------------------------------------
 * Application entry point. Loaded last (after every other
 * module script) on every page via <script defer>.
 *
 * Each module under js/ exposes an `init()` function under the
 * global `SBT` namespace. This file calls init() for whichever
 * modules exist — a module whose script tag was not included on
 * a given page is safely skipped, and every module's init()
 * itself checks that its required DOM elements are present
 * before doing anything.
 * ------------------------------------------------------------
 */
window.SBT = window.SBT || {};

document.addEventListener('DOMContentLoaded', () => {
  if (SBT.navigation) SBT.navigation.init();
  if (SBT.cart) SBT.cart.init();
  if (SBT.cardapio) SBT.cardapio.init();
  if (SBT.pedidos) SBT.pedidos.init();
  if (SBT.animations) SBT.animations.init();
});
