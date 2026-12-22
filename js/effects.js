(() => {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Smooth scrolling
  if (window.Lenis && !calm) {
    new Lenis({
      autoRaf: true,
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 0.82,
      touchMultiplier: 1.1,
      anchors: { offset: -90 }
    });
  }

  // Split headline so the two lines can replay their entrance.
  const h1 = document.querySelector(".hero h1");
  if (h1) {
    h1.innerHTML =
      '<span class="ln"><span>Less guessing.</span></span>' +
      '<span class="ln"><span>More deciding.</span></span>';
  }

  // Animated ambient layer.
  if (!document.querySelector(".ambient-orbs")) {
    document.body.insertAdjacentHTML(
      "afterbegin",
      '<div class="ambient-orbs" aria-hidden="true"><span></span><span></span><span></span></div>'
    );
  }

  // Cursor x-ray on the hero comparison card.
  const card = document.querySelector(".comparison-preview");
  if (card) {
    card.insertAdjacentHTML(
      "beforeend",
      '<div class="xray" aria-hidden="true"><div>Processor</div><div>Battery cell</div><div>Camera sensor</div></div>'
    );
    card.insertAdjacentHTML(
      "afterend",
      '<p class="xray-hint">Move or tap on the card to look inside</p>'
    );
    const xray = card.querySelector(".xray");
    const move = event => {
      const rect = card.getBoundingClientRect();
      xray.style.setProperty("--x", ((event.clientX - rect.left) / rect.width * 100) + "%");
      xray.style.setProperty("--y", ((event.clientY - rect.top) / rect.height * 100) + "%");
      xray.style.setProperty("--r", "90px");
    };
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerdown", move);
    card.addEventListener("pointerleave", () => xray.style.setProperty("--r", "0px"));
  }

  // Subtle 3D tilt on product cards.
  const grid = document.getElementById("productGrid");
  if (grid && !calm) {
    grid.addEventListener("pointermove", event => {
      const productCard = event.target.closest(".product-card");
      if (!productCard || event.pointerType !== "mouse") return;
      const rect = productCard.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - .5;
      const py = (event.clientY - rect.top) / rect.height - .5;
      productCard.style.transform =
        `perspective(850px) rotateX(${-py * 5}deg) rotateY(${px * 5}deg)`;
    });
    grid.addEventListener("pointerout", event => {
      const productCard = event.target.closest(".product-card");
      if (productCard && !productCard.contains(event.relatedTarget)) {
        productCard.style.transform = "";
      }
    });
  }

  // Head-to-head comparison.
  const explore = document.getElementById("explore");
  if (!explore) return;

  const options = products.map((product, index) =>
    `<option value="${index}">${product.name}</option>`
  ).join("");

  const side = className => `
    <div class="vs-side ${className}">
      <select aria-label="Choose product">${options}</select>
      <div class="vs-row"><span></span><i><b></b></i></div>
      <div class="vs-row"><span></span><i><b></b></i></div>
    </div>`;

  explore.insertAdjacentHTML(
    "afterend",
    `<section class="vs section-shell" id="battle">
      <h2>Head to head.</h2>
      <div class="vs-grid">${side("a")}<div class="vs-mid">VS</div>${side("b")}</div>
    </section>`
  );

  const vs = document.getElementById("battle");
  const sides = [...vs.querySelectorAll(".vs-side")];
  if (sides[1]) sides[1].querySelector("select").value = "1";

  const draw = () => {
    const picked = sides.map(item =>
      products[Number(item.querySelector("select").value)]
    );
    const cheapest = Math.min(...picked.map(product => product.price));
    const ratings = picked.map(product => Number(product.rating) || 0);
    const best = Math.max(...ratings);

    sides.forEach((item, index) => {
      const product = picked[index];
      const rows = item.querySelectorAll(".vs-row");
      const rating = Number(product.rating) || 0;
      const data = [
        [`Rating ★ ${product.rating || "N/A"}`, rating / 5 * 100, rating > 0 && rating === best],
        [`Price ${formatPrice(product.price)} (longer bar is cheaper)`, cheapest / product.price * 100, product.price === cheapest]
      ];

      data.forEach(([label, width, winner], rowIndex) => {
        rows[rowIndex].querySelector("span").textContent = label;
        rows[rowIndex].querySelector("b").style.width =
          vs.classList.contains("in") ? width + "%" : "0";
        rows[rowIndex].classList.toggle("win", winner);
      });
    });
  };

  vs.addEventListener("change", draw);

  // Every reveal resets when it leaves the viewport and replays on return.
  const revealTargets = [
    ".hero-copy", ".hero-visual", ".hero h1",
    ".trust-strip > div", ".section-heading", ".product-card",
    ".ai-heading", ".ai-form", ".ai-results",
    ".step-card", ".closing-section > div", ".closing-link",
    ".quiz-container", ".vs", ".vs h2", ".vs-side"
  ];

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const element = entry.target;

      if (entry.isIntersecting) {
        element.classList.add("in");

        if (element.matches(".hero h1")) {
          element.classList.remove("headline-play");
          void element.offsetWidth;
          element.classList.add("headline-play");
        }

        if (element.matches(".vs")) draw();
      } else {
        element.classList.remove("in");

        if (element.matches(".hero h1")) {
          element.classList.remove("headline-play");
        }
      }
    });
  }, { threshold: .16 });

  const attachReveal = root => {
    root.querySelectorAll(revealTargets.join(",")).forEach(element => {
      if (element.dataset.revealReady) return;
      element.dataset.revealReady = "true";

      if (!element.matches(".hero h1")) {
        element.classList.add("scroll-reveal");
      }

      revealObserver.observe(element);
    });
  };

  attachReveal(document);

  // Catch cards/results inserted after filters or AI evaluation.
  const contentObserver = new MutationObserver(() => attachReveal(document));
  contentObserver.observe(document.body, {
    childList: true,
    subtree: true
  });

  draw();
})();