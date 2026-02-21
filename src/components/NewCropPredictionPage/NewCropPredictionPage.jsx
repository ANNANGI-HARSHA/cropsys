import React, { useState } from "react";
import "./NewCropPredictionPage.css";

const STATES = [
  "Andhra Pradesh",
  "Telangana",
  "Tamil Nadu",
  "Karnataka",
  "Kerala",
  "Maharashtra",
  "Punjab",
  "Haryana",
  "Uttar Pradesh",
  "Madhya Pradesh",
];

const NewCropPredictionPage = () => {
  const [formData, setFormData] = useState({
    pincode: "",
    city: "",
    state: "",
    N: "",
    P: "",
    K: "",
    ph: "",
    rainfall: "",
    input_cost: 30000,
  });

  const [topCrops, setTopCrops] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🔹 Predict crops
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSelectedPlan(null);

    try {
      const res = await fetch("http://localhost:5000/predict_top_crops", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      setTopCrops(data.top_crops || []);
      setWeather(data.weather || null);

      // Save to localStorage for dashboard
      if (data.top_crops && data.top_crops.length > 0) {
        const savedPredictions = JSON.parse(localStorage.getItem('cropPredictions') || '[]');
        data.top_crops.forEach(crop => {
          savedPredictions.push({
            crop: crop.crop,
            profit: crop.estimated_profit_rs_per_ha,
            yield: crop.yield_estimate_kg_per_ha,
            date: new Date().toISOString()
          });
        });
        // Keep only last 50 predictions
        if (savedPredictions.length > 50) {
          savedPredictions.splice(0, savedPredictions.length - 50);
        }
        localStorage.setItem('cropPredictions', JSON.stringify(savedPredictions));
      }
    } catch (err) {
      alert("Backend not responding");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Crop plan
  const handleSelectCrop = async (crop) => {
    const res = await fetch("http://localhost:5000/get_crop_plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ crop }),
    });
    const data = await res.json();
    setSelectedPlan(data);
  };

  return (
    <div className="page-wrapper">
      <div className="container">
        <h1>Crop Productivity vs Profit Predictor</h1>

        {/* -------- FORM -------- */}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Pincode</label>
            <input
              type="number"
              name="pincode"
              value={formData.pincode}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>State</label>
            <select name="state" value={formData.state} onChange={handleChange} required>
              <option value="">Select State</option>
              {STATES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Nitrogen (kg/ha)</label>
            <input type="number" name="N" value={formData.N} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Phosphorus (kg/ha)</label>
            <input type="number" name="P" value={formData.P} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Potassium (kg/ha)</label>
            <input type="number" name="K" value={formData.K} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Soil pH (0–14)</label>
            <input
              type="number"
              name="ph"
              min="0"
              max="14"
              step="0.1"
              value={formData.ph}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Rainfall (mm)</label>
            <input
              type="number"
              name="rainfall"
              value={formData.rainfall}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Input Cost (₹ / hectare)</label>
            <input
              type="number"
              name="input_cost"
              value={formData.input_cost}
              onChange={handleChange}
            />
          </div>

          <button type="submit">
            {loading ? "Analyzing..." : "Predict Crops"}
          </button>
        </form>

        {/* -------- WEATHER -------- */}
        {weather && (
          <p className="weather">
            🌡 {weather.temperature}°C | 💧 {weather.humidity}% | 🌧 {weather.rainfall} mm
          </p>
        )}

        {/* -------- TABLE -------- */}
        {topCrops.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>Crop</th>
                <th>Productivity (kg/ha)</th>
                <th>Market Price (₹/qtl)</th>
                <th>Profit (₹/ha)</th>
                <th>Plan</th>
              </tr>
            </thead>
            <tbody>
              {topCrops.map((c) => (
                <tr key={c.crop}>
                  <td>{c.crop}</td>
                  <td>{Math.round(c.yield_estimate_kg_per_ha)}</td>
                  <td>{c.market_price_rs_per_qtl}</td>
                  <td className="profit">
                    ₹ {Math.round(c.estimated_profit_rs_per_ha)}
                  </td>
                  <td>
                    <button onClick={() => handleSelectCrop(c.crop)}>
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* -------- PLAN -------- */}
        {selectedPlan && (
          <div className="plan-box">
            <h2>{selectedPlan.crop} Crop Plan</h2>
            {Object.entries(selectedPlan.plan).map(([stage, steps]) => (
              <div key={stage}>
                <strong>{stage}</strong>
                <ul>
                  {steps.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NewCropPredictionPage;

