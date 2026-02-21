import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import HomePage from './components/HomePage/HomePage';
import LoginPage from './components/LoginPage/LoginPage';
import SignupPage from './components/SignupPage/SignupPage';
import StatisticalDataPage from './components/StatisticalDataPage/StatisticalDataPage';
import NewCropPredictionPage from './components/NewCropPredictionPage/NewCropPredictionPage';
import CropPlanPage from './components/CropPlanPage/CropPlanPage';
import './App.css';
import FeedbackFormPage from './components/FeedbackFormPage/FeedbackFormPage';
import FeedbackDashboard from './components/FeedbackDashboardPage/FeedbackDashboard';
import DroneAnalysisPage from './components/DroneAnalysisPage/DroneAnalysisPage';
import UserDashboard from './components/UserDashboard/UserDashboard';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/statistical-data" element={<StatisticalDataPage />} />
        <Route path="/new-crop-prediction" element={<NewCropPredictionPage />} />
        <Route path="/crop-plan" element={<CropPlanPage />} />
        <Route path="/feedback" element={<FeedbackFormPage />} />
        <Route path="/feedback-dashboard" element={<FeedbackDashboard />} />
        <Route path="/drone-analysis" element={<DroneAnalysisPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;