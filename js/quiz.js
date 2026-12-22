(() => {
  // Extra sample products (verify prices and specs before presenting them as real)
  const extra = [
    ["Pixel 9a", "Google", "Smartphones", 49999, "4.4", "Tensor G4", "8GB"],
    ["OnePlus 13R", "OnePlus", "Smartphones", 42999, "4.4", "Snapdragon 8 Gen 3", "12GB"],
    ["Vivobook S15", "ASUS", "Laptops", 74990, "4.3", "Snapdragon X Plus", "16GB"],
    ["WH-CH720N", "Sony", "Headphones", 9990, "4.3", "Sony V1", "—"]
  ];
  extra.forEach(([name, brand, category, price, rating, chip, ram], i) => {
    if (products.some(p => p.name === name)) return;
    const image = products.find(p => p.category === category).image;
    products.push({ id: 101 + i, name, brand, category, price, rating, label: "SAMPLE", image,
      specs: { Processor: chip, RAM: ram } });
  });
  renderProducts();

  // Find-my-match quiz
  document.getElementById("explore").insertAdjacentHTML("beforebegin", `
  <section class="quiz section-shell" id="quiz">
    <h2>Find my match.</h2>
    <form>
      <label>What do you need?<select name="cat"><option>Smartphones</option><option>Laptops</option><option>Headphones</option></select></label>
      <label>Your budget<select name="budget"><option value="15000">Up to ₹15,000</option><option value="50000" selected>Up to ₹50,000</option><option value="80000">Up to ₹80,000</option><option value="200000">Up to ₹2,00,000</option></select></label>
      <label>What matters most?<select name="top"><option value="rating">Best rating</option><option value="price">Lowest price</option></select></label>
      <button>Show matches</button>
    </form>
    <div class="match" aria-live="polite"></div>
  </section>`);

  const quiz = document.getElementById("quiz");
  quiz.querySelector("form").addEventListener("submit", e => {
    e.preventDefault();
    const { cat, budget, top } = Object.fromEntries(new FormData(e.target));
    const list = products.filter(p => p.category === cat);
    const cheapest = Math.min(...list.map(p => p.price));
    // Score: half for fitting the budget, half for the chosen priority
    const ranked = list.map(p => {
      const fit = p.price <= +budget ? 1 : +budget / p.price;
      const priority = top === "rating" ? p.rating / 5 : cheapest / p.price;
      return { p, score: Math.round((fit + priority) * 50) };
    }).sort((a, b) => b.score - a.score).slice(0, 3);
    quiz.querySelector(".match").innerHTML = ranked.map(({ p, score }) =>
      `<div><b>${score}%</b>${p.name}<br>${formatPrice(p.price)}, rated ${p.rating}<br>${p.price <= +budget ? "Within budget" : "Over budget"}</div>`).join("");
  });

  // Wake the Render server and show when the AI is ready
  const form = document.getElementById("aiForm");
  form.insertAdjacentHTML("beforebegin", '<p class="ai-ready" role="status">○ Waking the AI server, this can take about a minute</p>');
  const dot = form.previousElementSibling;
  fetch(`${API_URL}/api/health`)
    .then(r => { if (!r.ok) throw 0; dot.textContent = "● AI ready"; dot.classList.add("on"); })
    .catch(() => dot.textContent = "○ AI server not reachable. Refresh to try again.");
})();
