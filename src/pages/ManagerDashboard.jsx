import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api/api';
import { Link } from 'react-router-dom';

const ManagerDashboard = () => {
  const [team, setTeam] = useState([]);
  useEffect(() => { api.get('/manager/team').then(res => setTeam(res.data)); }, []);

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="container mt-4">
        <h2>Manager Dashboard</h2>
        <div className="row">
          {team.map(emp => (
            <div key={emp.id} className="col-md-4 mb-3">
              <div className="card"><div className="card-body">
                <h5>{emp.name}</h5><p>Pending: {emp.pendingReviews}</p>
                <Link to={`/manager-review-form/${emp.id}`} className="btn btn-primary btn-sm">Review</Link>
              </div></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default ManagerDashboard;