import React, { useEffect, useState } from 'react';
import api from '../api/api';
import Sidebar from '../components/Sidebar';
import GoalRow from '../components/GoalRow';

const MyGoals = () => {
  const [goals, setGoals] = useState([]);
  const [newGoal, setNewGoal] = useState({ title: '', description: '', dueDate: '' });

  const loadGoals = () => api.get('/goals/my').then(res => setGoals(res.data));
  const handleCreate = async (e) => {
    e.preventDefault();
    await api.post('/goals', newGoal);
    setNewGoal({ title: '', description: '', dueDate: '' });
    loadGoals();
  };
  const handleDelete = async (id) => { await api.delete(`/goals/${id}`); loadGoals(); };

  useEffect(() => { loadGoals(); }, []);

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="container mt-4">
        <h2>My Goals</h2>
        <form onSubmit={handleCreate} className="mb-4">
          <input className="form-control mb-2" placeholder="Goal Title" value={newGoal.title} 
            onChange={(e) => setNewGoal({...newGoal, title: e.target.value})} required />
          <input className="form-control mb-2" type="date" value={newGoal.dueDate} 
            onChange={(e) => setNewGoal({...newGoal, dueDate: e.target.value})} required />
          <button className="btn btn-success">Add Goal</button>
        </form>
        <table className="table table-striped">
          <thead><tr><th>Title</th><th>Due Date</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>{goals.map(g => <GoalRow key={g.id} goal={g} onDelete={handleDelete} />)}</tbody>
        </table>
      </div>
    </div>
  );
};
export default MyGoals;