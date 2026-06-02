import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import api from '../api/api';

const ManagerReviewForm = () => {
  const { empId } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ rating: '', comments: '', goals: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post(`/reviews/manager/${empId}`, form);
    alert('Review Submitted');
    navigate('/team-review-list');
  };

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="container mt-4">
        <h2>Manager Review for Employee ID: {empId}</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Overall Rating</label>
            <select className="form-control" onChange={(e) => setForm({...form, rating: e.target.value})} required>
              <option value="">Select</option><option value="5">5</option><option value="4">4</option>
              <option value="3">3</option><option value="2">2</option><option value="1">1</option>
            </select>
          </div>
          <div className="mb-3">
            <label>Comments</label>
            <textarea className="form-control" rows="4" onChange={(e) => setForm({...form, comments: e.target.value})} required />
          </div>
          <button className="btn btn-success">Submit Review</button>
        </form>
      </div>
    </div>
  );
};
export default ManagerReviewForm;