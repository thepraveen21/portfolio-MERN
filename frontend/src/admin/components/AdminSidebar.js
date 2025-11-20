import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Admin.css';

const AdminSidebar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <aside className="admin-sidebar">
      <nav className="sidebar-nav">
        <Link to="/admin/dashboard" className={`sidebar-link ${isActive('/admin/dashboard')}`}>
          <span className="icon">📊</span>
          Dashboard
        </Link>
        <Link to="/admin/projects" className={`sidebar-link ${isActive('/admin/projects')}`}>
          <span className="icon">💼</span>
          Manage Projects
        </Link>
        <Link to="/admin/skills" className={`sidebar-link ${isActive('/admin/skills')}`}>
          <span className="icon">⚡</span>
          Manage Skills
        </Link>
        <Link to="/admin/contacts" className={`sidebar-link ${isActive('/admin/contacts')}`}>
          <span className="icon">📧</span>
          Contact Messages
        </Link>
        <Link to="/" className="sidebar-link">
          <span className="icon">🏠</span>
          View Portfolio
        </Link>
      </nav>
    </aside>
  );
};

export default AdminSidebar;