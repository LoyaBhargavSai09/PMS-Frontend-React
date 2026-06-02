import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    // ===== TEMP BYPASS FOR UI TESTING - BACKEND READY AYYAKA DELETE CHEY =====
    if (form.email === 'emp@gmail.com') {
      const fakeUser = { id: 1, name: 'Test Employee', email: 'emp@gmail.com', role: 'employee' };
      localStorage.setItem('token', 'fake-token');
      localStorage.setItem('user', JSON.stringify(fakeUser));
      window.location.href = '/employee-dashboard';
      return;
    }
    if (form.email === 'manager@gmail.com') {
      const fakeUser = { id: 2, name: 'Test Manager', email: 'manager@gmail.com', role: 'manager' };
      localStorage.setItem('token', 'fake-token');
      localStorage.setItem('user', JSON.stringify(fakeUser));
      window.location.href = '/manager-dashboard';
      return;
    }
    if (form.email === 'hr@gmail.com') {
      const fakeUser = { id: 3, name: 'Test HR', email: 'hr@gmail.com', role: 'hr' };
      localStorage.setItem('token', 'fake-token');
      localStorage.setItem('user', JSON.stringify(fakeUser));
      window.location.href = '/hr-dashboard';
      return;
    }
    // ===== TEMP BYPASS END =====

    try {
      const user = await login(form.email, form.password);
      navigate(`/${user.role}-dashboard`);
    } catch (err) {
      setError('Invalid credentials. Please check email and password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="card shadow-lg" style={{ width: '400px' }}>
        <div className="card-body p-5">
          <h2 className="text-center mb-4 text-primary">PMS Login</h2>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                className="form-control"
                type="email"
                name="email"
                placeholder="emp@gmail.com"
                value={form.email}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                className="form-control"
                type="password"
                name="password"
                placeholder="any password"
                value={form.password}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>

            {error && <div className="alert alert-danger py-2">{error}</div>}

            <button className="btn btn-primary w-100 py-2" type="submit" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
          
          <div className="mt-3 text-muted text-center" style={{fontSize: '12px'}}>
            Test: emp@gmail.com / manager@gmail.com / hr@gmail.com
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;