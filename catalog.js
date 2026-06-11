EvevUI.ageGate();
EvevUI.navbar();
EvevUI.syncCartBadges();

const grid = document.getElementById('catalogGrid');
const filtersWrap = document.getElementById('filters');
const searchInput = document.getElementById('searchInput');
const emptyMsg = document.getElementById('emptyMsg');
const toast = document.getElementById('toast');

let activeCat = 'Semua';
let query = '';

// Build filter buttons
CATEGORIES.forEach((cat) => {
  const btn = document.createElement('button');
  btn.className = 'filter-btn' + (cat === activeCat ? ' active' : '');
  btn.textContent = cat;
  btn.addEventListener('click', () => {
    activeCat = cat;
    [...filtersWrap.children].forEach((b) => b.classList.toggle('active', b === btn));
    render();
  });
  filtersWrap.appendChild(btn);
});

searchInput.addEventListener('input', (e) => {
  query = e.target.value.trim().toLowerCase();
  render();
});

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove('show'), 2200);
}

function render() {
  const list = PRODUCTS.filter((p) => {
    const matchCat = activeCat === 'Semua' || p.category === activeCat;
    const matchQ = !query || p.name.toLowerCase().includes(query) || p.brand.toLowerCase().includes(query);
    return matchCat && matchQ;
  });

  emptyMsg.hidden = list.length > 0;
  grid.innerHTML = list
    .map(
      (p) => `
    <article class="card product-card">
      <div class="img-wrap">
        <img loading="lazy" src="${p.img}" alt="${p.name} - ${p.brand}" />
        <span class="badge">Original</span>
      </div>
      <div class="product-body">
        <span class="brand">${p.brand} · ${p.category}</span>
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

render();
