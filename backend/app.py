
import os
import json
import time
import traceback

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


def generate_with_retry(client, prompt, config):

    for attempt in range(3):
        try:
            return client.models.generate_content(
                model=MODEL_NAME,
                contents=prompt,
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

            print(
                f"Gemini temporarily unavailable. "
                f"Retrying in {wait_time} seconds..."
            )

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

        prompt = f"""
You are DECIDIFY, an honest and careful technology
product evaluator.

Your task is to help users make informed purchasing
decisions.

PRODUCT:
{product_name}

USER BUDGET:
{budget}

INTENDED USAGE:
{usage}

IMPORTANT ACCURACY RULES:

1. Never invent product specifications, prices,
   benchmarks, ratings or release dates.

2. Never confuse different product generations,
   variants or configurations.

3. Do not describe a released product as unreleased.

4. Use your existing knowledge carefully.
   If you are unsure about a fact, say it is unverified.

5. Never present rumours or predictions as confirmed facts.

6. Do not claim to have checked live prices or
   current availability.

7. Consider the user's budget and intended usage.

8. Explain genuine advantages and disadvantages.

9. If a specification is unknown, clearly state that
   it could not be verified.

10. Do not automatically recommend the product.
    Give an honest buying recommendation.

11. If information may be outdated, disclose that limitation.

EVALUATION REQUIREMENTS:

- Product identity and general information.
- Performance and suitability.
- Display quality.
- Camera quality, if applicable.
- Battery life, if applicable.
- Value for money.
- Advantages and disadvantages.
- Final buying recommendation.

Keep the language simple, clear and useful.

Return a balanced evaluation in the requested
JSON structure.
"""

        response = generate_with_retry(
            client,
            prompt,
            types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema={
                    "type": "OBJECT",
                    "properties": {
                        "product_name": {
                            "type": "STRING"
                        },
                        "overall_verdict": {
                            "type": "STRING"
                        },
                        "performance": {
                            "type": "STRING"
                        },
                        "camera": {
                            "type": "STRING"
                        },
                        "battery": {
                            "type": "STRING"
                        },
                        "display": {
                            "type": "STRING"
                        },
                        "value_for_money": {
                            "type": "STRING"
                        },
                        "pros": {
                            "type": "ARRAY",
                            "items": {
                                "type": "STRING"
                            }
                        },
                        "cons": {
                            "type": "ARRAY",
                            "items": {
                                "type": "STRING"
                            }
                        },
                        "recommendation": {
                            "type": "STRING"
                        },
                        "information_limitations": {
                            "type": "STRING"
                        }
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

        if not response.text:
            raise ValueError("Gemini returned an empty response.")

        result = json.loads(response.text)

        print("DECIDIFY evaluation completed successfully.")

        return jsonify({
            "success": True,
            "evaluation": result
        })

    except Exception as error:

        error_message = str(error)

        print("Gemini error:", repr(error))
        traceback.print_exc()

        if "429" in error_message or "RESOURCE_EXHAUSTED" in error_message:
            return jsonify({
                "error": "Gemini API quota exceeded. Please try again later."
            }), 429

        return jsonify({
            "error": "Unable to evaluate this product right now. Please try again."
        }), 500


if __name__ == "__main__":
    app.run(debug=True, port=5000)
