// ---------- Mobile nav toggle ----------
const navToggle = document.getElementById("nav-toggle");
const mainNav = document.getElementById("main-nav");
if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
}

// ---------- Helpers ----------
function money(n) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(n);
}

function productCard(p) {
  return `
    <a class="card" href="product.html?id=${encodeURIComponent(p.id)}">
      <div class="card-frame"><img src="${p.image}" alt="${p.title} poster"></div>
      <div class="card-title">${p.title}</div>
      <div class="card-sub">${p.subtitle}</div>
      <div class="card-price">${money(p.price)}</div>
    </a>`;
}

// ---------- Home: featured grid ----------
const featuredGrid = document.getElementById("featured-grid");
if (featuredGrid && typeof PRODUCTS !== "undefined") {
  featuredGrid.innerHTML = PRODUCTS.slice(0, 4).map(productCard).join("");
}

// ---------- Shop page: filters + grid ----------
const shopGrid = document.getElementById("shop-grid");
if (shopGrid && typeof PRODUCTS !== "undefined") {
  const filtersEl = document.getElementById("filters");
  const emptyState = document.getElementById("empty-state");
  const categories = ["All", ...new Set(PRODUCTS.map(p => p.category))];

  filtersEl.innerHTML = categories.map(c =>
    `<button class="filter-chip" data-category="${c}">${c}</button>`
  ).join("");

  const params = new URLSearchParams(window.location.search);
  const initialCategory = params.get("category") || "All";

  function renderGrid(category) {
    const list = category === "All" ? PRODUCTS : PRODUCTS.filter(p => p.category === category);
    shopGrid.innerHTML = list.map(productCard).join("");
    emptyState.style.display = list.length ? "none" : "block";
    document.querySelectorAll(".filter-chip").forEach(chip => {
      chip.classList.toggle("active", chip.dataset.category === category);
    });
  }

  filtersEl.addEventListener("click", (e) => {
    const chip = e.target.closest(".filter-chip");
    if (!chip) return;
    renderGrid(chip.dataset.category);
  });

  renderGrid(initialCategory);
}

// ---------- Product detail page ----------
const productDetail = document.getElementById("product-detail");
if (productDetail && typeof PRODUCTS !== "undefined") {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];

  document.title = `${product.title} — Aesthetify`;
  document.getElementById("breadcrumb-title").textContent = product.title;

  productDetail.innerHTML = `
    <div class="card-frame">
      <img src="${product.image}" alt="${product.title} poster">
    </div>
    <div class="product-info">
      <span class="eyebrow">${product.subtitle}</span>
      <h1>${product.title}</h1>
      <div class="product-price">${money(product.price)}</div>
      <p>${product.description}</p>
      <div class="detail-notes" style="margin-top:0;">
        <div>Size: ${product.size} — currently our only available size.</div>
        <div>Series: ${product.category}</div>
      </div>
      <a class="btn btn-primary" href="${ORDER_FORM_URL}" target="_blank" rel="noopener">Add to Cart</a>
      <div class="form-note visible" style="margin-top:16px;">
        Ordering happens on our order form — pick your poster there, and we'll follow up with payment details for bank transfer. No card required.
      </div>
      <div class="detail-notes">
        <div>Printed on premium matte poster stock, ready to frame.</div>
        <div>Made to order — Saigon-based, citywide shipping.</div>
        <div>Want something fully custom? <a href="contact.html" style="text-decoration:underline;">Message us</a> or DM <a href="https://instagram.com/aesthetifyposters.vn" target="_blank" rel="noopener" style="text-decoration:underline;">@aesthetifyposters.vn</a>.</div>
      </div>
    </div>
  `;

  const relatedGrid = document.getElementById("related-grid");
  if (relatedGrid) {
    const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
    const fallback = related.length ? related : PRODUCTS.filter(p => p.id !== product.id).slice(0, 4);
    relatedGrid.innerHTML = fallback.map(productCard).join("");
  }
}

// ---------- Contact form (front-end only) ----------
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  const params = new URLSearchParams(window.location.search);
  const subjectParam = params.get("subject");
  const subjectSelect = document.getElementById("subject");
  if (subjectParam && subjectSelect) {
    let opt = Array.from(subjectSelect.options).find(o => o.value === subjectParam);
    if (!opt) {
      opt = new Option(subjectParam, subjectParam);
      subjectSelect.add(opt);
    }
    subjectSelect.value = subjectParam;
  }

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("contact-note").classList.add("visible");
    contactForm.reset();
  });
}

// ---------- Newsletter form (front-end only) ----------
const newsletterForm = document.getElementById("newsletter-form");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("newsletter-note").classList.add("visible");
    newsletterForm.reset();
  });
}
