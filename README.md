# DECIDIFY
### Choose Smarter. Choose Better.

An AI-powered product evaluation platform built to make online shopping decisions easier.

## About

DECIDIFY is a project focused on helping users understand whether a product is worth buying. It uses available product information and AI-based analysis to provide a clearer picture of a product's strengths, weaknesses and overall value.

## Features

- Product information extraction from shopping links.
- AI-powered product evaluation.
- Budget and usage-based recommendations.
- Advantages and disadvantages breakdown.
- Overall buying verdict.

## How It Works

1. Enter a product name or paste a supported shopping link.
2. DECIDIFY retrieves the available product information.
3. The information is sent to the AI model for evaluation.
4. The results are displayed in a structured report.

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML | Website structure |
| CSS | Styling and layout |
| JavaScript | Frontend functionality |
| Python | Backend development |
| Flask | API and server |
| Google Gemini | AI product evaluation |
| BeautifulSoup | Product information extraction |

## Project Structure

```text
DECIDIFY/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── backend/
    ├── app.py
    └── requirements.txt
```

## Live Demo

Website: https://ryinlmao.github.io/DECIDIFY/

Backend: https://decidify-backend.onrender.com/

## Current Status

DECIDIFY is actively being developed. Amazon product extraction and AI evaluation are being integrated. Support for additional shopping platforms is still being improved.

## Future Plans

- Improve product extraction across shopping platforms.
- Add product comparison.
- Improve evaluation accuracy.
- Introduce a product history feature.
- Refine the user interface.

## Disclaimer

DECIDIFY is an independent student project. Product information and AI-generated recommendations may contain inaccuracies. Always verify important product details before purchasing.

---

**DECIDIFY — Choose Smarter. Choose Better.**

## Find My Match and Comparison
The quiz scores each product in a category: 50% budget fit and 50% your priority (rating or price). Head to head compares rating and price. The catalogue uses sample data.

## Architecture
```mermaid
flowchart LR
  A[Browser: GitHub Pages] -->|product, budget, usage| B[Flask API on Render]
  B -->|API key stays here| C[OpenRouter AI model]
  C --> B --> A
```

## Screenshot
![DECIDIFY home](screenshots/home.png)
