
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
You are DECIDIFY, an honest technology product evaluator.

Evaluate this product:
Product: {product_name}
User budget: {budget}
Intended usage: {usage}

Instructions:
1. Evaluate its suitability for the user's needs.
2. Never invent specifications, prices, benchmarks or ratings.
3. If information is uncertain, clearly say so.
4. Do not claim to have checked live Amazon prices.
5. Explain important advantages and disadvantages.
6. Give practical buying advice.
7. Keep the language simple and useful.

Return a balanced evaluation.
"""

        for attempt in range(3):
            try:
                response = client.models.generate_content(
                    model=MODEL_NAME,
                    contents=prompt,
                    config=types.GenerateContentConfig(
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
                break

            except Exception as error:
                error_message = str(error)

                if "503" not in error_message and "UNAVAILABLE" not in error_message:
                    raise

                if attempt == 2:
                    raise

                wait_time = 2 ** (attempt + 1)
                print(f"Gemini retrying in {wait_time} seconds...")
                time.sleep(wait_time)

        result = json.loads(response.text)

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
