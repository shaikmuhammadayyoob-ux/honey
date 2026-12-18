const products = [
  {
    id: 'wildflower-reserve',
    name: 'Meadow Wildflower Reserve',
    origin: 'Clover & Chamomile',
    category: 'raw',
    price: 22.0,
    weight: '340g',
    badge: 'Bestseller',
    notes: 'Silky, bright floral sweetness with a lingering warm caramel finish.',
    image: 'images/hero-honey.jpg',
  },
  {
    id: 'acacia-gold',
    name: 'Pure Acacia Blossom',
    origin: 'Highland Groves',
    category: 'raw',
    price: 26.0,
    weight: '340g',
    badge: 'Delicate',
    notes: 'Crystal-clear, slow-crystallizing honey with subtle vanilla notes.',
    image: 'images/honey-collection.jpg',
  },
  {
    id: 'forest-buckwheat',
    name: 'Dark Forest Buckwheat',
    origin: 'Deep Woodland',
    category: 'raw',
    price: 25.0,
    weight: '340g',
    badge: 'Antioxidant Rich',
    notes: 'Bold, malty molasses depth—ideal for cheese boards and tea.',
    image: 'images/honey-collection.jpg',
  },
  {
    id: 'cinnamon-infused',
    name: 'Ceylon Cinnamon Whipped',
    origin: 'Infused Small Batch',
    category: 'infused',
    price: 24.0,
    weight: '280g',
    badge: 'Creamed',
    notes: 'Velvety spun raw honey folded with organic Ceylon cinnamon.',
    image: 'images/hero-honey.jpg',
  },
  {
    id: 'chili-hot-honey',
    name: 'Calabrian Chili Hot Honey',
    origin: 'Infused Small Batch',
    category: 'infused',
    price: 21.0,
    weight: '280g',
    badge: 'Spicy-Sweet',
    notes: 'Slow-steeped sun-ripened chilies balanced by raw wildflower nectar.',
    image: 'images/honey-collection.jpg',
  },
  {
    id: 'trio-gift-set',
    name: 'The Apiary Tasting Trio',
    origin: '3 × 220g Gift Box',
    category: 'gifts',
    price: 58.0,
    weight: '660g',
    badge: 'Gift Ready',
    notes: 'Acacia, Wildflower, and Forest Buckwheat with an olive wood dipper.',
    image: 'images/honey-collection.jpg',
  },
];

let cart = [];
let activeFilter = 'all';

const productGrid = document.getElementById('productGrid');
const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');
const cartItemsEl = document.getElementById('cartItems');
const cartBadge = document.getElementById('cartBadge');
const cartSubtotal = document.getElementById('cartSubtotal');
const shippingText = document.getElementById('shippingText');
const shippingFill = document.getElementById('shippingFill');
const toastEl = document.getElementById('toast');

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

function renderProducts() {
  const filtered =
    activeFilter === 'all'
      ? products
      : products.filter((p) => p.category === activeFilter);

  productGrid.innerHTML = filtered
    .map(
      (p) => `
      <article class="product-card">
        <div class="product-img-wrap">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          <span class="product-badge">${p.badge}</span>
        </div>
        <div class="product-body">
          <div class="product-origin">${p.origin}</div>
          <h3 class="product-title">${p.name}</h3>
          <p class="product-notes">${p.notes}</p>
          <div class="product-footer">
            <div>
              <span class="product-price">$${p.price.toFixed(2)}</span>
              <span class="product-weight">/ ${p.weight}</span>
            </div>
            <button class="add-btn" data-id="${p.id}">Add to Basket</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

function renderCart() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartBadge.textContent = totalCount;
  cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;

  const freeShippingThreshold = 50;
  const remaining = Math.max(0, freeShippingThreshold - subtotal);
  const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  shippingFill.style.width = `${progress}%`;
  shippingText.textContent =
    remaining === 0
      ? 'You unlocked free shipping!'
      : `Add $${remaining.toFixed(2)} more for free shipping`;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="cart-empty">Your honey basket is empty. Explore our seasonal harvest to add a jar.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <span>$${item.price.toFixed(2)} • ${item.weight}</span>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="Decrease quantity">−</button>
          <span>${item.qty}</span>
          <button class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
        </div>
      </div>
    `
    )
    .join('');
}

function addToCart(id) {
  const product = products.find((p) => p.id === id);
  if (!product) return;
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
  showToast(`Added ${product.name} to basket`);
}

function openCart() {
  cartDrawer.classList.add('open');
  cartBackdrop.classList.add('open');
}

function closeCart() {
  cartDrawer.classList.remove('open');
  cartBackdrop.classList.remove('open');
}

// Event Listeners
document.querySelectorAll('.filter-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    renderProducts();
  });
});

productGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('.add-btn');
  if (btn) addToCart(btn.dataset.id);
});

cartItemsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.qty-btn');
  if (!btn) return;
  const { id, action } = btn.dataset;
  const item = cart.find((i) => i.id === id);
  if (!item) return;

  if (action === 'inc') item.qty += 1;
  if (action === 'dec') {
    item.qty -= 1;
    if (item.qty <= 0) cart = cart.filter((i) => i.id !== id);
  }
  renderCart();
});

document.getElementById('openCartBtn').addEventListener('click', openCart);
document.getElementById('closeCartBtn').addEventListener('click', closeCart);
cartBackdrop.addEventListener('click', closeCart);

document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (cart.length === 0) {
    showToast('Your basket is empty');
    return;
  }
  cart = [];
  renderCart();
  closeCart();
  showToast('Thank you! Your sample order has been placed.');
});

document.getElementById('mobileMenuBtn').addEventListener('click', () => {
  document.getElementById('mobileNav').classList.toggle('open');
});

document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const status = document.getElementById('formStatus');
  status.textContent = 'Thank you! We received your inquiry and will reply within 24 hours.';
  e.target.reset();
});

// Theme Toggle (Dark / Light Mode)
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('golden-comb-theme') || 'dark';
if (savedTheme === 'light') {
  document.documentElement.setAttribute('data-theme', 'light');
}

themeToggle.addEventListener('click', () => {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  const nextTheme = isLight ? 'dark' : 'light';
  if (nextTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  localStorage.setItem('golden-comb-theme', nextTheme);
});

// Top Scroll Progress Bar
const scrollProgress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;
});

// 3D Tilt Effect for Hero, Product Cards & Process Cards
function attach3DTilt(elements, maxTilt = 8) {
  elements.forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateX = (-y * maxTilt).toFixed(2);
      const rotateY = (x * maxTilt).toFixed(2);
      el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}

// 3D Scroll Reveal Observer
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.section, .process-card, .story-media').forEach((el) => {
  el.classList.add('reveal-3d');
  revealObserver.observe(el);
});

attach3DTilt(document.querySelectorAll('.hero-image-frame, .process-card'), 7);

// Re-attach 3D tilt whenever products render
const origRenderProducts = renderProducts;
renderProducts = function () {
  origRenderProducts();
  attach3DTilt(document.querySelectorAll('.product-card'), 9);
};

// Initial Render
renderProducts();
renderCart();
