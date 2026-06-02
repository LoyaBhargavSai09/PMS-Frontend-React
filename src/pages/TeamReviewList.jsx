import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api/api';
import { Link } from 'react-router-dom';

const TeamReviewList = () => {
  const [reviews, setReviews] = useState([]);
  useEffect(() => { api.get('/reviews/pending').then(res => setReviews(res.data)); }, []);

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="container mt-4">
        <h2>Pending Team Reviews</h2>
        <table className="table">
          <thead><tr><th>Employee</th><th>Due Date</th><th>Action</th></tr></thead>
          <tbody>
            {reviews.map(r => (
              <tr key={r.id}>
                <td>{r.empName}</td><td>{r.dueDate}</td>
                <td><Link to={`/manager-review-form/${r.empId}`} className="btn btn-primary btn-sm">Review</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default TeamReviewList;