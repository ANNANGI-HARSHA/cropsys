# 🌾 CropSystem - AI-Powered Crop Recommendation Platform

An intelligent agricultural platform that helps farmers make data-driven decisions about crop selection based on soil conditions, weather patterns, and market prices.

![React](https://img.shields.io/badge/React-19.1.1-blue)
![Vite](https://img.shields.io/badge/Vite-7.1.5-purple)
![Flask](https://img.shields.io/badge/Flask-3.0.0-green)
![Python](https://img.shields.io/badge/Python-3.13-yellow)

## ✨ Features

### 🎯 Crop Prediction
- **Smart Recommendations**: ML-powered crop suggestions based on NPK values, soil pH, rainfall, and temperature
- **Top 4 Predictions**: Get multiple crop options with estimated yield and profit
- **Location-Based**: Input pincode, city, and state for localized recommendations
- **Market Integration**: Real-time market prices from Agmarknet data

### 📊 Statistical Data
- Interactive dashboard with agricultural statistics
- Historical data visualization
- Market trends and analysis

### 📝 Crop Planning
- Detailed crop cultivation plans
- Step-by-step farming guidelines
- Resource requirements and timelines

### 💬 Feedback System
- Submit farming experiences and outcomes
- Rate crop recommendations
- Track feedback statistics
- Community-driven improvement

### 👤 User Dashboard
- Personal activity tracking
- View all crop predictions history
- Monitor feedback submissions
- Quick access to all features

## 🚀 Tech Stack

### Frontend
- **React 19.1.1** - Modern UI library
- **Vite 7.1.5** - Lightning-fast build tool
- **React Router DOM 7.8.2** - Client-side routing
- **Axios** - HTTP client for API calls
- **React Icons** - Beautiful icon components
- **CSS3** - Custom styling with gradients and animations

### Backend
- **Flask 3.0.0** - Python web framework
- **Flask-CORS** - Cross-origin resource sharing
- **Pandas** - Data manipulation and analysis
- **NumPy** - Numerical computing
- **scikit-learn** - Machine learning models
- **Pickle** - Model persistence

## 📦 Installation

### Prerequisites
- **Node.js** (v18 or higher)
- **Python** (v3.8 or higher)
- **npm** or **yarn**

### Clone Repository
```bash
git clone https://github.com/ANNANGI-HARSHA/cropsys.git
cd cropsys/CropSystem
```

### Backend Setup

1. **Create Virtual Environment**
```bash
# Windows
python -m venv .venv
.venv\Scripts\activate

# Linux/Mac
python3 -m venv .venv
source .venv/bin/activate
```

2. **Install Dependencies**
```bash
cd backend
pip install -r requirements.txt
```

3. **Start Backend Server**
```bash
python app.py
```
Backend will run on `http://127.0.0.1:5000`

### Frontend Setup

1. **Install Dependencies**
```bash
# From CropSystem root directory
npm install
```

2. **Start Development Server**
```bash
npm run dev
```
Frontend will run on `http://localhost:5173`

## 🎮 Usage

1. **Access Application**: Navigate to `http://localhost:5173`
2. **Create Account**: Click "Account" → "Signup" to register
3. **Login**: Use your credentials to access the dashboard
4. **Make Predictions**:
   - Go to "New Crop Prediction"
   - Enter soil parameters (N, P, K, pH)
   - Add location details (pincode, city, state)
   - Input rainfall and cost estimates
   - Get top 4 crop recommendations with profit estimates
5. **View Dashboard**: Access your personal dashboard to see all predictions and activities
6. **Provide Feedback**: Share your farming experiences through the feedback form

## 📁 Project Structure

```
CropSystem/
├── backend/
│   ├── app.py                    # Flask API server
│   ├── training.py               # ML model training script
│   ├── crop_model.pkl            # Trained ML model
│   ├── label_encoder.pkl         # Label encoder for crops
│   ├── requirements.txt          # Python dependencies
│   ├── crop_plans.json           # Crop cultivation plans
│   ├── Agmarknet_prices.csv      # Market price data
│   ├── crop_recommendation.csv   # Training dataset
│   └── feedback.csv              # User feedback storage
├── src/
│   ├── components/
│   │   ├── HomePage/             # Landing page
│   │   ├── LoginPage/            # User authentication
│   │   ├── SignupPage/           # User registration
│   │   ├── UserDashboard/        # Personal dashboard
│   │   ├── NewCropPredictionPage/# Prediction interface
│   │   ├── StatisticalDataPage/  # Data visualization
│   │   ├── CropPlanPage/         # Crop planning
│   │   ├── FeedbackFormPage/     # Feedback submission
│   │   ├── FeedbackDashboardPage/# Feedback analytics
│   │   ├── Navbar/               # Navigation component
│   │   └── Footer/               # Footer component
│   ├── App.jsx                   # Main app component
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Global styles
├── public/                       # Static assets
├── package.json                  # Node dependencies
├── vite.config.js               # Vite configuration
└── README.md                     # This file
```

## 🔌 API Endpoints

### `POST /predict_top_crops`
Get top 4 crop recommendations based on input parameters

**Request Body:**
```json
{
  "N": 90,
  "P": 42,
  "K": 43,
  "temperature": 20.8,
  "humidity": 82,
  "ph": 6.5,
  "rainfall": 202.9,
  "pincode": "500001",
  "city": "Hyderabad",
  "state": "Telangana",
  "cost": 50000
}
```

**Response:**
```json
{
  "top_crops": [
    {
      "crop": "Rice",
      "estimated_profit": 45000,
      "yield_kg": 2500
    }
  ]
}
```

### `GET /get_crop_plan?crop=Rice`
Get detailed cultivation plan for a specific crop

### `POST /submit_feedback`
Submit feedback about crop recommendations

### `GET /feedback_stats`
Get aggregate feedback statistics

## 🎨 Features Showcase

### User Dashboard
- **Activity Overview**: View all your predictions and feedback in one place
- **Quick Stats**: Total predictions, feedback count, and activity timeline
- **Recent Activity**: Last 5 crop predictions and submissions
- **Quick Actions**: Direct access to all features

### Crop Prediction
- **Multi-Factor Analysis**: Considers soil NPK, pH, temperature, humidity, rainfall
- **Profit Estimation**: Calculates expected profit based on market prices and costs
- **Yield Prediction**: Estimates crop yield in kilograms
- **Multiple Options**: Get top 4 crop suggestions for informed decision-making

### Feedback System
- **Detailed Forms**: Share crop type, rating, fertilizer usage, yield outcomes
- **Statistics Dashboard**: View community feedback trends
- **Continuous Improvement**: Help improve recommendation accuracy

## 🔒 Data Storage

- **User Data**: Stored in browser localStorage (client-side)
- **Predictions**: Persisted locally with timestamps
- **Feedback**: Saved to CSV files on backend
- **Session Management**: Login state maintained in localStorage

## 🛠️ Development

### Run Tests
```bash
# Backend tests
cd backend
python test_yield_model.py
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 📊 Dataset Information

- **Crop Recommendation Dataset**: Contains NPK values, pH, temperature, humidity, rainfall for 22 crops
- **Agmarknet Prices**: Real market price data from Indian agricultural markets
- **Indian Soil Dataset**: Pincode-based soil type information

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the MIT License.

## 👥 Authors

- **ANNANGI HARSHA** - [GitHub](https://github.com/ANNANGI-HARSHA)

## 🙏 Acknowledgments

- Agmarknet for market price data
- Kaggle community for crop datasets
- All farmers providing valuable feedback

## 📞 Support

For support, email: [Your Email] or create an issue in the GitHub repository.

---

**Made with ❤️ for farmers by developers**
