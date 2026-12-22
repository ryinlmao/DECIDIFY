
// =================================
// DECIDIFY FIND MY MATCH QUIZ
// =================================

(function () {
  const products = window.products || [];

  const quizQuestions = [
    {
      question: "What are you looking for?",
      options: [
        { label: "Smartphone", value: "Smartphones" },
        { label: "Laptop", value: "Laptops" },
        { label: "Headphones", value: "Headphones" }
      ]
    },
    {
      question: "What matters most to you?",
      options: [
        { label: "Performance", value: "performance" },
        { label: "Camera and display", value: "camera" },
        { label: "Battery life", value: "battery" },
        { label: "Value for money", value: "value" }
      ]
    },
    {
      question: "What is your budget?",
      options: [
        { label: "Under ₹25,000", value: 25000 },
        { label: "₹25,000 - ₹50,000", value: 50000 },
        { label: "₹50,000 - ₹75,000", value: 75000 },
        { label: "₹75,000 and above", value: Infinity }
      ]
    }
  ];

  let currentQuestion = 0;
  let answers = [];

  // QUIZ STYLES
  function addQuizStyles() {
    if (document.getElementById("decidifyQuizStyles")) return;

    const style = document.createElement("style");
    style.id = "decidifyQuizStyles";

    style.textContent = `
      .match-quiz-section {
        width: min(1160px, calc(100% - 64px));
        margin: 0 auto;
        padding: 100px 0;
        border-top: 1px solid var(--line);
      }

      .match-quiz-section .section-heading {
        display: block;
        margin-bottom: 35px;
      }

      .match-quiz-section .section-heading h2 {
        margin: 15px 0 10px;
        font-family: var(--display);
        font-size: clamp(38px, 4.5vw, 54px);
        line-height: 1.08;
        letter-spacing: -.055em;
      }

      .match-quiz-section .section-heading h2 span {
        color: var(--accent);
      }

      .match-quiz-section .section-heading p {
        margin: 0;
        color: var(--muted);
        font-size: 12px;
        line-height: 1.8;
      }

      .quiz-container {
        max-width: 760px;
        padding: 30px;
        border: 1px solid var(--line);
        border-radius: 10px;
        background: linear-gradient(145deg, #151a17, #101313);
      }

      .quiz-progress {
        width: 100%;
        height: 4px;
        overflow: hidden;
        border-radius: 10px;
        background: #29302a;
        margin-bottom: 22px;
      }

      .quiz-progress-bar {
        width: 33.33%;
        height: 100%;
        border-radius: 10px;
        background: var(--accent);
        transition: width .35s ease;
      }

      .quiz-question-count {
        margin-bottom: 18px;
        color: var(--accent);
        font-size: 9px;
        font-weight: 700;
        letter-spacing: .15em;
      }

      #quizContent h3,
      .quiz-result h3 {
        margin: 0 0 22px;
        color: var(--text);
        font-family: var(--display);
        font-size: 24px;
        letter-spacing: -.03em;
      }

      .quiz-options {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }

      .quiz-option {
        min-height: 58px;
        padding: 15px 18px;
        border: 1px solid #303a32;
        border-radius: 6px;
        background: #171d19;
        color: #dce2da;
        text-align: left;
        font-size: 12px;
        font-weight: 600;
        transition: .2s ease;
      }

      .quiz-option:hover {
        border-color: var(--accent);
        background: #20291b;
        color: var(--accent);
        transform: translateY(-2px);
      }

      .quiz-result > p {
        margin: -10px 0 25px;
        color: var(--muted);
        font-size: 12px;
        line-height: 1.7;
      }

      .quiz-recommendations {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 12px;
      }

      .quiz-product-card {
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
        padding: 18px;
        border: 1px solid #303a32;
        border-radius: 7px;
        background: #111613;
        transition: .2s ease;
      }

      .quiz-product-card:hover {
        border-color: var(--accent);
        transform: translateY(-3px);
      }

      .quiz-rank {
        color: var(--accent);
        font-size: 10px;
        font-weight: 700;
        letter-spacing: .12em;
      }

      .quiz-product-card h4 {
        min-height: 38px;
        margin: 0;
        color: var(--text);
        font-family: var(--display);
        font-size: 14px;
      }

      .quiz-product-card p {
        margin: 0;
        color: var(--muted);
        font-size: 9px;
        text-transform: uppercase;
        letter-spacing: .1em;
      }

      .quiz-product-card strong {
        color: var(--accent);
        font-family: var(--display);
        font-size: 17px;
      }

      .quiz-product-card > span:last-child {
        color: #b7c09e;
        font-size: 10px;
      }

      .quiz-disclaimer {
        margin-top: 20px !important;
        font-size: 10px !important;
      }

      .quiz-restart {
        margin-top: 22px;
        padding: 12px 18px;
        border: 1px solid #48543d;
        border-radius: 5px;
        background: transparent;
        color: var(--accent);
        font-size: 11px;
        font-weight: 700;
        transition: .2s ease;
      }

      .quiz-restart:hover {
        background: var(--accent);
        color: #11150b;
      }

      @media (max-width: 650px) {
        .match-quiz-section {
          width: calc(100% - 36px);
          padding: 70px 0;
        }

        .quiz-container {
          padding: 20px;
        }

        .quiz-options {
          grid-template-columns: 1fr;
        }

        .quiz-recommendations {
          grid-template-columns: 1fr;
        }

        .quiz-product-card h4 {
          min-height: 0;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function createQuiz() {
    const exploreSection = document.getElementById("explore");

    if (!exploreSection || document.getElementById("matchQuiz")) return;

    const quizSection = document.createElement("section");
    quizSection.id = "matchQuiz";
    quizSection.className = "match-quiz-section";

    quizSection.innerHTML = `
      <div class="section-heading">
        <div>
          <div class="eyebrow">PERSONALISED PICKS</div>
          <h2>Find your <span>perfect match.</span></h2>
          <p>Answer a few quick questions and find products that fit your needs.</p>
        </div>
      </div>

      <div class="quiz-container">
        <div class="quiz-progress">
          <div class="quiz-progress-bar" id="quizProgressBar"></div>
        </div>

        <div class="quiz-question-count" id="quizQuestionCount"></div>

        <div id="quizContent"></div>

        <div class="quiz-result hidden" id="quizResult"></div>

        <button class="quiz-restart hidden" id="quizRestart" type="button">
          Start again ↗
        </button>
      </div>
    `;

    exploreSection.parentNode.insertBefore(quizSection, exploreSection);

    document.getElementById("quizRestart")
      .addEventListener("click", restartQuiz);

    renderQuestion();
  }

  function renderQuestion() {
    const content = document.getElementById("quizContent");
    const progress = document.getElementById("quizProgressBar");
    const count = document.getElementById("quizQuestionCount");

    const question = quizQuestions[currentQuestion];

    progress.style.width =
      `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;

    count.textContent =
      `QUESTION ${currentQuestion + 1} OF ${quizQuestions.length}`;

    content.innerHTML = `
      <h3>${question.question}</h3>

      <div class="quiz-options">
        ${question.options.map((option, index) => `
          <button
            class="quiz-option"
            data-index="${index}"
            type="button"
          >
            ${option.label} <span style="float:right;color:var(--accent)">↗</span>
          </button>
        `).join("")}
      </div>
    `;

    content.querySelectorAll(".quiz-option").forEach(button => {
      button.addEventListener("click", () => {
        const selectedOption =
          question.options[Number(button.dataset.index)];

        answers[currentQuestion] = selectedOption.value;

        if (currentQuestion < quizQuestions.length - 1) {
          currentQuestion++;
          renderQuestion();
        } else {
          showResult();
        }
      });
    });
  }

  function getRecommendedProducts() {
    const category = answers[0];
    const priority = answers[1];
    const budget = answers[2];

    let matches = products.filter(product =>
      product.category === category && product.price <= budget
    );

    if (matches.length === 0) {
      matches = products.filter(product =>
        product.category === category
      );
    }

    if (priority === "value") {
      matches.sort((a, b) => a.price - b.price);
    } else {
      matches.sort((a, b) =>
        (Number(b.rating) || 0) - (Number(a.rating) || 0)
      );
    }

    return matches.slice(0, 3);
  }

  function showResult() {
    const content = document.getElementById("quizContent");
    const result = document.getElementById("quizResult");
    const restart = document.getElementById("quizRestart");

    const recommendations = getRecommendedProducts();

    content.classList.add("hidden");
    result.classList.remove("hidden");
    restart.classList.remove("hidden");

    document.getElementById("quizQuestionCount").textContent =
      "YOUR RECOMMENDATIONS";

    if (!recommendations.length) {
      result.innerHTML = `
        <h3>No exact match found.</h3>
        <p>Try adjusting your budget or exploring another category.</p>
      `;
      return;
    }

    result.innerHTML = `
      <h3>Here are your matches.</h3>
      <p>Based on your selected category, priority and budget.</p>

      <div class="quiz-recommendations">
        ${recommendations.map((product, index) => `
          <article class="quiz-product-card">
            <span class="quiz-rank">0${index + 1} / MATCH</span>
            <h4>${product.brand} ${product.name}</h4>
            <p>${product.category}</p>
            <strong>₹${product.price.toLocaleString("en-IN")}</strong>
            <span>
              ${product.rating
                ? `★ ${product.rating}`
                : "Rating unavailable"}
            </span>
          </article>
        `).join("")}
      </div>

      <p class="quiz-disclaimer">
        Suggestions are based on the available sample product data.
        Verify current prices and specifications before purchasing.
      </p>
    `;
  }

  function restartQuiz() {
    currentQuestion = 0;
    answers = [];

    document.getElementById("quizContent").classList.remove("hidden");
    document.getElementById("quizResult").classList.add("hidden");
    document.getElementById("quizRestart").classList.add("hidden");

    renderQuestion();
  }

  function init() {
    if (!Array.isArray(window.products) || window.products.length === 0) {
      console.error("DECIDIFY: Product data is not available.");
      return;
    }

    addQuizStyles();
    createQuiz();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
