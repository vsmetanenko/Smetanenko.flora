import "./css/style.css";

const BOUQUETS_PER_PAGE = 8;

const mobileMenu = document.querySelector(".mobile-menu-wrapper");
const openMobileMenuBtn = document.querySelector(".open-mobile-menu-btn");
const closeMobileMenuBtn = document.querySelector(".close-mobile-menu-btn");
const mobileMenuLinks = document.querySelectorAll(".mobile-menu-href-js");
const headerButton = document.querySelectorAll(".header-button");
const toTop = document.querySelector(".to-top");

const bouquetModalBackdrop = document.getElementById("bouquet-modal-backdrop");
const bouquetModalClose = document.getElementById("bouquet-modal-close");
const orderModalBackdrop = document.getElementById("order-modal-backdrop");
const orderModalClose = document.getElementById("order-modal-close");
const modalBouquetContent = document.getElementById("modal-bouquet-content");
const orderForm = document.getElementById("order-form");
const bouquetsList = document.getElementById("bouquets-list");
const loadMoreBtn = document.getElementById("load-more-btn");
const bouquetsEmpty = document.getElementById("bouquets-empty");
const filterBtns = document.querySelectorAll(".filter-btn");

const state = {
  bouquetsPage: 1,
  bouquetsCategory: "all",
  allFlowers: [],
  favorites: [],
};


window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    toTop.classList.add("is-active");
  } else {
    toTop.classList.remove("is-active");
  }
});

toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

headerButton.forEach((button) => {
  button.addEventListener("click", () => {
    mobileMenu.classList.remove("is-open");
    document.body.style.overflow = "visible";
  });
});

closeMobileMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.remove("is-open");
  document.body.style.overflow = "visible";
});

mobileMenuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("is-open");
    document.body.style.overflow = "visible";
  });
});

openMobileMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.add("is-open");
  document.body.style.overflow = "hidden";
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 1440) {
    mobileMenu.classList.remove("is-open");
  }
});

function openModal(backdrop) {
  backdrop.classList.add("is-open");
  document.body.style.overflow = "hidden";
}

function closeModal(backdrop) {
  backdrop.classList.remove("is-open");
  document.body.style.overflow = "visible";
}

bouquetModalClose.addEventListener("click", () => closeModal(bouquetModalBackdrop));
bouquetModalBackdrop.addEventListener("click", (e) => {
  if (e.target === bouquetModalBackdrop) closeModal(bouquetModalBackdrop);
});

orderModalClose.addEventListener("click", () => closeModal(orderModalBackdrop));
orderModalBackdrop.addEventListener("click", (e) => {
  if (e.target === orderModalBackdrop) closeModal(orderModalBackdrop);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal(bouquetModalBackdrop);
    closeModal(orderModalBackdrop);
  }
});

function renderBouquetModal(flower) {
  modalBouquetContent.innerHTML = `
    <img src="${flower.img}" alt="${flower.title}" class="modal-bouquet-img" />
    <div class="modal-bouquet-info">
      <h3 class="modal-bouquet-title">${flower.title}</h3>
      <p class="modal-bouquet-price">$${flower.price}</p>
      <p class="modal-bouquet-desc">${flower.desc}</p>
      <div class="modal-bouquet-actions">
        <button class="button animated-button modal-buy-btn" type="button" id="modal-buy-btn">Buy now</button>
        <span class="modal-quantity">1</span>
      </div>
    </div>
  `;
  document.getElementById("modal-buy-btn").addEventListener("click", () => {
    closeModal(bouquetModalBackdrop);
    openModal(orderModalBackdrop);
  });
}


async function loadDB() {
  const response = await fetch("./db.json");
  if (!response.ok) throw new Error("Failed to load db.json");
  return response.json();
}


function renderTopSelling() {
  const favoriteFlowers = state.favorites
    .map((id) => state.allFlowers.find((f) => f.id === id))
    .filter(Boolean)
    .slice(0, 10);

  const topSellingList = document.getElementById("top-selling-list");
  topSellingList.innerHTML = "";

  favoriteFlowers.forEach((flower) => {
    topSellingList.insertAdjacentHTML("beforeend", `
      <li class="gallery-item" data-id="${flower.id}">
        <img
          src="${flower.img}"
          alt="${flower.title}"
          class="image"
          loading="lazy"
        />
        <div class="text">
          <h3 class="flower-title">${flower.title}</h3>
          <p class="flower-text">${flower.desc}</p>
          <p class="price">$${flower.price}</p>
        </div>
      </li>
    `);
  });

  const dotsContainer = document.getElementById("top-selling-dots");
  dotsContainer.innerHTML = "";
  favoriteFlowers.forEach((_, i) => {
    dotsContainer.insertAdjacentHTML(
      "beforeend",
      `<span class="dot${i === 0 ? " active" : ""}"></span>`
    );
  });

  initTopSellingSlider(favoriteFlowers);
}

function initTopSellingSlider(flowers) {
  const list = document.getElementById("top-selling-list");
  const dotsContainer = document.getElementById("top-selling-dots");
  const prevBtn = document.getElementById("top-prev-btn");
  const nextBtn = document.getElementById("top-next-btn");
  let currentIndex = 0;

  function getVisible() {
    if (window.innerWidth >= 1440) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  }

  function updateView(index) {
    currentIndex = ((index % flowers.length) + flowers.length) % flowers.length;
    const items = list.querySelectorAll(".gallery-item");
    const visible = getVisible();

    items.forEach((item, i) => {
      item.className = "gallery-item";
      const relIdx = (i - currentIndex + flowers.length) % flowers.length;
      if (relIdx === 0) {
        item.style.display = "";
      } else if (relIdx === 1 && visible >= 2) {
        item.classList.add("tablet");
        item.style.display = "";
      } else if (relIdx === 2 && visible >= 3) {
        item.classList.add("desktop");
        item.style.display = "";
      } else {
        item.style.display = "none";
      }
    });

    const dots = dotsContainer.querySelectorAll(".dot");
    dots.forEach((dot, i) => dot.classList.toggle("active", i === currentIndex));
  }

  prevBtn.addEventListener("click", () => updateView(currentIndex - 1));
  nextBtn.addEventListener("click", () => updateView(currentIndex + 1));

  list.addEventListener("click", (e) => {
    const item = e.target.closest(".gallery-item");
    if (!item) return;
    const id = Number(item.dataset.id);
    const flower = flowers.find((f) => f.id === id);
    if (!flower) return;
    renderBouquetModal(flower);
    openModal(bouquetModalBackdrop);
  });

  updateView(0);
  window.addEventListener("resize", () => updateView(currentIndex));
}


function renderBouquets(reset = false) {
  if (reset) {
    state.bouquetsPage = 1;
    bouquetsList.innerHTML = "";
  }

  let filtered = state.allFlowers;
  if (state.bouquetsCategory !== "all") {
    filtered = filtered.filter((f) => f.category === state.bouquetsCategory);
  }

  const total = filtered.length;
  const start = (state.bouquetsPage - 1) * BOUQUETS_PER_PAGE;
  const flowers = filtered.slice(start, start + BOUQUETS_PER_PAGE);

  const markup = flowers
    .map(
      (flower) => `
      <li class="list-item" data-id="${flower.id}">
        <img
          src="${flower.img}"
          alt="${flower.title}"
          class="flower image"
          loading="lazy"
        />
        <div class="text">
          <h3 class="flower-title">${flower.title}</h3>
          <p class="flower-text">${flower.desc}</p>
          <p class="price">$${flower.price}</p>
        </div>
      </li>
    `
    )
    .join("");

  bouquetsList.insertAdjacentHTML("beforeend", markup);

  const totalLoaded = state.bouquetsPage * BOUQUETS_PER_PAGE;

  if (flowers.length === 0 && state.bouquetsPage === 1) {
    bouquetsEmpty.style.display = "block";
    loadMoreBtn.style.display = "none";
  } else {
    bouquetsEmpty.style.display = "none";
    loadMoreBtn.style.display = totalLoaded >= total ? "none" : "";
  }
}

loadMoreBtn.addEventListener("click", () => {
  state.bouquetsPage += 1;
  renderBouquets(false);
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.bouquetsCategory = btn.dataset.category;
    renderBouquets(true);
  });
});

bouquetsList.addEventListener("click", (e) => {
  const item = e.target.closest(".list-item");
  if (!item) return;
  const id = Number(item.dataset.id);
  const flower = state.allFlowers.find((f) => f.id === id);
  if (!flower) return;
  renderBouquetModal(flower);
  openModal(bouquetModalBackdrop);
});


function renderReviews(reviews) {
  const reviewsList = document.getElementById("reviews-list");
  reviewsList.innerHTML = "";

  reviews.forEach((review) => {
    reviewsList.insertAdjacentHTML(
      "beforeend",
      `
      <li class="reviews-item">
        <p class="text">${review.text}</p>
        <p class="author">${review.author}</p>
      </li>
    `
    );
  });

  initReviewsSlider(reviews);
}

function initReviewsSlider(reviews) {
  const list = document.getElementById("reviews-list");
  const prevBtn = document.getElementById("reviews-prev-btn");
  const nextBtn = document.getElementById("reviews-next-btn");
  let currentIndex = 0;

  function getVisible() {
    if (window.innerWidth >= 1440) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  }

  function updateView(index) {
    const visible = getVisible();
    const maxIndex = Math.max(0, reviews.length - visible);
    currentIndex = Math.max(0, Math.min(index, maxIndex));

    const items = list.querySelectorAll(".reviews-item");
    items.forEach((item, i) => {
      item.className = "reviews-item";
      if (i >= currentIndex && i < currentIndex + visible) {
        if (i === currentIndex + 1 && visible >= 2) item.classList.add("tablet");
        if (i === currentIndex + 2 && visible >= 3) item.classList.add("desktop");
        item.style.display = "";
      } else {
        item.style.display = "none";
      }
    });
  }

  prevBtn.addEventListener("click", () => updateView(currentIndex - 1));
  nextBtn.addEventListener("click", () => updateView(currentIndex + 1));

  updateView(0);
  window.addEventListener("resize", () => updateView(currentIndex));
}

orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  closeModal(orderModalBackdrop);
  orderForm.reset();
});


async function init() {
  try {
    const db = await loadDB();
    state.allFlowers = db.flowers;
    state.favorites = db.favorites;

    renderTopSelling();
    renderBouquets(true);
    renderReviews(db.reviews);
  } catch (error) {
    console.error("Error loading data:", error);
  }
}

init();
