
const products = [
  // SMARTPHONES
  {
    id: 1, name: "iPhone 16", brand: "Apple", category: "Smartphones",
    price: 69900, rating: "4.6", label: "POPULAR", ratingSource: "Flipkart",
    image: "https://res.cloudinary.com/telia-pim/image/upload/v1725969455/pood/apple/nutitelefonid/iphone-16/sinine/128-gb/myec3hxa/apple-iphone-16-nutitelefon-sinine-eest-tagant-koos.png",
    specs: { Processor: "A18 Bionic", RAM: "8GB", Storage: "128GB", Battery: "3561 mAh", Display: "6.1-inch OLED" }
  },
  {
    id: 2, name: "Galaxy S25", brand: "Samsung", category: "Smartphones",
    price: 74999, rating: "4.6", label: "FLAGSHIP", ratingSource: "Flipkart",
    image: "https://multimedia.bbycastatic.ca/multimedia/products/1500x1500/189/18925/18925584.jpg",
    specs: { Processor: "Snapdragon 8 Elite", RAM: "12GB", Storage: "256GB", Battery: "4000 mAh", Display: "6.2-inch AMOLED" }
  },
  {
    id: 3, name: "Pixel 9a", brand: "Google", category: "Smartphones",
    price: 49999, rating: "4.4", label: "CAMERA PICK", ratingSource: "Flipkart (calculated from star distribution)",
    image: "https://www.mobiledokan.com/media/google-pixel-9a-iris-official-image.webp",
    specs: { Processor: "Google Tensor G4", RAM: "8GB", Storage: "256GB", Battery: "5100 mAh", Display: "6.3-inch pOLED" }
  },
  {
    id: 4, name: "OnePlus 13R", brand: "OnePlus", category: "Smartphones",
    price: 42999, rating: "4.5", label: "PERFORMANCE PICK", ratingSource: "Flipkart",
    image: "https://www.sp-computer.ru/upload/iblock/d16/idnvpwh7j1rxr8j3s94ydy5012dz0yl6.jpg",
    specs: { Processor: "Snapdragon 8 Gen 3", RAM: "12GB", Storage: "256GB", Battery: "6000 mAh", Display: "6.78-inch AMOLED" }
  },
  {
    id: 5, name: "iPhone 16e", brand: "Apple", category: "Smartphones",
    price: 59900, rating: null, label: "IOS PICK",
    image: "https://i5.walmartimages.com/seo/AT-T-iPhone-16e-128GB-Black-Apple-Intelligence_f88faa0e-66ef-431b-a091-585bf7642ba7.d1856c9d791f3651f7e9e2e87eb25340.jpeg",
    specs: { Processor: "A18", RAM: "8GB", Storage: "128GB", Battery: "Video playback up to 26 hours", Display: "6.1-inch OLED" }
  },
  {
    id: 6, name: "Galaxy A56 5G", brand: "Samsung", category: "Smartphones",
    price: 41999, rating: "4.5", label: "MID-RANGE PICK", ratingSource: "Samsung",
    image: "https://www.samsung-online.com.ua/uploads/shop/products/large/8f83d93860572ccfc20de6f81911de66.jpg",
    specs: { Processor: "Exynos 1580", RAM: "8GB", Storage: "256GB", Battery: "5000 mAh", Display: "6.7-inch AMOLED" }
  },
  {
    id: 7, name: "Nothing Phone (3a)", brand: "Nothing", category: "Smartphones",
    price: 24999, rating: "4.5", label: "DESIGN PICK", ratingSource: "Flipkart",
    image: "https://static.ticimax.cloud/58097/uploads/urunresimleri/buyuk/nothing-phone-3a-07f720.png",
    specs: { Processor: "Snapdragon 7s Gen 3", RAM: "8GB", Storage: "128GB", Battery: "5000 mAh", Display: "6.77-inch AMOLED" }
  },
  {
    id: 8, name: "Xiaomi 14 Civi", brand: "Xiaomi", category: "Smartphones",
    price: 42999, rating: null, label: "SELFIE PICK",
    image: "https://cdn.beebom.com/mobile/2024/03/Xiaomi-Civi-4-Pro-2.png",
    specs: { Processor: "Snapdragon 8s Gen 3", RAM: "8GB", Storage: "256GB", Battery: "4700 mAh", Display: "6.55-inch AMOLED" }
  },

  // LAPTOPS
  {
    id: 9, name: "MacBook Air M4", brand: "Apple", category: "Laptops",
    price: 99900, rating: null, label: "CREATOR PICK",
    image: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/refurb-mba13-m4-skyblue-202503?.v=WlpoUU93OHdhdkJvNmxqdWVVY1FINVUvTlk5V2lDV2FaRTlna2QycTZYRTdwcFlaRm1oWnY5WmlHNkRLUm9oS2JGcXNRQnFCV0w3WVRjTExvdm1ic2JoVGg1N2VueHpBWUxNbndGVUlzdGYrNmVjbmk5c1V4VVk2VEt3TGcxekg&fmt=jpeg&hei=1144&qlt=90&wid=1144",
    specs: { Processor: "Apple M4", RAM: "16GB", Storage: "256GB SSD", Battery: "Up to 18 hours", Display: "13.6-inch Liquid Retina" }
  },
  {
    id: 10, name: "Zenbook 14 OLED", brand: "ASUS", category: "Laptops",
    price: 89990, rating: "4.4", label: "OLED DISPLAY", ratingSource: "91mobiles",
    image: "https://media.falabella.com/falabellaCL/80724682_1/public",
    specs: { Processor: "Intel Core Ultra 7", RAM: "16GB", Storage: "1TB SSD", Battery: "75Wh", Display: "14-inch OLED" }
  },
  {
    id: 11, name: "Dell XPS 13", brand: "Dell", category: "Laptops",
    price: 124990, rating: null, label: "ULTRAPORTABLE",
    image: "https://www.notebookcheck.net/fileadmin/_processed_/f/1/csm_XPS_13_black_standard_1_cc2975b478.jpg",
    specs: { Processor: "Intel Core Ultra 7", RAM: "16GB", Storage: "512GB SSD", Battery: "55Wh", Display: "13.4-inch OLED" }
  },
  {
    id: 12, name: "Pavilion Plus 14", brand: "HP", category: "Laptops",
    price: 84990, rating: null, label: "EVERYDAY PICK",
    image: "https://www.costco.com.au/medias/sys_master/images/h49/h29/293294531936286.jpg",
    specs: { Processor: "Intel Core Ultra 5", RAM: "16GB", Storage: "512GB SSD", Battery: "Up to 10 hours", Display: "14-inch 2.8K OLED" }
  },
  {
    id: 13, name: "Yoga Slim 7", brand: "Lenovo", category: "Laptops",
    price: 89990, rating: null, label: "THIN & LIGHT",
    image: "https://i.allo.ua/media/catalog/product/cache/3/image/710x600/602f0fa2c1f0d1ba5e241f914e856ff9/8/3/83jx008kra_1.webp",
    specs: { Processor: "AMD Ryzen 7", RAM: "16GB", Storage: "1TB SSD", Battery: "70Wh", Display: "14-inch OLED" }
  },
  {
    id: 14, name: "Swift Go 14", brand: "Acer", category: "Laptops",
    price: 74990, rating: null, label: "VALUE PICK",
    image: "https://static-ecpa.acer.com/media/catalog/product/a/c/acer-swift-go-14-sfg14-42-with-fingerprint-with-backlit-on-wallpaper-start-screen-pure-silver-01-1000x1000_nx.kleaa.001.png",
    specs: { Processor: "Intel Core Ultra 5", RAM: "16GB", Storage: "512GB SSD", Battery: "65Wh", Display: "14-inch OLED" }
  },
  {
    id: 15, name: "TUF Gaming A15", brand: "ASUS", category: "Laptops",
    price: 99990, rating: null, label: "GAMING PICK",
    image: "https://dlcdnwebimgs.asus.com/gain/ed4c3cdc-29c4-4bdf-a42b-9f008244a173/",
    specs: { Processor: "AMD Ryzen 7", RAM: "16GB", Storage: "1TB SSD", Battery: "90Wh", Display: "15.6-inch 144Hz" }
  },
  {
    id: 16, name: "MacBook Pro 14 M4", brand: "Apple", category: "Laptops",
    price: 169900, rating: null, label: "PRO WORKFLOW",
    image: "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/mbp14-m4-2024.png",
    specs: { Processor: "Apple M4", RAM: "16GB", Storage: "512GB SSD", Battery: "Up to 24 hours", Display: "14.2-inch Liquid Retina XDR" }
  },

  // HEADPHONES
  {
    id: 17, name: "WH-1000XM5", brand: "Sony", category: "Headphones",
    price: 24990, rating: "4.4", label: "NOISE CANCELLING", ratingSource: "CouponPe",
    image: "https://swiftronics.ca/cdn/shop/files/WHXM5Blue.jpg?v=1772136792&width=1920",
    specs: { Processor: "Integrated audio processor", RAM: "—", Storage: "—", Battery: "Up to 30 hours", Display: "Over-ear, wireless" }
  },
  {
    id: 18, name: "QuietComfort Ultra", brand: "Bose", category: "Headphones",
    price: 29900, rating: null, label: "PREMIUM PICK",
    image: "https://i5.walmartimages.com/asr/8740160d-8432-4908-814d-d3ac35837a07.d9d7a31dff43c8769b67b813383a9e6f.jpeg",
    specs: { Processor: "Bose audio platform", RAM: "—", Storage: "—", Battery: "Up to 24 hours", Display: "Over-ear, wireless" }
  },
  {
    id: 19, name: "AirPods Pro 2", brand: "Apple", category: "Headphones",
    price: 24900, rating: null, label: "APPLE USERS",
    image: "https://www.apple.com/newsroom/images/2024/09/get-ready-to-upgrade-to-the-new-iphone-16-apple-watch-and-airpods-lineups/article/Apple-AirPods-Pro-2_inline.jpg.large_2x.jpg",
    specs: { Processor: "Apple H2", RAM: "—", Storage: "—", Battery: "Up to 6 hours", Display: "In-ear, wireless" }
  },
  {
    id: 20, name: "Momentum 4 Wireless", brand: "Sennheiser", category: "Headphones",
    price: 27990, rating: "4.6", label: "AUDIO QUALITY", ratingSource: "Flipkart",
    image: "https://www.profesionaldj.es/134771-large_default/sennheiser-momentum-4-wireless-black.jpg",
    specs: { Processor: "Integrated audio platform", RAM: "—", Storage: "—", Battery: "Up to 60 hours", Display: "Over-ear, wireless" }
  },
  {
    id: 21, name: "Live 770NC", brand: "JBL", category: "Headphones",
    price: 9999, rating: "4.2", label: "BUDGET PICK", ratingSource: "CouponPe",
    image: "https://www.jbl.co.nz/on/demandware.static/-/Sites-JB-NZ-Library/default/dw9a0c9c01/homepage/Live770NC.png",
    specs: { Processor: "JBL audio platform", RAM: "—", Storage: "—", Battery: "Up to 65 hours", Display: "Over-ear, wireless" }
  },
  {
    id: 22, name: "Space One", brand: "Soundcore", category: "Headphones",
    price: 8999, rating: "3.9", label: "VALUE AUDIO", ratingSource: "CouponPe",
    image: "https://cdn.shopify.com/s/files/1/0603/4296/0348/files/0a423af0-2d46-4e20-ae8a-50e905cc2f81_a2431711-e046-49f7-a9a3-a617d7fe9d45_3840x.png?v=1754531925",
    specs: { Processor: "Soundcore audio platform", RAM: "—", Storage: "—", Battery: "Up to 55 hours", Display: "Over-ear, wireless" }
  },
  {
    id: 23, name: "WH-CH720N", brand: "Sony", category: "Headphones",
    price: 8990, rating: "4.5", label: "LIGHTWEIGHT", ratingSource: "Sony India",
    image: "https://computechstore.in/media/uploads/wp/2023/03/CH720N-5.jpg",
    specs: { Processor: "Integrated V1 processor", RAM: "—", Storage: "—", Battery: "Up to 35 hours", Display: "Over-ear, wireless" }
  },
  {
    id: 24, name: "Studio Pro", brand: "Beats", category: "Headphones",
    price: 29900, rating: null, label: "BASS PICK",
    image: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MQTP3?.v=MVJhVmI0YmhYQVJ5Y0VDdzF1YWp3MmorYzFkTG5HaE9wejd5WUxYZjRMOHoveDdpQVpwS0ltY2w2UW05aU90TzVtaW9peGdOaitwV1Nxb1VublZoTVE&fmt=jpeg&hei=2000&qlt=90&wid=2000",
    specs: { Processor: "Beats audio platform", RAM: "—", Storage: "—", Battery: "Up to 40 hours", Display: "Over-ear, wireless" }
  }
];

window.products = products;

let activeCategory = "All";
let searchTerm = "";
let selectedIds = [];
let showAllProducts = false;
const DEFAULT_PRODUCT_LIMIT = 6;

const productGrid = document.getElementById("productGrid");
const productCount = document.getElementById("productCount");
const emptyState = document.getElementById("emptyState");
const compareDock = document.getElementById("compareDock");

const formatPrice = price => "₹" + price.toLocaleString("en-IN");

function renderProducts() {
  const filtered = products.filter(product => {
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;
    const searchable =
      `${product.name} ${product.brand} ${product.category}`.toLowerCase();
    return matchesCategory && searchable.includes(searchTerm.toLowerCase());
  });

  // Keep the All tab concise until the visitor asks to see the full library.
  const shouldLimit = activeCategory === "All" && !searchTerm && !showAllProducts;
  const featuredIds = [1, 2, 9, 10, 17, 18];
  const visibleProducts = shouldLimit
    ? filtered.filter(product => featuredIds.includes(product.id))
    : filtered;

  productCount.textContent = String(filtered.length).padStart(2, "0");

  productGrid.innerHTML = visibleProducts.map(product => {
    const selected = selectedIds.includes(product.id);
    const specItems = Object.entries(product.specs).slice(0, 3);
    return `
      <article class="product-card">
        <div class="product-image-wrap">
          <span class="product-label">${product.label}</span>
          <img src="${product.image}" alt="${product.brand} ${product.name}"
            loading="lazy"
            onerror="this.style.display='none'; this.parentElement.classList.add('image-fallback');">
        </div>
        <div class="product-info">
          <div class="product-category">${product.category}</div>
          <h3>${product.name}</h3>
          <div class="product-brand">${product.brand}</div>
          <div class="product-price-row">
            <span class="product-price">${formatPrice(product.price)}</span>
            <span class="product-rating">
              ${product.rating ? `★ ${product.rating} <small class="rating-source">${product.ratingSource || "Source rating"}</small>` : "No verified rating"}
            </span>
          </div>
          <div class="product-specs">
            ${specItems.map(([key, value]) => `<span>${key}: ${value}</span>`).join("")}
          </div>
          <button class="select-product ${selected ? "selected" : ""}" data-id="${product.id}">
            ${selected ? "✓ Added to compare" : "+ Add to compare"}
          </button>
        </div>
      </article>
    `;
  }).join("");

  emptyState.classList.toggle("hidden", filtered.length !== 0);
  productGrid.classList.toggle("hidden", filtered.length === 0);

  const moreWrap = document.getElementById("catalogMoreWrap");
  const moreButton = document.getElementById("seeAllProducts");
  const hasMore = activeCategory === "All" && !searchTerm && filtered.length > DEFAULT_PRODUCT_LIMIT;
  moreWrap.classList.toggle("hidden", !hasMore);
  moreButton.innerHTML = showAllProducts
    ? 'Show fewer products <span>↑</span>'
    : `See all ${filtered.length} products <span>↗</span>`;

  productGrid.querySelectorAll(".select-product").forEach(button => {
    button.addEventListener("click", () => toggleCompare(Number(button.dataset.id)));
  });
}
function toggleCompare(id) {
  if (selectedIds.includes(id)) {
    selectedIds = selectedIds.filter(item => item !== id);
  } else {
    if (selectedIds.length >= 3) {
      alert("You can compare up to 3 products at a time.");
      return;
    }

    selectedIds.push(id);
  }

  renderProducts();
  updateCompareDock();
}

function updateCompareDock() {
  const count = selectedIds.length;

  compareDock.classList.toggle("hidden", count === 0);

  document.getElementById("compareCount").textContent =
    `${count} product${count === 1 ? "" : "s"} selected`;

  document.getElementById("compareButton").disabled = count < 2;
}

function showComparison() {
  const selected = products.filter(product => selectedIds.includes(product.id));
  if (selected.length < 2) return;

  const content = document.getElementById("comparisonContent");
  const allSpecKeys = [...new Set(selected.flatMap(product => Object.keys(product.specs)))];
  const cheapestPrice = Math.min(...selected.map(product => product.price));
  const ratedProducts = selected.filter(product => Number(product.rating) > 0);
  const highestRating = ratedProducts.length
    ? Math.max(...ratedProducts.map(product => Number(product.rating)))
    : null;

  const productCards = selected.map(product => {
    const isCheapest = product.price === cheapestPrice;
    const isTopRated = highestRating !== null && Number(product.rating) === highestRating;
    return `
      <article class="comparison-product-card">
        <div class="comparison-product-image">
          <img src="${product.image}" alt="${product.brand} ${product.name}"
            onerror="this.style.display='none'; this.parentElement.classList.add('image-fallback');">
        </div>
        <div class="comparison-product-meta">${product.category} · ${product.brand}</div>
        <h3>${product.name}</h3>
        <div class="comparison-product-price">${formatPrice(product.price)}</div>
        <div class="comparison-highlights">
          ${isCheapest ? '<span class="comparison-highlight">Lowest price</span>' : ''}
          ${isTopRated ? '<span class="comparison-highlight">Highest rating</span>' : ''}
          ${product.label ? `<span>${product.label}</span>` : ''}
        </div>
        <p class="comparison-rating">
          ${product.rating ? `★ ${product.rating}/5 · ${product.ratingSource || "Source not listed"}` : "No verified rating available"}
        </p>
      </article>
    `;
  }).join("");

  const rows = [
    ["Price", product => formatPrice(product.price), "price"],
    ["Rating", product => product.rating ? `★ ${product.rating}/5` : "Not available", "rating"],
    ...allSpecKeys.map(key => [key, product => product.specs[key] || "Not listed", "spec"])
  ];

  const tableRows = rows.map(([label, valueFor, type]) => {
    const values = selected.map(valueFor);
    return `
      <tr>
        <th scope="row">${label}</th>
        ${selected.map((product, index) => {
          const isWinner = type === "price"
            ? product.price === cheapestPrice
            : type === "rating" && highestRating !== null && Number(product.rating) === highestRating;
          return `<td class="${isWinner ? "comparison-cell-winner" : ""}">${values[index]}</td>`;
        }).join("")}
      </tr>
    `;
  }).join("");

  const prices = selected.map(product => product.price);
  const priceDifference = Math.max(...prices) - Math.min(...prices);
  content.innerHTML = `
    <div class="comparison-intro">
      <span>${selected.length} PRODUCTS SELECTED</span>
      <p>Compare the key details side by side. Highlighted values indicate the lowest price or highest available rating.</p>
    </div>
    <div class="comparison-product-grid">${productCards}</div>
    <div class="comparison-table-heading">
      <h3>Specification breakdown</h3>
      <span>Price difference: ${formatPrice(priceDifference)}</span>
    </div>
    <div class="comparison-table-wrap">
      <table class="comparison-table">
        <thead>
          <tr><th scope="col">DETAILS</th>${selected.map(product => `<th scope="col">${product.name}</th>`).join("")}</tr>
        </thead>
        <tbody>${tableRows}</tbody>
      </table>
    </div>
    <p class="comparison-footnote">A higher rating is not necessarily a better fit for every person. Check the listed sources and verify specifications and prices before buying.</p>
  `;

  // Open as a viewport overlay and freeze the page exactly where the user is.
  window.__compareScrollY = window.scrollY || window.pageYOffset || 0;
  document.body.style.position = "fixed";
  document.body.style.top = `-${window.__compareScrollY}px`;
  document.body.style.left = "0";
  document.body.style.right = "0";
  document.body.style.width = "100%";
  document.body.classList.add("comparison-open");

  const modal = document.getElementById("compareModal");
  modal.classList.remove("hidden");
  document.getElementById("modalTitle").textContent = `Comparing ${selected.length} products`;
}

// CATEGORY FILTERS
document.getElementById("categoryTabs").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;
  showAllProducts = false;

  document.querySelectorAll(".category-tab").forEach(tab =>
    tab.classList.toggle("selected", tab === button)
  );

  renderProducts();
});

// CATALOG SEARCH
document.getElementById("catalogSearch").addEventListener("input", event => {
  searchTerm = event.target.value.trim();
  showAllProducts = false;
  renderProducts();
});

// HERO SEARCH
document.getElementById("heroSearch").addEventListener("submit", event => {
  event.preventDefault();

  searchTerm = document.getElementById("heroSearchInput").value.trim();
  showAllProducts = false;

  document.getElementById("catalogSearch").value = searchTerm;

  activeCategory = "All";

  document.querySelectorAll(".category-tab").forEach(tab =>
    tab.classList.toggle("selected", tab.dataset.category === "All")
  );

  renderProducts();

  document.getElementById("explore").scrollIntoView({
    behavior: "smooth"
  });
});

// QUICK SEARCH BUTTONS
document.querySelectorAll(".quick-search").forEach(button => {
  button.addEventListener("click", () => {
    const term = button.dataset.search;

    document.getElementById("heroSearchInput").value = term;
    document.getElementById("heroSearch").requestSubmit();
  });
});

// SHOW ALL / SHOW FEWER PRODUCTS
document.getElementById("seeAllProducts").addEventListener("click", () => {
  showAllProducts = !showAllProducts;
  renderProducts();
});

// RESET FILTERS
document.getElementById("resetFilters").addEventListener("click", () => {
  activeCategory = "All";
  searchTerm = "";
  showAllProducts = false;

  document.getElementById("catalogSearch").value = "";

  document.querySelectorAll(".category-tab").forEach(tab =>
    tab.classList.toggle("selected", tab.dataset.category === "All")
  );

  renderProducts();
});

// CLEAR COMPARISON
document.getElementById("clearCompare").addEventListener("click", () => {
  selectedIds = [];
  renderProducts();
  updateCompareDock();
});

// COMPARISON MODAL
function closeComparison() {
  document.getElementById("compareModal").classList.add("hidden");
  document.body.classList.remove("comparison-open");

  const previousScrollY = window.__compareScrollY || 0;
  document.body.style.position = "";
  document.body.style.top = "";
  document.body.style.left = "";
  document.body.style.right = "";
  document.body.style.width = "";
  window.scrollTo(0, previousScrollY);
}

document.getElementById("compareButton").addEventListener("click", showComparison);
document.getElementById("closeModal").addEventListener("click", closeComparison);

document.getElementById("compareModal").addEventListener("click", event => {
  if (event.target.id === "compareModal") closeComparison();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !document.getElementById("compareModal").classList.contains("hidden")) {
    closeComparison();
  }
});

// MOBILE MENU
document.getElementById("menuToggle").addEventListener("click", () => {
  document.querySelector(".main-nav").classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelector(".main-nav").classList.remove("open");
  });
});

// FOOTER YEAR
document.getElementById("year").textContent = new Date().getFullYear();

renderProducts();

// =================================
// DECIDIFY BACKEND CONNECTION
// =================================

const API_URL = "https://decidify-backend.onrender.com";

async function checkBackend() {
  try {
    const response = await fetch(`${API_URL}/api/health`);

    if (!response.ok) {
      throw new Error("Backend response error");
    }

    const data = await response.json();

    console.log("DECIDIFY Backend Connected!");
    console.log("Backend Status:", data.status);

  } catch (error) {
    console.error("Backend connection failed:", error);
  }
}

checkBackend();

// =================================
// DECIDIFY AI PRODUCT EVALUATOR
// =================================

const aiForm = document.getElementById("aiForm");

if (aiForm) {
  aiForm.addEventListener("submit", async function(event) {
    event.preventDefault();
    event.stopPropagation();

    const productInput =
      document.getElementById("aiProductName").value.trim();

    const budget =
      document.getElementById("aiBudget").value.trim() || "Not specified";

    const usage =
      document.getElementById("aiUsage").value.trim() || "General use";

    const aiSubmitButton = document.getElementById("aiSubmitButton");
    const aiButtonText = document.getElementById("aiButtonText");
    const aiStatus = document.getElementById("aiStatus");
    const aiResults = document.getElementById("aiResults");

    if (!productInput) return;

    aiSubmitButton.disabled = true;
    aiSubmitButton.classList.add("is-loading");
    aiButtonText.textContent = "Evaluating...";
    aiStatus.classList.remove("hidden");
    aiResults.classList.add("hidden");

    try {
      let productName = productInput;
      let productDescription = "";
      let extractedPrice = "Not available";
      let productUrl = "";

      // STEP 1: CHECK WHETHER INPUT IS A PRODUCT URL

      const isUrl = /^https?:\/\//i.test(productInput);

      if (isUrl) {
        aiStatus.textContent = "Extracting product information...";

        const extractResponse = await fetch(`${API_URL}/api/extract`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            url: productInput
          })
        });

        const extractedData = await extractResponse.json();

        if (!extractResponse.ok || !extractedData.success) {
          throw new Error(
            extractedData.error || "Could not extract product information."
          );
        }

        const product = extractedData.product;

        productName = product.name;
        productDescription = product.description || "";
        extractedPrice = product.price || "Not available";
        productUrl = product.url || productInput;

        aiStatus.textContent =
          "Product extracted! DECIDIFY AI is analysing it...";

      } else {
        aiStatus.textContent =
          "DECIDIFY AI is analysing your product...";
      }

      // STEP 2: SEND PRODUCT INFORMATION TO AI

      aiButtonText.textContent = "Analysing...";

      const response = await fetch(`${API_URL}/api/evaluate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          product_name: productName,
          product_description: productDescription,
          extracted_price: extractedPrice,
          product_url: productUrl,
          budget: budget,
          usage: usage
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Evaluation failed.");
      }

      // STEP 3: DISPLAY AI EVALUATION

      const result = data.evaluation;

      document.getElementById("resultProductName").textContent =
        result.product_name || productName;

      document.getElementById("resultVerdict").textContent =
        result.overall_verdict || "Not available.";

      document.getElementById("resultPerformance").textContent =
        result.performance || "Not available.";

      document.getElementById("resultCamera").textContent =
        result.camera || "Not available.";

      document.getElementById("resultBattery").textContent =
        result.battery || "Not available.";

      document.getElementById("resultDisplay").textContent =
        result.display || "Not available.";

      document.getElementById("resultValue").textContent =
        result.value_for_money || "Not available.";

      document.getElementById("resultRecommendation").textContent =
        result.recommendation || "Not available.";

      document.getElementById("resultLimitations").textContent =
        result.information_limitations || "";

      function renderList(elementId, items) {
        const list = document.getElementById(elementId);
        list.replaceChildren();

        (Array.isArray(items) ? items : []).forEach(item => {
          const li = document.createElement("li");
          li.textContent = item;
          list.appendChild(li);
        });
      }

      renderList("resultPros", result.pros);
      renderList("resultCons", result.cons);

      aiResults.classList.remove("hidden");

      aiStatus.textContent =
        "✓ Evaluation completed successfully.";

      aiResults.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    } catch (error) {
      console.error("DECIDIFY evaluation error:", error);

      aiStatus.textContent =
        "Evaluation failed: " + error.message;

    } finally {
      aiSubmitButton.disabled = false;
      aiSubmitButton.classList.remove("is-loading");
      aiButtonText.textContent = "Evaluate this product";
    }
  });
}
