(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Smooth scrolling
  if (window.Lenis && !calm) new Lenis({ autoRaf: true, duration: 1.15, smoothWheel: true, wheelMultiplier: 0.85, touchMultiplier: 1.1, anchors: { offset: -90 } });

  // Headline reveal
  const h1 = document.querySelector(".hero h1");
  if (h1) {
    h1.innerHTML = '<span class="ln"><span>Less guessing.</span></span><span class="ln"><span>More deciding.</span></span>';
    h1.classList.add("headline-animated");
  }

  // Subtle ambient movement behind the page content.
  if (!document.querySelector(".ambient-orbs")) {
    document.body.insertAdjacentHTML("afterbegin",
      '<div class="ambient-orbs" aria-hidden="true"><span></span><span></span><span></span></div>');
  }

  // Cursor x-ray on the hero card
  const card = document.querySelector(".comparison-preview");
  if (card) {
    card.insertAdjacentHTML("beforeend", '<div class="xray" aria-hidden="true"><div>Processor</div><div>Battery cell</div><div>Camera sensor</div></div>');
    card.insertAdjacentHTML("afterend", '<p class="xray-hint">Move or tap on the card to look inside</p>');
    const x = card.querySelector(".xray");
    const move = e => {
      const r = card.getBoundingClientRect();
      x.style.setProperty("--x", ((e.clientX - r.left) / r.width * 100) + "%");
      x.style.setProperty("--y", ((e.clientY - r.top) / r.height * 100) + "%");
      x.style.setProperty("--r", "90px");
    };
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerdown", move);
    card.addEventListener("pointerleave", () => x.style.setProperty("--r", "0px"));
  }

  // 3D tilt on product cards (works after re-filtering too)
  const grid = document.getElementById("productGrid");
  if (grid && !calm) {
    grid.addEventListener("pointermove", e => {
      const c = e.target.closest(".product-card");
      if (!c || e.pointerType !== "mouse") return;
      const r = c.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `perspective(700px) rotateX(${-py * 8}deg) rotateY(${px * 8}deg)`;
    });
    grid.addEventListener("pointerout", e => {
      const c = e.target.closest(".product-card");
      if (c && !c.contains(e.relatedTarget)) c.style.transform = "";
    });
  }

  // VS battle, built from your product list
  const explore = document.getElementById("explore");
  if (!explore) return;
  const options = products.map((p, i) => `<option value="${i}">${p.name}</option>`).join("");
  const side = c => `<div class="vs-side ${c}"><select aria-label="Choose product">${options}</select>
    <div class="vs-row"><span></span><i><b></b></i></div><div class="vs-row"><span></span><i><b></b></i></div></div>`;
  explore.insertAdjacentHTML("afterend", `<section class="vs section-shell" id="battle"><h2>Head to head.</h2>
    <div class="vs-grid">${side("a")}<div class="vs-mid">VS</div>${side("b")}</div></section>`);

  const vs = document.getElementById("battle");
  const sides = [...vs.querySelectorAll(".vs-side")];
  sides[1].querySelector("select").value = 1;
  const draw = () => {
    const picked = sides.map(s => products[s.querySelector("select").value]);
    const cheapest = Math.min(...picked.map(p => p.price));
    const best = Math.max(...picked.map(p => +p.rating));
    sides.forEach((s, i) => {
      const p = picked[i], rows = s.querySelectorAll(".vs-row");
      const data = [
        [`Rating ★ ${p.rating}`, p.rating / 5 * 100, +p.rating === best],
        [`Price ${formatPrice(p.price)} (longer bar is cheaper)`, cheapest / p.price * 100, p.price === cheapest]
      ];
      data.forEach(([text, width, win], n) => {
        rows[n].querySelector("span").textContent = text;
        rows[n].querySelector("b").style.width = vs.classList.contains("in") ? width + "%" : "0";
        rows[n].classList.toggle("win", win);
      });
    });
  };
  vs.addEventListener("change", draw);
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
        if (element.matches(".hero h1")) element.classList.remove("headline-play");
      }
    });
  }, { threshold: .16 });

  const revealTargets = [
    ".hero-copy", ".hero-visual", ".hero h1",
    ".trust-strip > div", ".section-heading", ".product-card",
    ".ai-heading", ".ai-form", ".ai-results",
    ".step-card", ".closing-section > div", ".closing-link",
    ".quiz-container", ".vs", ".vs h2", ".vs-side"
  ];

  const attachReveal = root => {
    root.querySelectorAll(revealTargets.join(",")).forEach(element => {
      if (element.dataset.revealReady) return;
      element.dataset.revealReady = "true";
      if (!element.matches(".hero h1")) element.classList.add("scroll-reveal");
      revealObserver.observe(element);
    });
  };

  attachReveal(document);
  const contentObserver = new MutationObserver(() => attachReveal(document));
  contentObserver.observe(document.body, { childList: true, subtree: true });
  draw();
      } else {
        entry.target.classList.remove("in");
      }
    });
  }, { threshold: .2 });
  revealObserver.observe(vs);

  // Replay reveals whenever elements re-enter the viewport.
  const revealTargets = [
    ".trust-strip > div", ".section-heading", ".step-card",
    ".ai-heading", ".ai-form", ".closing-section > div",
    ".closing-link", ".product-card", ".quiz-container"
  ];
  const attachReveal = root => {
    root.querySelectorAll(revealTargets.join(",")).forEach(element => {
      if (element.dataset.revealReady) return;
      element.dataset.revealReady = "true";
      element.classList.add("scroll-reveal");
      revealObserver.observe(element);
    });
  };
  attachReveal(document);
  const productObserver = new MutationObserver(() => attachReveal(grid || document));
  if (grid) productObserver.observe(grid, { childList: true });
  draw();
})();
