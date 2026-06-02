import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api/api';

const HRDashboard = () => {
  const [stats, setStats] = useState({});
  useEffect(() => { api.get('/hr/stats').then(res => setStats(res.data)); }, []);

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="container mt-4">
        <h2>HR Dashboard</h2>
        <div className="row">
          <div className="col-md-4"><div className="card text-center p-3 bg-primary text-white"><h3>{stats.totalEmployees || 0}</h3><p>Total Employees</p></div></div>
          <div className="col-md-4"><div className="card text-center p-3 bg-success text-white"><h3>{stats.completedReviews || 0}</h3><p>Completed</p></div></div>
          <div className="col-md-4"><div className="card text-center p-3 bg-warning text-white"><h3>{stats.pendingReviews || 0}</h3><p>Pending</p></div></div>
        </div>
      </div>
    </div>
  );
};
export default HRDashboard;