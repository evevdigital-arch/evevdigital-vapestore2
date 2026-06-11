// ===== Shared config & product catalog (frontend mock data) =====
// Console Watermark
console.log(
  "%c✨ Designed & Developed by evevdigital ✨",
  "color: #D4AF37; font-size: 16px; font-weight: bold; background: #0a0a0a; padding: 10px 20px; border-radius: 8px;"
);
console.log("https://github.com/evevdigital-arch");

window.WHATSAPP_NUMBER = '6281234567890';

// Categories follow the PRD catalog structure.
window.PRODUCTS = [
  { id: 'p1', name: 'Pod System Pro', brand: 'Vaporesso', category: 'Device', price: 450000, img: 'https://images.unsplash.com/photo-1563911892437-1feda0179e1b?auto=format&fit=crop&w=600&q=80' },
  { id: 'p2', name: 'Mod Device Elite', brand: 'GeekVape', category: 'Device', price: 780000, img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&q=80' },
  { id: 'p3', name: 'Starter Kit X', brand: 'Voopoo', category: 'Device', price: 350000, img: 'https://images.unsplash.com/photo-1606937295547-bc0f668595fb?auto=format&fit=crop&w=600&q=80' },
  { id: 'p4', name: 'Limited Edition Mod', brand: 'Lost Vape', category: 'Device', price: 1200000, img: 'https://images.unsplash.com/photo-1591343395082-e120087004b4?auto=format&fit=crop&w=600&q=80' },
  { id: 'p5', name: 'Sub-Ohm Tank RTA', brand: 'OXVA', category: 'Atomizer', price: 290000, img: 'https://images.unsplash.com/photo-1567721913486-6585f069b332?auto=format&fit=crop&w=600&q=80' },
  { id: 'p6', name: 'RDA Atomizer', brand: 'Vaporesso', category: 'Atomizer', price: 260000, img: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=600&q=80' },
  { id: 'p7', name: 'Pro Pod Kit', brand: 'Uwell', category: 'Device', price: 410000, img: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=600&q=80' },
  { id: 'p8', name: 'Coil Original (5pcs)', brand: 'GeekVape', category: 'Consumables', price: 95000, img: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=600&q=80' },
  { id: 'p9', name: 'E-liquid Salt Nic 30ml', brand: 'Vaporesso', category: 'Consumables', price: 120000, img: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=600&q=80' },
  { id: 'p10', name: 'E-liquid Freebase 60ml', brand: 'OXVA', category: 'Consumables', price: 150000, img: 'https://images.unsplash.com/photo-1474112704314-8162b7749a90?auto=format&fit=crop&w=600&q=80' },
  { id: 'p11', name: 'Drip Tip Premium', brand: 'Lost Vape', category: 'Accessories', price: 80000, img: 'https://images.unsplash.com/photo-1542219550-37153d387c27?auto=format&fit=crop&w=600&q=80' },
  { id: 'p12', name: 'Protective Case', brand: 'Voopoo', category: 'Accessories', price: 110000, img: 'https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?auto=format&fit=crop&w=600&q=80' },
  { id: 'p13', name: 'Battery 18650', brand: 'Uwell', category: 'Power', price: 90000, img: 'https://images.unsplash.com/photo-1619641805634-b3b9b3c0b3b3?auto=format&fit=crop&w=600&q=80' },
  { id: 'p14', name: 'Battery 21700', brand: 'GeekVape', category: 'Power', price: 140000, img: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=600&q=80' },
  { id: 'p15', name: 'Smart Charger Dual', brand: 'GeekVape', category: 'Power', price: 220000, img: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=600&q=80' },
  { id: 'p16', name: 'Lanyard Set', brand: 'Vaporesso', category: 'Accessories', price: 45000, img: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=600&q=80' },
];

window.CATEGORIES = ['Semua', 'Device', 'Atomizer', 'Consumables', 'Accessories', 'Power'];

// ===== Currency helper =====
window.formatRp = function (n) {
  return 'Rp ' + n.toLocaleString('id-ID');
};

// ===== Cart store (localStorage) =====
window.Cart = (function () {
  const KEY = 'evev_cart';
  function read() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
    catch (e) { return {}; }
  }
  function write(c) {
    localStorage.setItem(KEY, JSON.stringify(c));
    document.dispatchEvent(new CustomEvent('cart:change'));
  }
  return {
    items: read,
    count() {
      const c = read();
      return Object.values(c).reduce((s, q) => s + q, 0);
    },
    add(id, qty = 1) {
      const c = read();
      c[id] = (c[id] || 0) + qty;
      write(c);
    },
    setQty(id, qty) {
      const c = read();
      if (qty <= 0) delete c[id];
      else c[id] = qty;
      write(c);
    },
    remove(id) {
      const c = read();
      delete c[id];
      write(c);
    },
    clear() { write({}); },
    detailed() {
      const c = read();
      return Object.entries(c)
        .map(([id, qty]) => {
          const p = window.PRODUCTS.find((x) => x.id === id);
          return p ? { ...p, qty, subtotal: p.price * qty } : null;
        })
        .filter(Boolean);
    },
    total() {
      return this.detailed().reduce((s, i) => s + i.subtotal, 0);
    },
  };
})();

// ===== Reusable age gate + nav helpers (used across pages) =====
window.EvevUI = {
  ageGate() {
    const gate = document.getElementById('ageGate');
    if (!gate) return;
    const KEY = 'evev_age_verified';
    if (sessionStorage.getItem(KEY) === 'true') {
      gate.classList.add('hidden');
      gate.setAttribute('aria-hidden', 'true');
    }
    const yes = document.getElementById('ageYes');
    const no = document.getElementById('ageNo');
    if (yes) yes.addEventListener('click', () => {
      sessionStorage.setItem(KEY, 'true');
      gate.classList.add('hidden');
      gate.setAttribute('aria-hidden', 'true');
    });
    if (no) no.addEventListener('click', () => { window.location.href = 'https://www.google.com'; });
  },
  navbar() {
    const navbar = document.getElementById('navbar');
    if (navbar) window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 60));
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    if (toggle && links) {
      toggle.addEventListener('click', () => {
        const open = links.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open);
      });
      links.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', false);
      }));
    }
  },
  syncCartBadges() {
    const update = () => {
      const count = window.Cart.count();
      document.querySelectorAll('.cart-count').forEach((el) => {
        el.textContent = count;
        el.style.display = count > 0 ? 'grid' : 'none';
      });
    };
    document.addEventListener('cart:change', update);
    update();
  },
};
