import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api/api';

const SelfAssessment = () => {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});

  useEffect(() => { api.get('/assessments/my').then(res => setQuestions(res.data.questions || [])); }, []);
  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/assessments/submit', { answers });
    alert('Submitted');
  };

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="container mt-4">
        <h2>Self Assessment</h2>
        <form onSubmit={handleSubmit}>
          {questions.map(q => (
            <div key={q.id} className="mb-3">
              <label>{q.text}</label>
              <select className="form-control" onChange={(e) => setAnswers({...answers, [q.id]: e.target.value})}>
                <option value="">Select</option>
                <option value="5">5</option><option value="4">4</option><option value="3">3</option>
                <option value="2">2</option><option value="1">1</option>
              </select>
            </div>
          ))}
          <button className="btn btn-primary">Submit</button>
        </form>
      </div>
    </div>
  );
};
export default SelfAssessment;