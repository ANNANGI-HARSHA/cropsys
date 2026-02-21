import React, { useState } from "react";
import axios from "axios";
import "./FeedbackFormPage.css";

const FeedbackFormPage = () => {
  const [form, setForm] = useState({
    farmer_name: "",
    crop: "",
    last_crop: "",
    rating: "",
    comments: "",
    fertilizer_used: "",
    pesticide_used: "",
    yield_amount: "",
    location: "",
    feedback_type: "correct", 
    farmer_choice_crop: "",
  });

  const [modalMessage, setModalMessage] = useState("");
  const [showModal, setShowModal] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/submit_feedback", {
        farmer_name: form.farmer_name,
        crop: form.crop,
        last_crop: form.last_crop,
        rating: form.rating,
        comments: form.comments,
        fertilizer_used: form.fertilizer_used,
        pesticide_used: form.pesticide_used,
        yield: form.yield_amount,   // matches backend
        location: form.location,
        feedback_type: form.feedback_type,
        farmer_choice_crop: form.farmer_choice_crop,
      });

      // Increment feedback counter in localStorage
      const currentCount = parseInt(localStorage.getItem('feedbackCount') || '0');
      localStorage.setItem('feedbackCount', (currentCount + 1).toString());

      setModalMessage("✅ Thank you! Your feedback has been submitted successfully.");
      setShowModal(true);
      setForm({
        farmer_name: "",
        crop: "",
        last_crop: "",
        rating: "",
        comments: "",
        fertilizer_used: "",
        pesticide_used: "",
        yield_amount: "",
        location: "",
        feedback_type: "correct",
        farmer_choice_crop: "",
      });
    } catch (err) {
      console.error(err);
      setModalMessage("❌ Failed to submit feedback. Please try again.");
      setShowModal(true);
    }
  };

  return (
    <div className="feedback-container">
      <h2>Farmer Feedback Form</h2>
      <form onSubmit={handleSubmit} className="feedback-form">
        <input type="text" name="farmer_name" placeholder="Farmer Name" value={form.farmer_name} onChange={handleChange} required />
        <input type="text" name="location" placeholder="Village / City" value={form.location} onChange={handleChange} />
        <input type="text" name="crop" placeholder="Recommended Crop" value={form.crop} onChange={handleChange} required />
        <input type="text" name="last_crop" placeholder="Previous Crop" value={form.last_crop} onChange={handleChange} />

        <label>
          Fertilizer Used:
          <select name="fertilizer_used" value={form.fertilizer_used} onChange={handleChange}>
            <option value="">Select</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </label>

        <label>
          Pesticide Used:
          <select name="pesticide_used" value={form.pesticide_used} onChange={handleChange}>
            <option value="">Select</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </label>

        <label>
          Yield (in kg/acre):
          <input type="number" name="yield_amount" placeholder="e.g., 1200" value={form.yield_amount} onChange={handleChange} />
        </label>

        <label>
          Crop Satisfaction (1-5):
          <select name="rating" value={form.rating} onChange={handleChange} required>
            <option value="">Select</option>
            <option value="1">1 - Poor</option>
            <option value="2">2 - Fair</option>
            <option value="3">3 - Good</option>
            <option value="4">4 - Very Good</option>
            <option value="5">5 - Excellent</option>
          </select>
        </label>

        <label>
          Was this recommendation correct?
          <select name="feedback_type" value={form.feedback_type} onChange={handleChange} required>
            <option value="correct">✅ Yes, Correct</option>
            <option value="wrong">❌ No, Wrong</option>
          </select>
        </label>

        {form.feedback_type === "wrong" && (
          <label>
            Which crop would you prefer?
            <input
              type="text"
              name="farmer_choice_crop"
              placeholder="Enter preferred crop"
              value={form.farmer_choice_crop}
              onChange={handleChange}
            />
          </label>
        )}

        <textarea name="comments" placeholder="Additional Comments" value={form.comments} onChange={handleChange} required></textarea>
        <button type="submit">Submit Feedback</button>
      </form>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content">
            <p>{modalMessage}</p>
            <button onClick={() => setShowModal(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeedbackFormPage;
