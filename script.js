EvevUI.ageGate();
EvevUI.navbar();
EvevUI.syncCartBadges();

const toast = document.getElementById('toast');
function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove('show'), 2200);
}

// ===== Featured products (rendered from data.js) =====
const grid = document.getElementById('productsGrid');
if (grid) {
  // Ambil 8 produk pertama sebagai featured
  const featured = PRODUCTS.slice(0, 8);
  grid.innerHTML = featured
    .map(
      (p) => `
    <article class="card product-card">
      <div class="img-wrap">
        <img loading="lazy" src="${p.img}" alt="${p.name} - ${p.brand}" />
        <span class="badge">Original</span>
      </div>
      <div class="product-body">
        <span class="brand">${p.brand}</span>
        <h3>${p.name}</h3>
        <span class="price">${formatRp(p.price)}</span>
        <button class="btn btn-accent add-btn" data-id="${p.id}"><i class="fa-solid fa-cart-plus"></i> Add to Cart</button>
      </div>
    </article>`
    )
    .join('');

  grid.querySelectorAll('.add-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      Cart.add(btn.dataset.id, 1);
      const p = PRODUCTS.find((x) => x.id === btn.dataset.id);
      showToast(`${p.name} ditambahkan ke keranjang`);
    });
  });
}

// ===== Limited edition notify buttons =====
document.querySelectorAll('.notify-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.textContent = 'Terdaftar ✓';
    btn.disabled = true;
  });
});
