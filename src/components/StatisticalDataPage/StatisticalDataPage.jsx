import React, { useState, useEffect, useRef } from "react";
import "./StatisticalDataPage.css";

const cropReports = [
  {
    name: "Rice",
    value: 120,
    description:
      "Rice is the staple food crop of India, grown extensively in the eastern and southern regions.",
  },
  {
    name: "Wheat",
    value: 95,
    description:
      "Wheat is widely cultivated in northern India, especially in Punjab, Haryana, and Uttar Pradesh.",
  },
  {
    name: "Sugarcane",
    value: 80,
    description:
      "Sugarcane is a major cash crop, grown in tropical regions like Maharashtra and Uttar Pradesh.",
  },
  {
    name: "Cotton",
    value: 60,
    description:
      "Cotton is grown in western and southern India, notably in Gujarat and Maharashtra.",
  },
  {
    name: "Maize",
    value: 50,
    description:
      "Maize is grown in several states, used for food, fodder, and industrial purposes.",
  },
];

const worldCropData = [
  { name: "Rice", india: 120, world: 500 },
  { name: "Wheat", india: 95, world: 400 },
  { name: "Sugarcane", india: 80, world: 300 },
  { name: "Cotton", india: 60, world: 200 },
  { name: "Maize", india: 50, world: 250 },
];

const indiaPieColor = "#6ad76aff";
const worldPieColor = "#b2b2b29e";

function getPieSegments(data) {
  const total = data.reduce((sum, crop) => sum + crop.india + crop.world, 0);
  let startAngle = 0;
  return data
    .map((crop) => {
      const indiaAngle = (crop.india / total) * 360;
      const worldAngle = (crop.world / total) * 360;
      const indiaSegment = {
        start: startAngle,
        end: startAngle + indiaAngle,
        color: indiaPieColor,
        label: crop.name + " (India)",
        value: crop.india,
      };
      startAngle += indiaAngle;
      const worldSegment = {
        start: startAngle,
        end: startAngle + worldAngle,
        color: worldPieColor,
        label: crop.name + " (World)",
        value: crop.world,
      };
      startAngle += worldAngle;
      return [indiaSegment, worldSegment];
    })
    .flat();
}

// Fertilizer recommendations data
const fertilizerData = [
  {
    crop: "Rice",
    img: "/src/assets/rice.png",
    type: "NPK 20-20-0",
    note: "Best for early growth and tillering",
    about:
      "Rice requires balanced nutrients and proper water management for optimal yield.",
  },
  {
    crop: "Wheat",
    img: "/src/assets/wheat.png",
    type: "DAP + Urea",
    note: "Promotes root and shoot development",
    about:
      "Wheat benefits from nitrogen-rich fertilizers and timely irrigation.",
  },
  {
    crop: "Sugarcane",
    img: "/src/assets/sugarcane.png",
    type: "NPK 18-18-18",
    note: "Balanced nutrients for cane formation",
    about:
      "Sugarcane needs regular feeding and moisture for healthy cane growth.",
  },
  {
    crop: "Cotton",
    img: "/src/assets/cotton.png",
    type: "Potash + SSP",
    note: "Improves boll formation and fiber quality",
    about:
      "Cotton thrives with potash and phosphorus for strong fiber and boll set.",
  },
  {
    crop: "Maize",
    img: "/src/assets/maize.png",
    type: "Urea + DAP",
    note: "Supports rapid vegetative growth",
    about:
      "Maize requires nitrogen and phosphorus for vigorous early growth.",
  },
];

// Government schemes data
const schemesData = [
  {
    title: "PM-KISAN",
    img: "/src/assets/pmkisan.png",
    about:
      "Direct income support to farmers for financial stability and crop investment.",
    source: "Government of India",
    role: "Central Sector Scheme",
  },
  {
    title: "Soil Health Card",
    img: "/src/assets/soilhealth.png",
    about:
      "Personalized soil analysis and fertilizer recommendations for better productivity.",
    source: "Ministry of Agriculture",
    role: "Government Initiative",
  },
  {
    title: "PM Fasal Bima Yojana",
    img: "/src/assets/pmfasal.png",
    about:
      "Affordable crop insurance to protect farmers against natural calamities.",
    source: "Ministry of Agriculture",
    role: "Government Scheme",
  },
  {
    title: "Kisan Credit Card",
    img: "/src/assets/kcc.png",
    about:
      "Easy access to credit for purchasing seeds, fertilizers, and equipment.",
    source: "Government of India",
    role: "Financial Support Scheme",
  },
];

const SCHEME_CARD_WIDTH = 600;

const StatisticalDataPage = () => {
  const [hoveredBar, setHoveredBar] = useState(null);
  const [hoveredPie, setHoveredPie] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: null, y: null });
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [schemeIndex, setSchemeIndex] = useState(0);
  const CARD_WIDTH = 340; // px, including gap
  const VISIBLE_CARDS = 3;
  const pieSegments = getPieSegments(worldCropData);
  const fertilizerListRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-scroll effect for fertilizer cards
  useEffect(() => {
    const totalCards = fertilizerData.length;
    let interval;
    if (!isHovered) {
      interval = setInterval(() => {
        setCarouselIndex((prev) => (prev + 1) % (totalCards - VISIBLE_CARDS + 1));
      }, 1000); // Adjust the interval time as needed
    }
    return () => clearInterval(interval);
  }, [isHovered, fertilizerData.length]);

  const handleNextScheme = () => {
    setSchemeIndex((prevIndex) => (prevIndex + 1) % schemesData.length);
  };

  const handlePrevScheme = () => {
    setSchemeIndex((prevIndex) => (prevIndex - 1 + schemesData.length) % schemesData.length);
  };

  return (
    <div className="statistical-data-page crop-theme">
      {/* Section 1: Annual Crop Production in India (all content in one section) */}
      <section className="section-crop-india">
        <div className="crop-section-flex">
          <div className="crop-section-left">
            <h2 className="crop-section-title">Annual Crop Production in India</h2>
            <p className="crop-section-desc">
              India is a global leader in crop production, with diverse climatic zones
              supporting a wide range of agricultural activities. The following chart
              compares the annual production of major crops in India, highlighting their
              significance in food security and the economy. These crops are cultivated
              using modern techniques, government support, and efficient irrigation, making
              India a key player in the global agricultural market.
            </p>
          </div>
          <div className="crop-section-right">
            <div className="bar-graph-pro">
              <div className="bar-graph-legend">
                <span className="bar-legend-india"></span> India
              </div>
              <div className="bar-graph-bars">
                {cropReports.map((crop, idx) => (
                  <div
                    className="bar-pro"
                    key={crop.name}
                    style={{ height: `${crop.value * 1.5}px` }}
                    onMouseEnter={() => setHoveredBar(idx)}
                    onMouseLeave={() => setHoveredBar(null)}
                  >
                    <span className="bar-pro-value">{crop.value}</span>
                    <span className="bar-pro-label">{crop.name}</span>
                    {hoveredBar === idx && (
                      <div className="bar-tooltip">
                        <strong>{crop.name}</strong>
                        <br />
                        {crop.value} (Annual Production)
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="bar-graph-caption">
                Annual Crop Production (India)
              </div>
            </div>
          </div>
        </div>
        <div className="crop-report-points">
          <ul className="crop-report-points-list">
            {cropReports.map((crop, idx) => (
              <li key={crop.name} className="crop-report-point-item">
                <span className="crop-report-point-bullet">{idx + 1}</span>
                <span className="crop-report-point-title">{crop.name}:</span>
                <span className="crop-report-point-desc">{crop.description}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {/* Section 2: India vs World Crop Comparison (all content in one section) */}
      <section className="section-comparison">
        <div className="comparison-flex">
          <div className="comparison-chart">
            <div className="pie-chart-legend">
              <span className="pie-legend-item">
                <span className="pie-legend-swatch pie-legend-india"></span>{" "}
                India
              </span>
              <span className="pie-legend-item">
                <span className="pie-legend-swatch pie-legend-world"></span>{" "}
                World
              </span>
            </div>
            <div className="pie-chart-container">
              <svg
                className="pie-chart-svg"
                width="420"
                height="420"
                viewBox="0 0 420 420"
              >
                <g>
                  {pieSegments.map((seg, idx) => {
                    const r = 180;
                    const cx = 210,
                      cy = 210;
                    const startRad = (Math.PI / 180) * seg.start;
                    const endRad = (Math.PI / 180) * seg.end;
                    const x1 = cx + r * Math.cos(startRad);
                    const y1 = cy + r * Math.sin(startRad);
                    const x2 = cx + r * Math.cos(endRad);
                    const y2 = cy + r * Math.sin(endRad);
                    const largeArc = seg.end - seg.start > 180 ? 1 : 0;
                    const isHovered = hoveredPie === idx;
                    const fillColor = isHovered
                      ? (seg.color === '#6ad76aff' ? '#30a036d4' : '#8888889c')
                      : seg.color;
                    return (
                      <path
                        key={idx}
                        d={`M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${largeArc},1 ${x2},${y2} Z`}
                        fill={fillColor}
                        opacity={isHovered ? 1 : 0.78}
                        className="pie-chart-segment"
                        onMouseEnter={e => {
                          setHoveredPie(idx);
                          const rect = e.target.getBoundingClientRect();
                          setTooltipPos({
                            x: rect.left + rect.width / 2,
                            y: rect.top + window.scrollY + rect.height / 2 + 30
                          });
                        }}
                        onMouseLeave={() => setHoveredPie(null)}
                      />
                    );
                  })}
                </g>
              </svg>
              {hoveredPie !== null && pieSegments[hoveredPie] && tooltipPos.x !== null && tooltipPos.y !== null && (
                <div
                  className="pie-tooltip-pro pie-tooltip-large"
                  style={{ left: tooltipPos.x, top: tooltipPos.y, transform: 'translate(-50%, 0)', zIndex: 100 }}
                >
                  <div className="pie-tooltip-row">
                    <span className="pie-tooltip-swatch" style={{background: pieSegments[hoveredPie].color}}></span>
                    <span className="pie-tooltip-label">{pieSegments[hoveredPie].label.split(' ')[0]}</span>
                  </div>
                  <div className="pie-tooltip-value-large">{pieSegments[hoveredPie].value} <span className="pie-tooltip-unit">(Annual Production)</span></div>
                </div>
              )}
            </div>
            <div className="pie-chart-caption-pro">
              India vs World Crop Production
            </div>
          </div>
          <div className="comparison-content"> {/* Content on right */}
            <h2 className="comparison-title">India vs World Crop Production</h2>
            <p className="comparison-desc">
              This chart compares the annual production of major crops in India with global production. The pie chart visually represents India's share for each crop compared to the world, helping you understand India's position in global agriculture.
            </p>
            <ul className="comparison-list">
              {worldCropData.map((crop, idx) => (
                <li key={crop.name} className="comparison-list-item">
                  <span className="comparison-crop-name">{crop.name}</span>
                  <span className="comparison-india">India: {crop.india}</span>
                  <span className="comparison-world">World: {crop.world}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      {/* Section 3: Fertilizer Recommendation */}
      <section className="fertilizer-section">
        <div className="fertilizer-section-flex">
          <h2 className="fertilizer-section-heading">Fertilizer Recommendations</h2>
          <p className="fertilizer-section-description">
            Optimize your crop yield with targeted fertilizer recommendations. Based on crop type, soil condition, and climate, these suggestions help farmers achieve healthy growth and sustainable agriculture.
          </p>
          <div className="fertilizer-carousel">
            <ul
              className="fertilizer-card-list"
              style={{
                transform: `translateX(-${carouselIndex * CARD_WIDTH}px)`,
                transition: 'transform 1.4s cubic-bezier(.77,0,.18,1)',
                width: `${fertilizerData.length * CARD_WIDTH}px`,
                minWidth: '100%',
                paddingBottom: 0
              }}
            >
              {fertilizerData.map((item, idx) => (
                <li className="fertilizer-card-list-item" key={item.crop}>
                  <div className="fertilizer-card">
                    <img src={item.img} alt={item.crop} className="fertilizer-card-img" />
                    <div className="fertilizer-card-info">
                      <span className="fertilizer-card-crop">{item.crop}</span>
                      <span className="fertilizer-card-type">{item.type}</span>
                      <span className="fertilizer-card-note">{item.note}</span>
                      <span className="fertilizer-card-about">{item.about}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="fertilizer-awareness-note">
            <strong>Note:</strong> While artificial and synthetic fertilizers can boost crop yields, excessive or improper use may harm soil health, water quality, and long-term sustainability. Consider integrated nutrient management and organic alternatives to promote responsible farming and protect the environment.
          </div>
        </div>
      </section>
      {/* Section 4: Government Schemes for Farmers */}
      <section className="section-schemes">
        <div className="schemes-flex">
          <h2 className="schemes-title">Government Schemes</h2>
          <p className="schemes-desc">
            Explore key government initiatives designed to support farmers, improve crop productivity, and promote sustainable agriculture across India.
          </p>
          <div className="schemes-slider">
            <button className="nav-arrow left-arrow" onClick={handlePrevScheme} aria-label="Previous scheme">&#8592;</button>
            <div className="schemes-track" style={{ transform: `translateX(-${schemeIndex * SCHEME_CARD_WIDTH}px)` }}>
              {schemesData.map((scheme, idx) => (
                <div className="scheme-testimonial-card" key={scheme.title}>
                  <div className="scheme-source">
                    <span className="scheme-source-icon" aria-label="source">🔗</span>
                    {scheme.source}
                  </div>
                  <img src={scheme.img} alt={scheme.title} className="scheme-img" />
                  <blockquote className="scheme-quote">
                    “{scheme.about}”
                  </blockquote>
                  <div className="scheme-author">
                    <div className="scheme-author-details">
                      <span className="scheme-author-name">{scheme.title}</span>
                      <span className="scheme-author-role">{scheme.role}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="nav-arrow right-arrow" onClick={handleNextScheme} aria-label="Next scheme">&#8594;</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StatisticalDataPage;
