import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api/api';

const HRReports = () => {
  const [reviews, setReviews] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => { api.get('/hr/reviews').then(res => setReviews(res.data)); }, []);
  const filtered = reviews.filter(r => filter === 'all' || r.status === filter);

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="container mt-4">
        <h2>HR Reports</h2>
        <select className="form-control mb-3 w-25" onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option><option value="completed">Completed</option><option value="pending">Pending</option>
        </select>
        <table className="table table-striped">
          <thead><tr><th>Employee</th><th>Manager</th><th>Rating</th><th>Status</th></tr></thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r.id}><td>{r.employeeName}</td><td>{r.managerName}</td><td>{r.rating}</td><td>{r.status}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default HRReports;