import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import AdminHeader from '../components/AdminHeader';
import AdminSidebar from '../components/AdminSidebar';
import '../styles/Admin.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    projects: 0,
    skills: 0,
    contacts: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const token = localStorage.getItem('adminToken');
    
    try {
      const [projectsRes, skillsRes, contactsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/projects'),
        axios.get('http://localhost:5000/api/skills'),
        axios.get('http://localhost:5000/api/contacts', {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      setStats({
        projects: projectsRes.data.count || 0,
        skills: skillsRes.data.count || 0,
        contacts: contactsRes.data.count || 0
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-layout">
      <AdminHeader />
      <div className="admin-container">
        <AdminSidebar />
        <main className="admin-content">
          <div className="dashboard">
            <h2>Dashboard Overview</h2>
            
            {loading ? (
              <div className="loading">Loading...</div>
            ) : (
              <div className="stats-grid">
                <Link to="/admin/projects" className="stat-card">
                  <div className="stat-icon">💼</div>
                  <div className="stat-info">
                    <h3>{stats.projects}</h3>
                    <p>Total Projects</p>
                  </div>
                </Link>

                <Link to="/admin/skills" className="stat-card">
                  <div className="stat-icon">⚡</div>
                  <div className="stat-info">
                    <h3>{stats.skills}</h3>
                    <p>Total Skills</p>
                  </div>
                </Link>

                <Link to="/admin/contacts" className="stat-card">
                  <div className="stat-icon">📧</div>
                  <div className="stat-info">
                    <h3>{stats.contacts}</h3>
                    <p>Contact Messages</p>
                  </div>
                </Link>
              </div>
            )}

            <div className="quick-actions">
              <h3>Quick Actions</h3>
              <div className="action-buttons">
                <Link to="/admin/projects" className="btn btn-primary">
                  Add New Project
                </Link>
                <Link to="/admin/skills" className="btn btn-primary">
                  Add New Skill
                </Link>
                <Link to="/" className="btn btn-secondary">
                  View Portfolio
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;