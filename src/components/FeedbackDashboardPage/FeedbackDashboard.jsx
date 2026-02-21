import React, { useEffect, useState } from "react";
import axios from "axios";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const FeedbackDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch real feedback stats from backend
    axios
      .get("http://localhost:5000/feedback_stats")
      .then((res) => {
        setStats(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading dashboard...</p>;
  if (!stats || stats.error) return <p>No feedback data available yet.</p>;

  // Prepare data for charts
  const barData = {
    labels: ["Correct Recommendations", "Wrong Recommendations"],
    datasets: [
      {
        label: "Count",
        data: [stats.correct_recommendations, stats.wrong_recommendations],
        backgroundColor: ["#4caf50", "#f44336"],
      },
    ],
  };

  const pieData = {
    labels: Object.keys(stats.top_crops_requested),
    datasets: [
      {
        label: "Top Crops Requested",
        data: Object.values(stats.top_crops_requested),
        backgroundColor: ["#4caf50", "#ff9800", "#2196f3", "#9c27b0", "#f44336"],
      },
    ],
  };

  return (
    <div style={{ padding: "20px", margin: "20px 0", border: "2px solid #4caf50" }}>
      <h2>Feedback Dashboard</h2>
      <p>Total Feedback: {stats.total_feedback}</p>
      <p>Average Rating: {stats.avg_rating}</p>

      <div style={{ maxWidth: "600px", margin: "20px auto" }}>
        <Bar data={barData} options={{ responsive: true, plugins: { legend: { position: "top" } } }} />
      </div>

      <div style={{ maxWidth: "600px", margin: "20px auto" }}>
        <Pie data={pieData} options={{ responsive: true }} />
      </div>
    </div>
  );
};

export default FeedbackDashboard;