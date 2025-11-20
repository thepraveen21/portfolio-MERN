import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Admin.css';

const AdminHeader = () => {
  const navigate = useNavigate();
  const adminUser = JSON.parse(localStorage.getItem('adminUser') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    navigate('/admin/login');
  };

  return (
    <header className="admin-header">
      <div className="admin-header-content">
        <h1>Portfolio Admin</h1>
        <div className="admin-user-info">
          <span>Welcome, {adminUser.username || 'Admin'}</span>
          <button onClick={handleLogout} className="btn btn-logout">
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;