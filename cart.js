EvevUI.ageGate();
EvevUI.navbar();
EvevUI.syncCartBadges();

const itemsWrap = document.getElementById('cartItems');
const layout = document.getElementById('cartLayout');
const emptyState = document.getElementById('cartEmpty');
const sumSubtotal = document.getElementById('sumSubtotal');
const sumTotal = document.getElementById('sumTotal');

function render() {
  const items = Cart.detailed();

  if (!items.length) {
    layout.style.display = 'none';
    emptyState.hidden = false;
    return;
  }
  layout.style.display = '';
  emptyState.hidden = true;

  itemsWrap.innerHTML = items
    .map(
      (i) => `
    <div class="cart-row" data-id="${i.id}">
      <img loading="lazy" src="${i.img}" alt="${i.name}" />
      <div class="cart-row-info">
        <span class="brand">${i.brand} · ${i.category}</span>
        <h3>${i.name}</h3>
        <span class="price">${formatRp(i.price)}</span>
      </div>
      <div class="qty-control">
        <button class="qty-btn" data-act="dec" aria-label="Kurangi">−</button>
        <span class="qty">${i.qty}</span>
        <button class="qty-btn" data-act="inc" aria-label="Tambah">+</button>
      </div>
      <div class="cart-row-sub">${formatRp(i.subtotal)}</div>
      <button class="remove-btn" data-act="remove" aria-label="Hapus"><i class="fa-solid fa-trash"></i></button>
    </div>`
    )
    .join('');

  sumSubtotal.textContent = formatRp(Cart.total());
  sumTotal.textContent = formatRp(Cart.total());

  itemsWrap.querySelectorAll('.cart-row').forEach((row) => {
    const id = row.dataset.id;
    row.querySelectorAll('[data-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const current = Cart.items()[id] || 0;
        if (btn.dataset.act === 'inc') Cart.setQty(id, current + 1);
        if (btn.dataset.act === 'dec') Cart.setQty(id, current - 1);
        if (btn.dataset.act === 'remove') Cart.remove(id);
      });
    });
  });
}

document.addEventListener('cart:change', render);
render();

// Clear cart
document.getElementById('clearBtn').addEventListener('click', () => {
  if (confirm('Kosongkan keranjang?')) Cart.clear();
});

// Checkout -> WhatsApp with order details
document.getElementById('checkoutBtn').addEventListener('click', () => {
  const items = Cart.detailed();
  if (!items.length) return;
  let msg = 'Halo Evevdigital, saya ingin checkout pesanan berikut:%0A%0A';
  items.forEach((i, idx) => {
    msg += `${idx + 1}. ${i.name} (${i.brand}) x${i.qty} - ${formatRp(i.subtotal)}%0A`;
  });
  msg += `%0ATotal: ${formatRp(Cart.total())}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
});
