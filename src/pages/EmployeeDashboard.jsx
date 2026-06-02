import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api/api';

const EmployeeDashboard = () => {
  const [stats, setStats] = useState({});
  useEffect(() => { api.get('/employee/dashboard-stats').then(res => setStats(res.data)); }, []);

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="container mt-4">
        <h2>Employee Dashboard</h2>
        <div className="row mt-4">
          <div className="col-md-4"><div className="card p-3 bg-info text-white"><h4>{stats.totalGoals || 0}</h4><p>Total Goals</p></div></div>
          <div className="col-md-4"><div className="card p-3 bg-success text-white"><h4>{stats.completedGoals || 0}</h4><p>Completed</p></div></div>
        </div>
      </div>
    </div>
  );
};
export default EmployeeDashboard;