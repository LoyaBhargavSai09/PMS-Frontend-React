import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockApi } from '../api/mockApi';

const ManagerReviewList = () => {
  const navigate = useNavigate();
  const [pendingEmployees, setPendingEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    mockApi.getPendingReviews().then(res => { setPendingEmployees(res.data); setLoading(false); });
  }, []);

  if (loading) return <div className="container mt-4">Loading...</div>;

  return (
    <div className="container-fluid mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Manager Review - Pending List</h2>
        <button className="btn btn-secondary" onClick={() => navigate('/manager-dashboard')}>Back to Dashboard</button>
      </div>
      <div className="card shadow-sm"><div className="card-body">
        {pendingEmployees.length === 0? <p className="text-center text-muted">No pending reviews</p> :
        <table className="table table-hover">
          <thead className="table-dark"><tr><th>Employee Name</th><th>Role</th><th>Self Rating</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>{pendingEmployees.map(emp => (
            <tr key={emp.id}>
              <td className="fw-bold">{emp.name}</td>
              <td>{emp.role}</td>
              <td><span className="badge bg-info">{'⭐'.repeat(emp.empRating)} {emp.empRating}/5</span></td>
              <td><span className="badge bg-warning text-dark">{emp.finalStatus}</span></td>
              <td><button className="btn btn-success btn-sm" onClick={() => navigate(`/manager-review-form/${emp.id}`)}>Give Review</button></td>
            </tr>
          ))}</tbody>
        </table>}
      </div></div>
    </div>
  );
};

export default ManagerReviewList;