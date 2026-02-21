import React, { useState } from "react";
import "./CropPlanPage.css";

const stageOrder = [
  "land_preparation",
  "seed_selection_and_sowing",
  "irrigation_and_fertilization",
  "weed_and_pest_management",
  "growth_monitoring",
  "harvesting",
];

const TopCropsWithPlan = ({ weather, top_crops }) => {
  const [expandedCrop, setExpandedCrop] = useState(null);
  const [cropPlans, setCropPlans] = useState({}); // store fetched plans

  const toggleExpand = async (cropName) => {
    if (expandedCrop === cropName) {
      setExpandedCrop(null); // collapse if already expanded
      return;
    }

    // If plan already fetched, just expand
    if (!cropPlans[cropName]) {
      try {
        const res = await fetch("http://localhost:5000/get_crop_plan", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ crop: cropName }),
        });
        const data = await res.json();
        setCropPlans((prev) => ({ ...prev, [cropName]: data.plan || {} }));
      } catch (err) {
        console.error(err);
        setCropPlans((prev) => ({ ...prev, [cropName]: null }));
      }
    }

    setExpandedCrop(cropName);
  };

  return (
    <div className="topcrops-wrapper">
      <h1>Top 4 Crop Recommendations</h1>

      {weather && (
        <div className="weather-info">
          <p>Temperature: {weather.temperature}°C</p>
          <p>Humidity: {weather.humidity}%</p>
          <p>Rainfall: {weather.rainfall} mm</p>
        </div>
      )}

      <div className="topcrops-grid">
        {top_crops.map((crop, idx) => {
          const plan = cropPlans[crop.crop];
          const isExpanded = expandedCrop === crop.crop;

          return (
            <div key={idx} className="crop-card">
              <div
                className="crop-summary clickable"
                onClick={() => toggleExpand(crop.crop)}
              >
                <h2>{crop.crop.toUpperCase()}</h2>
                <p><strong>Predicted Score:</strong> {crop.predicted_score}</p>
                <p><strong>Yield (kg/ha):</strong> {crop.yield_estimate_kg_per_ha}</p>
                <p><strong>Market Price (Rs/qtl):</strong> {crop.market_price_rs_per_qtl}</p>
                <p><strong>Estimated Profit (Rs/ha):</strong> {crop.estimated_profit_rs_per_ha}</p>
              </div>

              {isExpanded && plan && (
                <div className="crop-plan">
                  <h3>Crop Plan Stages</h3>
                  {stageOrder.map((stage) =>
                    plan[stage] ? (
                      <div key={stage} className="stage-card">
                        <h4>{stage.replace(/_/g, " ").toUpperCase()}</h4>
                        <ul>
                          {plan[stage].map((step, idx) => (
                            <li key={idx}>{step}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TopCropsWithPlan;
