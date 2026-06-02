import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const { user, logout } = useAuth();
  return (
    <div className="bg-dark text-white p-3" style={{ width: '250px', minHeight: '100vh' }}>
      <h5>PMS</h5>
      <ul className="nav flex-column">
        {user?.role === 'employee' && <>
          <li className="nav-item"><Link className="nav-link text-white" to="/employee-dashboard">Dashboard</Link></li>
          <li className="nav-item"><Link className="nav-link text-white" to="/my-goals">My Goals</Link></li>
          <li className="nav-item"><Link className="nav-link text-white" to="/self-assessment">Self Assessment</Link></li>
          <li className="nav-item"><Link className="nav-link text-white" to="/competency-form">Competency</Link></li>
          <li className="nav-item"><Link className="nav-link text-white" to="/my-review-history">History</Link></li>
        </>}
        {user?.role === 'manager' && <>
          <li className="nav-item"><Link className="nav-link text-white" to="/manager-dashboard">Dashboard</Link></li>
          <li className="nav-item"><Link className="nav-link text-white" to="/team-review-list">Team Reviews</Link></li>
          <li className="nav-item"><Link className="nav-link text-white" to="/rating-comparison">Comparison</Link></li>
        </>}
        {user?.role === 'hr' && <>
          <li className="nav-item"><Link className="nav-link text-white" to="/hr-dashboard">Dashboard</Link></li>
          <li className="nav-item"><Link className="nav-link text-white" to="/review-cycle-manager">Cycles</Link></li>
          <li className="nav-item"><Link className="nav-link text-white" to="/hr-reports">Reports</Link></li>
        </>}
        <li className="nav-item"><Link className="nav-link text-white" to="/chat-page">Chat</Link></li>
        <li className="nav-item mt-4"><button className="btn btn-danger btn-sm" onClick={logout}>Logout</button></li>
      </ul>
    </div>
  );
}