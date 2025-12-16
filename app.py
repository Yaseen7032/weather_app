from flask import Flask, render_template, request, jsonify
import requests
import os
from datetime import datetime, timezone

app = Flask(__name__)

API_KEY = "5aa5c139a820702b7e3fb39a2b11e942"

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/weather")
def weather():
    city = request.args.get("city")

    if not city:
        return jsonify({"error": "City not provided"})

    url = (
        "https://api.openweathermap.org/data/2.5/weather"
        f"?q={city}&appid={API_KEY}&units=metric"
    )

    response = requests.get(url)
    data = response.json()

    if data.get("cod") != 200:
        return jsonify({"error": "City not found"})

    return jsonify({
    "city": data["name"],
    "temp": round(data["main"]["temp"]),
    "feels": round(data["main"]["feels_like"]),
    "condition": data["weather"][0]["description"],
    "humidity": data["main"]["humidity"],
    "wind": round(data["wind"]["speed"] * 3.6, 1),  # km/h
    "updated": data["dt"],
    "sunrise": data["sys"]["sunrise"],
    "sunset": data["sys"]["sunset"],
    "timezone": data["timezone"]
})




if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)))
