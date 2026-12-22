
const products = [
  {
    id: 1, name: "iPhone 16", brand: "Apple", category: "Smartphones",
    price: 69900, rating: "4.6", label: "POPULAR",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=85",
    specs: { Processor: "A18 Bionic", RAM: "8GB", Storage: "128GB", Battery: "3561 mAh", Display: "6.1-inch OLED" }
  },
  {
    id: 2, name: "Galaxy S25", brand: "Samsung", category: "Smartphones",
    price: 74999, rating: "4.5", label: "FLAGSHIP",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=85",
    specs: { Processor: "Snapdragon 8 Elite", RAM: "12GB", Storage: "256GB", Battery: "4000 mAh", Display: "6.2-inch AMOLED" }
  },
  {
    id: 3, name: "MacBook Air M4", brand: "Apple", category: "Laptops",
    price: 99900, rating: "4.8", label: "CREATOR PICK",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=85",
    specs: { Processor: "Apple M4", RAM: "16GB", Storage: "256GB SSD", Battery: "Up to 18 hours", Display: "13.6-inch Liquid Retina" }
  },
  {
    id: 4, name: "Zenbook 14 OLED", brand: "ASUS", category: "Laptops",
    price: 89990, rating: "4.4", label: "OLED DISPLAY",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85",
    specs: { Processor: "Intel Core Ultra 7", RAM: "16GB", Storage: "1TB SSD", Battery: "75Wh", Display: "14-inch OLED" }
  },
  {
    id: 5, name: "WH-1000XM5", brand: "Sony", category: "Headphones",
    price: 24990, rating: "4.5", label: "NOISE CANCELLING",
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=85",
    specs: { Processor: "Integrated audio processor", RAM: "—", Storage: "—", Battery: "Up to 30 hours", Display: "Over-ear, wireless" }
  },
  {
    id: 6, name: "QuietComfort Ultra", brand: "Bose", category: "Headphones",
    price: 29900, rating: "4.6", label: "PREMIUM PICK",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
    specs: { Processor: "Bose audio platform", RAM: "—", Storage: "—", Battery: "Up to 24 hours", Display: "Over-ear, wireless" }
  },
  {
    id: 7, name: "Pixel 9a", brand: "Google", category: "Smartphones",
    price: 49999, rating: null, label: "CAMERA PICK",
    image: "https://multimedia.bbycastatic.ca/multimedia/products/1500x1500/189/18933/18933645.jpg",
    specs: { Processor: "Google Tensor G4", RAM: "8GB", Storage: "256GB", Battery: "5100 mAh", Display: "6.3-inch pOLED 120Hz" }
  },
  {
    id: 8, name: "OnePlus 13R", brand: "OnePlus", category: "Smartphones",
    price: 42999, rating: null, label: "PERFORMANCE PICK",
    image: "https://oasis.opstatics.com/content/dam/oasis/page/2024/global/phones/13r/specs/13R-Noir.png",
    specs: { Processor: "Snapdragon 8 Gen 3", RAM: "12GB", Storage: "256GB", Battery: "6000 mAh", Display: "6.78-inch AMOLED 120Hz" }
  }
];

window.products = products;

let activeCategory = "All";
let searchTerm = "";
let selectedIds = [];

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

  productCount.textContent = String(filtered.length).padStart(2, "0");

  productGrid.innerHTML = filtered.map(product => {
    const selected = selectedIds.includes(product.id);
    const specItems = Object.entries(product.specs).slice(0, 3);

    return `
      <article class="product-card">
        <div class="product-image-wrap">
          <span class="product-label">${product.label}</span>
          <img
            src="${product.image}"
            alt="${product.brand} ${product.name}"
            loading="lazy"
            onerror="this.style.display='none'; this.parentElement.classList.add('image-fallback');"
          >
        </div>

        <div class="product-info">
          <div class="product-category">${product.category}</div>
          <h3>${product.name}</h3>
          <div class="product-brand">${product.brand}</div>

          <div class="product-price-row">
            <span class="product-price">${formatPrice(product.price)}</span>
            <span class="product-rating">
              ${product.rating ? `★ ${product.rating}` : "Rating unavailable"}
            </span>
          </div>

          <div class="product-specs">
            ${specItems.map(([key, value]) =>
              `<span>${key}: ${value}</span>`
            ).join("")}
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

  productGrid.querySelectorAll(".select-product").forEach(button => {
    button.addEventListener("click", () =>
      toggleCompare(Number(button.dataset.id))
    );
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
  const selected = products.filter(product =>
    selectedIds.includes(product.id)
  );

  const content = document.getElementById("comparisonContent");

  content.innerHTML = selected.map(product => `
    <article class="comparison-column">
      <div class="product-category">${product.category}</div>
      <h3>${product.brand} ${product.name}</h3>
      <div class="compare-price">${formatPrice(product.price)}</div>
      <div style="height:14px"></div>

      ${Object.entries(product.specs).map(([key, value]) =>
        `<div class="compare-spec"><span>${key}</span><b>${value}</b></div>`
      ).join("")}

      <div class="compare-spec">
        <span>Rating</span>
        <b>${product.rating ? `★ ${product.rating}` : "Not available"}</b>
      </div>
    </article>
  `).join("");

  document.getElementById("compareModal").classList.remove("hidden");
}

// CATEGORY FILTERS
document.getElementById("categoryTabs").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;

  document.querySelectorAll(".category-tab").forEach(tab =>
    tab.classList.toggle("selected", tab === button)
  );

  renderProducts();
});

// CATALOG SEARCH
document.getElementById("catalogSearch").addEventListener("input", event => {
  searchTerm = event.target.value.trim();
  renderProducts();
});

// HERO SEARCH
document.getElementById("heroSearch").addEventListener("submit", event => {
  event.preventDefault();

  searchTerm = document.getElementById("heroSearchInput").value.trim();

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

// RESET FILTERS
document.getElementById("resetFilters").addEventListener("click", () => {
  activeCategory = "All";
  searchTerm = "";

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
document.getElementById("compareButton").addEventListener("click", showComparison);

document.getElementById("closeModal").addEventListener("click", () => {
  document.getElementById("compareModal").classList.add("hidden");
});

document.getElementById("compareModal").addEventListener("click", event => {
  if (event.target.id === "compareModal") {
    event.currentTarget.classList.add("hidden");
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
