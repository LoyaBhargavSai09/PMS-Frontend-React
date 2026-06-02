import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api/api';
import ReviewStatusBadge from '../components/ReviewStatusBadge';

const MyReviewHistory = () => {
  const [reviews, setReviews] = useState([]);
  useEffect(() => { api.get('/reviews/history/my').then(res => setReviews(res.data)); }, []);

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="container mt-4">
        <h2>My Review History</h2>
        <table className="table table-bordered">
          <thead><tr><th>Period</th><th>Manager Rating</th><th>Self Rating</th><th>Status</th></tr></thead>
          <tbody>
            {reviews.map(r => (
              <tr key={r.id}>
                <td>{r.period}</td><td>{r.managerRating}</td><td>{r.selfRating}</td>
                <td><ReviewStatusBadge status={r.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default MyReviewHistory;