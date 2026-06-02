import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import EmployeeDashboard from './pages/EmployeeDashboard';
import MyGoals from './pages/MyGoals';
import SelfAssessment from './pages/SelfAssessment';
import CompetencyForm from './pages/CompetencyForm';
import MyReviewHistory from './pages/MyReviewHistory';
import ManagerDashboard from './pages/ManagerDashboard';
import TeamReviewList from './pages/TeamReviewList';
import ManagerReviewForm from './pages/ManagerReviewForm';
import RatingComparison from './pages/RatingComparison';
import HRDashboard from './pages/HRDashboard';
import ReviewCycleManager from './pages/ReviewCycleManager';
import HRReports from './pages/HRReports';
import chatPage from './pages/chatPage';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/employee-dashboard" element={<ProtectedRoute allowedRoles={['employee']}><EmployeeDashboard /></ProtectedRoute>} />
        <Route path="/my-goals" element={<ProtectedRoute allowedRoles={['employee']}><MyGoals /></ProtectedRoute>} />
        <Route path="/self-assessment" element={<ProtectedRoute allowedRoles={['employee']}><SelfAssessment /></ProtectedRoute>} />
        <Route path="/competency-form" element={<ProtectedRoute allowedRoles={['employee']}><CompetencyForm /></ProtectedRoute>} />
        <Route path="/my-review-history" element={<ProtectedRoute allowedRoles={['employee']}><MyReviewHistory /></ProtectedRoute>} />
        <Route path="/manager-dashboard" element={<ProtectedRoute allowedRoles={['manager']}><ManagerDashboard /></ProtectedRoute>} />
        <Route path="/team-review-list" element={<ProtectedRoute allowedRoles={['manager']}><TeamReviewList /></ProtectedRoute>} />
        <Route path="/manager-review-form/:empId" element={<ProtectedRoute allowedRoles={['manager']}><ManagerReviewForm /></ProtectedRoute>} />
        <Route path="/rating-comparison" element={<ProtectedRoute allowedRoles={['manager','employee']}><RatingComparison /></ProtectedRoute>} />
        <Route path="/hr-dashboard" element={<ProtectedRoute allowedRoles={['hr']}><HRDashboard /></ProtectedRoute>} />
        <Route path="/review-cycle-manager" element={<ProtectedRoute allowedRoles={['hr']}><ReviewCycleManager /></ProtectedRoute>} />
        <Route path="/hr-reports" element={<ProtectedRoute allowedRoles={['hr']}><HRReports /></ProtectedRoute>} />
        <Route path="/chat-page" element={<ProtectedRoute><chatPage /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}
export default App;