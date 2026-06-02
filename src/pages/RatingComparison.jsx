import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api/api';
import CompetencyBar from '../components/CompetencyBar';

const RatingComparison = () => {
  const [data, setData] = useState([]);
  useEffect(() => { api.get('/reviews/comparison').then(res => setData(res.data)); }, []);

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="container mt-4">
        <h2>Rating Comparison</h2>
        <div className="row">
          <div className="col-md-6">
            <h5>Self Ratings</h5>
            {data.map(d => <CompetencyBar key={d.id} name={d.competency} value={d.selfRating} />)}
          </div>
          <div className="col-md-6">
            <h5>Manager Ratings</h5>
            {data.map(d => <CompetencyBar key={d.id} name={d.competency} value={d.managerRating} />)}
          </div>
        </div>
      </div>
    </div>
  );
};
export default RatingComparison;