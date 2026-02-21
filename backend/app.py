import os
import pandas as pd
from flask import Flask, request, jsonify
import pickle
import numpy as np
import json
import requests
from flask_cors import CORS
import warnings

# ==========================
# Suppress sklearn version warnings
# ==========================
warnings.filterwarnings("ignore", category=UserWarning, module='sklearn')

# ==========================
# App setup
# ==========================
app = Flask(__name__)
CORS(app)  # allow all origins
FEEDBACK_FILE="feedback.csv"
@app.route("/submit_feedback", methods=["POST"])
def submit_feedback():
    data = request.json
    if not data or not data.get("comments"):
        return jsonify({"error": "Invalid data"}), 400

    entry = pd.DataFrame([{
        "farmer_name": data.get("farmer_name", "Anonymous"),
        "crop": data.get("crop", ""),
        "rating": data.get("rating", 0),
        "comments": data.get("comments", ""),
        "feedback_type": data.get("feedback_type", "correct"),
        "farmer_choice_crop": data.get("farmer_choice_crop", "")
    }])

    if os.path.exists(FEEDBACK_FILE):
        old = pd.read_csv(FEEDBACK_FILE)
        entry = pd.concat([old, entry], ignore_index=True)

    entry.to_csv(FEEDBACK_FILE, index=False)
    return jsonify({"status": "success"})

@app.route("/feedback_stats", methods=["GET"])
def feedback_stats():
    if not os.path.exists(FEEDBACK_FILE):
        return jsonify({"message": "No feedback available yet"})

    df = pd.read_csv(FEEDBACK_FILE)
    if df.empty:
        return jsonify({"message": "No feedback available yet"})

    return jsonify({
        "total_feedback": int(len(df)),
        "avg_rating": round(df["rating"].astype(float).mean(), 2),
        "correct_recommendations": int((df["feedback_type"] == "correct").sum()),
        "wrong_recommendations": int((df["feedback_type"] == "wrong").sum()),
        "top_crops_requested": df["farmer_choice_crop"].value_counts().head(3).to_dict()
    })

# ==========================
# Load model & data
# ==========================
model = pickle.load(open("crop_model.pkl", "rb"))

with open("crop_plans.json", "r", encoding="utf-8") as f:
    crop_plans = json.load(f)

# Soil data
pincode_data = pd.read_csv("indian_soil_dataset.csv")
pincode_data.columns = pincode_data.columns.str.lower().str.strip()
pincode_data["pincode"] = pincode_data["pincode"].astype(str).str.strip()

# Market price data
prices_df = pd.read_csv("agmarknet_prices.csv")
prices_df.columns = prices_df.columns.str.strip().str.lower()
if "price date" in prices_df.columns:
    prices_df["price date"] = pd.to_datetime(prices_df["price date"], format="%d-%m-%Y", errors="coerce")
else:
    print("Warning: 'price date' column not found!")

# ==========================
# Helper functions
# ==========================
def estimate_yield(N, P, K, temp, hum, rain):
    base_yield = 2000
    score = (N + P + K)/300 + (temp/30) + (hum/100) + (rain/200)
    return max(1000, base_yield * score)

def get_market_price(crop_name, state):
    try:
        crop_df = prices_df[
            (prices_df["commodity"].str.lower() == crop_name.lower()) &
            (prices_df["state"].str.lower() == state.lower())
        ]
        if not crop_df.empty:
            latest_row = crop_df.sort_values("price date", ascending=False).iloc[0]
            return float(str(latest_row["modal price"]).replace(",", ""))
        else:
            return 2000
    except Exception as e:
        print("Error reading Agmarknet_prices.csv:", e)
        return 2000

def fetch_weather_api(city, state):
    try:
        API_KEY = "YOUR_WEATHER_API_KEY"  # Replace with your key
        URL = f"http://api.openweathermap.org/data/2.5/weather?q={city},{state},IN&appid={API_KEY}&units=metric"
        resp = requests.get(URL, timeout=5)
        if resp.status_code == 200:
            data = resp.json()
            temp = data["main"]["temp"]
            humidity = data["main"]["humidity"]
            rainfall = data.get("rain", {}).get("1h", 0) * 10  # Approx mm
            return {"temperature": temp, "humidity": humidity, "rainfall": rainfall}
        else:
            return {"temperature": 28, "humidity": 65, "rainfall": 100}
    except Exception as e:
        print("Weather API error:", e)
        return {"temperature": 28, "humidity": 65, "rainfall": 100}

# ==========================
# Routes
# ==========================
@app.route("/")
def home():
    return "Crop Recommendation API is running!"

# ---------- PREDICT TOP CROPS ----------
@app.route("/predict_top_crops", methods=["POST", "OPTIONS"])
def predict_top_crops():
    if request.method == "OPTIONS":
        return '', 200  # CORS preflight
    try:
        data = request.json
        if not data:
            return jsonify({"error": "No data received"}), 400

        # Inputs
        pincode = str(data.get("pincode", "")).strip()
        city = str(data.get("city", "")).strip() or "Unknown"
        state = str(data.get("state", "")).strip() or "Unknown"
        N = float(data.get("N") or 0)
        P = float(data.get("P") or 0)
        K = float(data.get("K") or 0)
        ph = float(data.get("ph") or 6.5)
        rainfall_input = float(data.get("rainfall") or 0)
        input_cost = float(data.get("input_cost") or 30000)

        # Soil lookup (fallback to averages)
        match = pincode_data[pincode_data["pincode"] == pincode]
        if not match.empty:
            row = match.iloc[0]
            N = N or row["n"]
            P = P or row["p"]
            K = K or row["k"]
            ph = ph or row["ph"]
        else:
            N = N or pincode_data["n"].mean()
            P = P or pincode_data["p"].mean()
            K = K or pincode_data["k"].mean()
            ph = ph or pincode_data["ph"].mean()

        # Weather
        weather = fetch_weather_api(city, state)
        temperature = weather["temperature"]
        humidity = weather["humidity"]
        rainfall = rainfall_input or weather["rainfall"]

        # Model prediction
        features = np.array([[N, P, K, temperature, humidity, ph, rainfall]])
        if hasattr(model, "predict_proba"):
            predictions = model.predict_proba(features)[0]
        else:
            pred_class = model.predict(features)[0]
            predictions = [1 if c == pred_class else 0 for c in model.classes_]

        crop_classes = model.classes_
        crop_scores = list(zip(crop_classes, predictions))
        top_crops = sorted(crop_scores, key=lambda x: x[1], reverse=True)[:4]

        # Prepare result
        result = []
        for crop_name, score in top_crops:
            crop_name_lower = str(crop_name).lower()
            market_price = get_market_price(crop_name_lower, state)
            yield_est = estimate_yield(N, P, K, temperature, humidity, rainfall)
            price_per_kg = market_price / 100.0
            profit = (yield_est * price_per_kg) - input_cost
            result.append({
                "crop": crop_name_lower,
                "predicted_score": round(score, 2),
                "yield_estimate_kg_per_ha": round(yield_est,2),
                "market_price_rs_per_qtl": market_price,
                "estimated_profit_rs_per_ha": round(profit,2)
            })

        return jsonify({
            "weather": {
                "temperature": round(temperature,1),
                "humidity": round(humidity,1),
                "rainfall": round(rainfall,1)
            },
            "top_crops": result
        })
    except Exception as e:
        return jsonify({"error": str(e), "debug_data": data}), 500

# ---------- CROP PLAN ----------
@app.route("/get_crop_plan", methods=["POST", "OPTIONS"])
def get_crop_plan():
    if request.method == "OPTIONS":
        return '', 200  # CORS preflight
    try:
        data = request.json
        crop_name = str(data.get("crop", "")).lower()
        if crop_name not in crop_plans:
            return jsonify({"error": "Crop plan not found"}), 404
        return jsonify({"crop": crop_name, "plan": crop_plans[crop_name]})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# ==========================
if __name__ == "__main__":
    app.run(debug=True)
