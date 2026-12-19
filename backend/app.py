import os
import json
import requests

from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)

CORS(app, origins=[
    "https://ryinlmao.github.io"
])

OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"
MODEL_NAME = "openrouter/free"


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


from urllib.parse import urlparse
import requests
from bs4 import BeautifulSoup


@app.route("/api/extract", methods=["POST"])
def extract_product():

    data = request.get_json(silent=True) or {}
    product_url = data.get("url", "").strip()

    if not product_url:
        return jsonify({"error": "Please provide a product URL."}), 400

    parsed = urlparse(product_url)
    hostname = (parsed.hostname or "").lower()

    allowed_domains = [
        "amazon.in", "www.amazon.in",
        "amazon.com", "www.amazon.com",
        "flipkart.com", "www.flipkart.com"
    ]

    if not any(
        hostname == domain or hostname.endswith("." + domain)
        for domain in allowed_domains
    ):
        return jsonify({
            "error": "Currently, only Amazon and Flipkart links are supported."
        }), 400

    if parsed.scheme != "https":
        return jsonify({"error": "Please use a secure HTTPS product link."}), 400

    try:
        response = requests.get(
            product_url,
            headers={
                "User-Agent": (
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                    "AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36"
                )
            },
            timeout=15,
            allow_redirects=True
        )

        response.raise_for_status()

        final_host = (urlparse(response.url).hostname or "").lower()

        if not any(
            final_host == domain or final_host.endswith("." + domain)
            for domain in allowed_domains
        ):
            return jsonify({
                "error": "The product link redirected to an unsupported website."
            }), 400

        soup = BeautifulSoup(response.text, "html.parser")

        def get_meta(*selectors):
            for selector in selectors:
                tag = soup.select_one(selector)
                if tag:
                    value = tag.get("content") or tag.get_text(" ", strip=True)
                    if value:
                        return value.strip()
            return ""

        product_name = get_meta(
            'meta[property="og:title"]',
            'meta[name="title"]',
            '#productTitle'
        )

        product_image = get_meta(
            'meta[property="og:image"]'
        )

        product_price = get_meta(
            'meta[property="product:price:amount"]',
            'meta[property="og:price:amount"]',
            '.a-price .a-offscreen'
        )

        description = get_meta(
            'meta[property="og:description"]',
            'meta[name="description"]'
        )

        if not product_name:
            return jsonify({
                "error": "We couldn't read this product page. The store may be blocking automated access. Try another link or enter the product name manually."
            }), 422

        return jsonify({
            "success": True,
            "product": {
                "name": product_name,
                "price": product_price or "Not available",
                "image": product_image,
                "description": description,
                "url": response.url
            }
        })

    except requests.exceptions.Timeout:
        return jsonify({
            "error": "The product website took too long to respond."
        }), 504

    
    except requests.exceptions.RequestException as error:
        upstream_status = getattr(
            getattr(error, "response", None),
            "status_code",
            None
        )

        app.logger.exception(
            "Flipkart product extraction request failed"
        )

        return jsonify({
            "error": "Unable to access the product website.",
            "upstream_status": upstream_status,
            "details": str(error)[:300]
        }), 502


    except Exception:
        app.logger.exception("Product extraction failed")
        return jsonify({
            "error": "Something went wrong while extracting product information."
        }), 500

@app.route("/api/evaluate", methods=["POST"])
def evaluate_product():

    api_key = os.environ.get("OPENROUTER_API_KEY")

    if not api_key:
        return jsonify({
            "error": "OpenRouter API key is not configured."
        }), 500

    data = request.get_json(silent=True) or {}

    product_name = data.get("product_name", "").strip()
    budget = data.get("budget", "Not specified")
    usage = data.get("usage", "General use")

    product_description = data.get("product_description", "")
    extracted_price = data.get("extracted_price", "Not available")
    product_url = data.get("product_url", "")

    if not product_name:
        return jsonify({
            "error": "Please provide a product name."
        }), 400

    if len(product_name) > 150:
        return jsonify({
            "error": "Product name is too long."
        }), 400

    prompt = f"""
You are DECIDIFY, an honest and careful technology
product evaluator.

Help users make informed purchasing decisions.

PRODUCT: {product_name}
PRODUCT DESCRIPTION: {product_description}
EXTRACTED STORE PRICE: {extracted_price}
PRODUCT URL: {product_url}
USER BUDGET: {budget}
INTENDED USAGE: {usage}

ACCURACY RULES:

1. Never invent product specifications, prices, benchmarks,
   ratings or release dates.
2. Never confuse different product generations or variants.
3. Do not describe a released product as unreleased.
4. If you are unsure about a fact, say it is unverified.
5. Never present rumours as confirmed facts.
6. Do not claim to have checked live prices or availability.
7. Consider the user's budget and intended usage.
8. Explain genuine advantages and disadvantages.
9. Clearly state when a specification cannot be verified.
10. Give an honest recommendation, not an automatic approval.
11. Disclose when information may be outdated.

Evaluate:
- Product identity and general information
- Performance and suitability
- Display quality
- Camera quality, if applicable
- Battery life, if applicable
- Value for money
- Advantages and disadvantages
- Final buying recommendation

Keep the language simple, clear and useful.

Return ONLY valid JSON. Do not use Markdown or code fences.

The JSON must contain these fields:
- product_name: string
- overall_verdict: string
- performance: string
- camera: string
- battery: string
- display: string
- value_for_money: string
- pros: array of strings
- cons: array of strings
- recommendation: string
- information_limitations: string
"""

    try:
        response = requests.post(
            OPENROUTER_URL,
            headers={
                "Authorization": f"Bearer {api_key}",
                "Content-Type": "application/json",
                "HTTP-Referer": "https://ryinlmao.github.io/DECIDIFY/",
                "X-OpenRouter-Title": "DECIDIFY"
            },
            json={
                "model": MODEL_NAME,
                "messages": [
                    {
                        "role": "user",
                        "content": prompt
                    }
                ],
                "temperature": 0.3,
                "max_tokens": 1500
            },
            timeout=90
        )

        response.raise_for_status()

        response_data = response.json()

        result_text = response_data["choices"][0]["message"]["content"]

        if isinstance(result_text, list):
            result_text = "".join(
                item.get("text", "")
                for item in result_text
                if isinstance(item, dict)
            )

        if not result_text:
            raise ValueError("OpenRouter returned an empty response.")

        result_text = result_text.strip()

        if result_text.startswith("```"):
            result_text = result_text.split("\n", 1)[-1]
            result_text = result_text.rsplit("```", 1)[0].strip()

        result = json.loads(result_text)

        required_fields = [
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

        for field in required_fields:
            if field not in result:
                raise ValueError(f"Missing response field: {field}")

        print("DECIDIFY OpenRouter evaluation completed successfully.")

        return jsonify({
            "success": True,
            "evaluation": result
        })

    except requests.exceptions.Timeout:
        return jsonify({
            "error": "OpenRouter took too long to respond. Please try again."
        }), 504

    except requests.exceptions.HTTPError as error:
        status = error.response.status_code if error.response is not None else 502

        print("OpenRouter HTTP error:", str(error))

        return jsonify({
            "error": "OpenRouter request failed. Check your API key, model availability and account limits.",
            "upstream_status": status
        }), 502

    except Exception as error:
        app.logger.exception("DECIDIFY evaluation failed")

        return jsonify({
            "error": "Unable to evaluate this product right now. Please try again."
        }), 500    if not product_name:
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
PRODUCT:
{product_name}

PRODUCT DESCRIPTION:
{product_description}

EXTRACTED STORE PRICE:
{extracted_price}

PRODUCT URL:
{product_url}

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
