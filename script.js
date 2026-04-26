const PRODUCTS = [
  { id: 1, name: "Roma Tomatoes", emoji: "🍅", category: "vegetables", price: 45, unit: "kg", farmer: "Ravi Kumar", location: "Pune", badge: "Organic", harvested: "Today" },
  { id: 2, name: "Alphonso Mango", emoji: "🥭", category: "fruits", price: 220, unit: "dozen", farmer: "Priya Patil", location: "Ratnagiri", badge: "Premium", harvested: "Today" },
  { id: 3, name: "Baby Spinach", emoji: "🥬", category: "vegetables", price: 30, unit: "bunch", farmer: "Suresh Nair", location: "Coorg", badge: "Organic", harvested: "Today" },
  { id: 4, name: "Fresh Corn", emoji: "🌽", category: "vegetables", price: 20, unit: "piece", farmer: "Kaveri Devi", location: "Nashik", badge: "Local", harvested: "Today" },
  { id: 5, name: "Strawberries", emoji: "🍓", category: "fruits", price: 180, unit: "box", farmer: "Manoj Singh", location: "Mahabaleshwar", badge: "Fresh", harvested: "Today" },
  { id: 6, name: "Brown Rice", emoji: "🌾", category: "grains", price: 80, unit: "kg", farmer: "Annapoorna", location: "Thanjavur", badge: "Heirloom", harvested: "Last Week" },
  { id: 7, name: "A2 Milk", emoji: "🥛", category: "dairy", price: 70, unit: "litre", farmer: "Giriraj Farms", location: "Anand, Gujarat", badge: "Desi Cow", harvested: "Morning" },
  { id: 8, name: "Bell Peppers", emoji: "🫑", category: "vegetables", price: 60, unit: "kg", farmer: "Vijay Reddy", location: "Kodaikanal", badge: "Organic", harvested: "Today" },
  { id: 9, name: "Turmeric Root", emoji: "🫚", category: "grains", price: 120, unit: "kg", farmer: "Lakshmi Bai", location: "Erode", badge: "Natural", harvested: "This Week" },
  { id: 10, name: "Papaya", emoji: "🍈", category: "fruits", price: 35, unit: "piece", farmer: "Mohan Das", location: "Coimbatore", badge: "Fresh", harvested: "Today" },
  { id: 11, name: "Ghee", emoji: "🧈", category: "dairy", price: 650, unit: "500ml", farmer: "Giriraj Farms", location: "Anand, Gujarat", badge: "A2 Desi", harvested: "Weekly Batch" },
  { id: 12, name: "Chickpeas", emoji: "🫘", category: "grains", price: 90, unit: "kg", farmer: "Sunita Verma", location: "Rajkot", badge: "Desi", harvested: "Seasonal" },
];

const FARMERS = [
  { name: "Ravi Kumar", location: "📍 Pune, Maharashtra", avatar: "👨‍🌾", crops: ["Tomatoes", "Onions", "Chilies"], rating: "4.9", reviews: 234, years: 12 },
  { name: "Priya Patil", location: "📍 Ratnagiri, Maharashtra", avatar: "👩‍🌾", crops: ["Alphonso Mango", "Jackfruit", "Kokum"], rating: "5.0", reviews: 189, years: 8 },
  { name: "Suresh Nair", location: "📍 Coorg, Karnataka", avatar: "🧑‍🌾", crops: ["Greens", "Coffee", "Pepper"], rating: "4.8", reviews: 312, years: 20 },
  { name: "Giriraj Farms", location: "📍 Anand, Gujarat", avatar: "🐄", crops: ["A2 Milk", "Ghee", "Curd"], rating: "4.9", reviews: 456, years: 15 },
];

const TESTIMONIALS = [
  {
    type: "Consumer",
    text: "I can actually taste the difference. The tomatoes from Ravi's farm have more flavour than anything I've found in supermarkets. My family is hooked.",
    name: "Ananya Sharma",
    detail: "Bangalore • Member since 2023",
    avatar: "👩"
  },
  {
    type: "Farmer",
    text: "Before Farmer2Consumer I was selling to middlemen for ₹12 per kilo. Now I get ₹35 directly. My children can go to better schools because of this platform.",
    name: "Ravi Kumar",
    detail: "Tomato Farmer, Pune",
    avatar: "👨‍🌾"
  },
  {
    type: "Consumer",
    text: "The A2 milk subscription changed our mornings completely. Fresh every day, and knowing it comes from Giriraj's cows just feels good.",
    name: "Rajesh Mehta",
    detail: "Mumbai • Member since 2022",
    avatar: "👴"
  },
  {
    type: "Farmer",
    text: "I was skeptical at first — a city app for a farmer like me? But the team helped me set up everything. Now I ship mangoes to Delhi and Hyderabad every week!",
    name: "Priya Patil",
    detail: "Mango Farmer, Ratnagiri",
    avatar: "👩‍🌾"
  },
];

// ---- STATE ----
let cart = JSON.parse(localStorage.getItem('f2c_cart') || '[]');
let currentFilter = 'all';
let currentSlide = 0;
let slideInterval;

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderFarmers();
  renderTestimonials();
  updateCartUI();
  initNav();
  initHamburger();
  initCart();
  initFilters();
  initScrollAnimations();
  initSlider();
});

// ---- HELPERS ----
function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

function saveCart() {
  localStorage.setItem('f2c_cart', JSON.stringify(cart));
}

// ---- PRODUCTS ----
function renderProducts(filter = 'all') {
  const grid = document.getElementById('productsGrid');
  const filtered = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);

  grid.innerHTML = filtered.map(p => `
    <div class="product-card" data-category="${p.category}">
      <div class="product-card__img">
        <span>${p.emoji}</span>
        <div class="product-card__badge">${p.badge}</div>
      </div>
      <div class="product-card__body">
        <div class="product-card__farmer">${p.farmer} · ${p.location}</div>
        <div class="product-card__name">${p.name}</div>
        <div class="product-card__info">🌱 Harvested: ${p.harvested}</div>
        <div class="product-card__footer">
          <div class="product-card__price">₹${p.price} <span>/ ${p.unit}</span></div>
          <button class="add-to-cart" data-id="${p.id}" onclick="addToCart(${p.id})">+ Add</button>
        </div>
      </div>
    </div>
  `).join('');

  // Animate cards in
  grid.querySelectorAll('.product-card').forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, i * 60);
  });
}

function initFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderProducts(currentFilter);
    });
  });
}

// ---- CART ----
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  updateCartUI();
  showToast(`🛒 ${product.name} added to cart!`);

  // Button feedback
  const btn = document.querySelector(`.add-to-cart[data-id="${productId}"]`);
  if (btn) {
    btn.textContent = '✓ Added';
    btn.style.background = 'var(--earth)';
    setTimeout(() => {
      btn.textContent = '+ Add';
      btn.style.background = '';
    }, 1200);
  }
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  const count = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
  document.getElementById('cartCount').textContent = count;

  const cartItems = document.getElementById('cartItems');
  const cartEmpty = document.getElementById('cartEmpty');
  const cartFooter = document.getElementById('cartFooter');
  const cartTotal = document.getElementById('cartTotal');

  if (cart.length === 0) {
    cartEmpty.style.display = 'block';
    cartFooter.style.display = 'none';
    cartItems.innerHTML = '';
    cartItems.appendChild(cartEmpty);
    return;
  }

  cartEmpty.style.display = 'none';
  cartFooter.style.display = 'block';

  const total = cart.reduce((sum, item) => sum + (item.price * (item.qty || 1)), 0);
  cartTotal.textContent = `₹${total.toLocaleString('en-IN')}`;

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item__icon">${item.emoji}</div>
      <div class="cart-item__info">
        <div class="cart-item__name">${item.name} × ${item.qty || 1}</div>
        <div class="cart-item__price">₹${(item.price * (item.qty || 1)).toLocaleString('en-IN')}</div>
      </div>
      <button class="cart-item__remove" onclick="removeFromCart(${item.id})">✕</button>
    </div>
  `).join('');
}

function initCart() {
  const cartBtn = document.getElementById('cartBtn');
  const cartClose = document.getElementById('cartClose');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartSidebar = document.getElementById('cartSidebar');

  const openCart = () => {
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  const closeCart = () => {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  cartBtn.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);
}

// ---- FARMERS ----
function renderFarmers() {
  document.getElementById('farmersGrid').innerHTML = FARMERS.map(f => `
    <div class="farmer-card">
      <div class="farmer-card__avatar">${f.avatar}</div>
      <div class="farmer-card__name">${f.name}</div>
      <div class="farmer-card__location">${f.location} · ${f.years} years farming</div>
      <div class="farmer-card__crops">
        ${f.crops.map(c => `<span class="crop-tag">${c}</span>`).join('')}
      </div>
      <div class="farmer-card__rating">
        <strong>⭐ ${f.rating}</strong>
        <span>(${f.reviews} reviews)</span>
      </div>
    </div>
  `).join('');
}

// ---- TESTIMONIALS ----
function renderTestimonials() {
  const track = document.getElementById('testimonialsTrack');
  const dotsContainer = document.getElementById('sliderDots');

  track.innerHTML = TESTIMONIALS.map(t => `
    <div class="testimonial-card">
      <div class="testimonial-inner">
        <div class="testimonial-type">${t.type}</div>
        <p class="testimonial-text">${t.text}</p>
        <div class="testimonial-author">
          <div class="testimonial-avatar">${t.avatar}</div>
          <div class="testimonial-name">
            <strong>${t.name}</strong>
            <span>${t.detail}</span>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  dotsContainer.innerHTML = TESTIMONIALS.map((_, i) => `
    <div class="slider-dot ${i === 0 ? 'active' : ''}" data-index="${i}"></div>
  `).join('');

  dotsContainer.querySelectorAll('.slider-dot').forEach(dot => {
    dot.addEventListener('click', () => goToSlide(parseInt(dot.dataset.index)));
  });
}

function initSlider() {
  document.getElementById('prevBtn').addEventListener('click', () => {
    goToSlide((currentSlide - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  });
  document.getElementById('nextBtn').addEventListener('click', () => {
    goToSlide((currentSlide + 1) % TESTIMONIALS.length);
  });

  slideInterval = setInterval(() => {
    goToSlide((currentSlide + 1) % TESTIMONIALS.length);
  }, 5000);
}

function goToSlide(index) {
  currentSlide = index;
  document.getElementById('testimonialsTrack').style.transform = `translateX(-${index * 100}%)`;
  document.querySelectorAll('.slider-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
  clearInterval(slideInterval);
  slideInterval = setInterval(() => goToSlide((currentSlide + 1) % TESTIMONIALS.length), 5000);
}

// ---- NAV ----
function initNav() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  // Smooth scroll for all nav links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// ---- HAMBURGER ----
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
    });
  });
}

// ---- SCROLL ANIMATIONS ----
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('in-view');
        }, i * 150);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
  document.querySelectorAll('.step').forEach(el => observer.observe(el));
  document.querySelectorAll('.farmer-card').forEach(el => observer.observe(el));
}

// ---- EXPOSE GLOBALS ----
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.scrollToSection = scrollToSection;
