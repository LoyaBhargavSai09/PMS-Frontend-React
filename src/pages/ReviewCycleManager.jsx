import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api/api';

const ReviewCycleManager = () => {
  const [cycles, setCycles] = useState([]);
  const [newCycle, setNewCycle] = useState({ name: '', startDate: '', endDate: '' });

  const loadCycles = () => api.get('/hr/cycles').then(res => setCycles(res.data));
  const handleCreate = async (e) => {
    e.preventDefault();
    await api.post('/hr/cycle', newCycle);
    setNewCycle({ name: '', startDate: '', endDate: '' });
    loadCycles();
  };

  useEffect(() => { loadCycles(); }, []);

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="container mt-4">
        <h2>Review Cycle Manager</h2>
        <form onSubmit={handleCreate} className="mb-4">
          <input className="form-control mb-2" placeholder="Cycle Name" value={newCycle.name}
            onChange={(e) => setNewCycle({...newCycle, name: e.target.value})} required />
          <input className="form-control mb-2" type="date" value={newCycle.startDate}
            onChange={(e) => setNewCycle({...newCycle, startDate: e.target.value})} required />
          <input className="form-control mb-2" type="date" value={newCycle.endDate}
            onChange={(e) => setNewCycle({...newCycle, endDate: e.target.value})} required />
          <button className="btn btn-primary">Create Cycle</button>
        </form>
        <table className="table">
          <thead><tr><th>Name</th><th>Start</th><th>End</th><th>Status</th></tr></thead>
          <tbody>
            {cycles.map(c => (
              <tr key={c.id}><td>{c.name}</td><td>{c.startDate}</td><td>{c.endDate}</td><td>{c.status}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default ReviewCycleManager;