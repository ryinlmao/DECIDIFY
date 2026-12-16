
import os
import json
import time

from flask import Flask, jsonify, request
from flask_cors import CORS
from google import genai
from google.genai import types

app = Flask(__name__)

CORS(app, origins=[
    "https://ryinlmao.github.io"
])

MODEL_NAME = "gemini-3.8-flash"


@app.route("/")
def home():
    return jsonify({
        "project": "DECIDIFY",
        "message": "Backend is running successfully!",
        "status": "online"
    })


@app.route("/api/health")
def health():
    return jsonify({"status": "healthy"})


def generate_with_retry(client, contents, config):
    for attempt in range(3):
        try:
            return client.models.generate_content(
                model=MODEL_NAME,
                contents=contents,
                config=config
            )

        except Exception as error:
            error_message = str(error)

            if (
                "503" not in error_message
                and "UNAVAILABLE" not in error_message
            ):
                raise

            if attempt == 2:
                raise

            wait_time = 2 ** (attempt + 1)
            print(f"Gemini retrying in {wait_time} seconds...")
            time.sleep(wait_time)


@app.route("/api/evaluate", methods=["POST"])
def evaluate_product():

    api_key = os.environ.get("GEMINI_API_KEY")

    if not api_key:
        return jsonify({
            "error": "Gemini API key is not configured."
        }), 500

    data = request.get_json(silent=True) or {}

    product_name = data.get("product_name", "").strip()
    budget = data.get("budget", "Not specified")
    usage = data.get("usage", "General use")

    if not product_name:
        return jsonify({
            "error": "Please provide a product name."
        }), 400

    if len(product_name) > 150:
        return jsonify({
            "error": "Product name is too long."
        }), 400

    try:
        client = genai.Client(api_key=api_key)

        # STEP 1: Research current product information

        research_prompt = f"""
You are the research assistant for DECIDIFY.

Research this product using Google Search:

Product: {product_name}
User budget: {budget}
Intended usage: {usage}

Find reliable, current information about:

1. Official product specifications.
2. Release date and availability.
3. Current Indian pricing, if available.
4. Performance and hardware.
5. Display, camera and battery details.
6. Known limitations and common issues.
7. Official manufacturer information.

IMPORTANT RULES:

- Prioritise official manufacturer websites.
- Use reputable technology publications when necessary.
- Never invent specifications, prices or release dates.
- Distinguish confirmed facts from rumours and estimates.
- If information cannot be verified, explicitly say unknown.
- Do not assume a product is unreleased just because
  information is missing.
- Do not confuse different generations or variants.

Return a clear research summary with source URLs where available.
"""

        research_response = generate_with_retry(
            client,
            research_prompt,
            types.GenerateContentConfig(
                tools=[
                    types.Tool(
                        google_search=types.GoogleSearch()
                    )
                ]
            )
        )

        research_data = research_response.text or ""

        if not research_data.strip():
            raise ValueError("Product research returned an empty response.")

        print("Product research completed.")

        # STEP 2: Generate structured evaluation

        evaluation_prompt = f"""
You are DECIDIFY, an honest technology product evaluator.

Evaluate the product using the research provided below.

PRODUCT:
{product_name}

USER BUDGET:
{budget}

INTENDED USAGE:
{usage}

CURRENT PRODUCT RESEARCH:
{research_data}

STRICT ACCURACY RULES:

1. Treat the research above as your primary source of facts.
2. Never invent specifications, prices, benchmarks or ratings.
3. Never describe a released product as unreleased.
4. Do not mix specifications from different models or variants.
5. Clearly identify information that is unknown or unverified.
6. If Indian pricing is unavailable, say so.
7. Consider the user's budget and intended usage.
8. Give balanced advantages and disadvantages.
9. Do not make unsupported claims about product quality.
10. If research is insufficient, clearly explain the limitations.
11. Never pretend that an estimate is an official specification.

Write a practical and balanced buying recommendation.
"""

        response = generate_with_retry(
            client,
            evaluation_prompt,
            types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema={
                    "type": "OBJECT",
                    "properties": {
                        "product_name": {"type": "STRING"},
                        "overall_verdict": {"type": "STRING"},
                        "performance": {"type": "STRING"},
                        "camera": {"type": "STRING"},
                        "battery": {"type": "STRING"},
                        "display": {"type": "STRING"},
                        "value_for_money": {"type": "STRING"},
                        "pros": {
                            "type": "ARRAY",
                            "items": {"type": "STRING"}
                        },
                        "cons": {
                            "type": "ARRAY",
                            "items": {"type": "STRING"}
                        },
                        "recommendation": {"type": "STRING"},
                        "information_limitations": {"type": "STRING"}
                    },
                    "required": [
                        "product_name",
                        "overall_verdict",
                        "performance",
                        "camera",
                        "battery",
                        "display",
                        "value_for_money",
                        "pros",
                        "cons",
                        "recommendation",
                        "information_limitations"
                    ]
                }
            )
        )

        result = json.loads(response.text)

        print("Product evaluation completed.")

        return jsonify({
            "success": True,
            "evaluation": result
        })

    except Exception as error:
        import traceback

        print("Gemini error:", repr(error))
        traceback.print_exc()

        return jsonify({
            "error": "Unable to evaluate this product right now. Please try again."
        }), 500


if __name__ == "__main__":
    app.run(debug=True, port=5000)
