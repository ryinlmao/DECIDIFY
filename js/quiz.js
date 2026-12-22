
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

  function createQuiz() {
    const exploreSection = document.getElementById("explore");

    if (!exploreSection || document.getElementById("matchQuiz")) return;

    const quizSection = document.createElement("section");
    quizSection.id = "matchQuiz";
    quizSection.className = "match-quiz-section";

    quizSection.innerHTML = `
      <div class="section-heading">
        <span class="eyebrow">PERSONALISED PICKS</span>
        <h2>Find your <span>perfect match.</span></h2>
        <p>Answer a few quick questions and find products that fit your needs.</p>
      </div>

      <div class="quiz-container">
        <div class="quiz-progress">
          <div class="quiz-progress-bar" id="quizProgressBar"></div>
        </div>

        <div class="quiz-question-count" id="quizQuestionCount"></div>

        <div id="quizContent"></div>

        <div class="quiz-result hidden" id="quizResult"></div>

        <button class="quiz-restart hidden" id="quizRestart">
          Start again
        </button>
      </div>
    `;

    exploreSection.parentNode.insertBefore(quizSection, exploreSection);

    document.getElementById("quizRestart").addEventListener("click", restartQuiz);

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
            ${option.label}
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

    let matches = products.filter(product => {
      return product.category === category &&
        product.price <= budget;
    });

    if (matches.length === 0) {
      matches = products.filter(product =>
        product.category === category
      );
    }

    if (priority === "value") {
      matches.sort((a, b) => a.price - b.price);
    } else if (priority === "performance") {
      matches.sort((a, b) => {
        const ratingA = Number(a.rating) || 0;
        const ratingB = Number(b.rating) || 0;
        return ratingB - ratingA;
      });
    } else {
      matches.sort((a, b) => {
        const ratingA = Number(a.rating) || 0;
        const ratingB = Number(b.rating) || 0;
        return ratingB - ratingA;
      });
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
        <p>Try adjusting your budget or exploring other categories.</p>
      `;
      return;
    }

    result.innerHTML = `
      <h3>Here are your matches.</h3>
      <p>Based on your selected category, priority and budget.</p>

      <div class="quiz-recommendations">
        ${recommendations.map((product, index) => `
          <article class="quiz-product-card">
            <span class="quiz-rank">0${index + 1}</span>

            <h4>${product.brand} ${product.name}</h4>

            <p>${product.category}</p>

            <strong>
              ₹${product.price.toLocaleString("en-IN")}
            </strong>

            <span>
              ${product.rating
                ? `★ ${product.rating}`
                : "Rating unavailable"}
            </span>
          </article>
        `).join("")}
      </div>

      <p class="quiz-disclaimer">
        These suggestions are based on the available sample product data.
        Check current prices and specifications before purchasing.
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
    if (!Array.isArray(window.products)) {
      console.error("DECIDIFY: Product data is not available.");
      return;
    }

    createQuiz();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
