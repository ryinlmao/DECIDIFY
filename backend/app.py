
from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)

CORS(app, origins=[
    "https://ryinlmao.github.io"
])

@app.route("/")
def home():
    return jsonify({
        "project": "DECIDIFY",
        "message": "Backend is running successfully!",
        "status": "online"
    })

@app.route("/api/health")
def health():
    return jsonify({
        "status": "healthy"
    })

if __name__ == "__main__":
    app.run(debug=True, port=5000)
