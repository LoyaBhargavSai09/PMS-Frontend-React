import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api/api';

const CompetencyForm = () => {
  const [competencies, setCompetencies] = useState([]);
  const [ratings, setRatings] = useState({});

  useEffect(() => { api.get('/competency/questions').then(res => setCompetencies(res.data)); }, []);
  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/competency/submit', { ratings });
    alert('Submitted');
  };

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="container mt-4">
        <h2>Competency Form</h2>
        <form onSubmit={handleSubmit}>
          {competencies.map(c => (
            <div key={c.id} className="mb-3">
              <label>{c.name}</label>
              <input type="number" min="1" max="5" className="form-control"
                onChange={(e) => setRatings({...ratings, [c.id]: e.target.value})} required />
            </div>
          ))}
          <button className="btn btn-success">Submit</button>
        </form>
      </div>
    </div>
  );
};
export default CompetencyForm;