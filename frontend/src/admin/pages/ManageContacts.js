import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AdminHeader from '../components/AdminHeader';
import AdminSidebar from '../components/AdminSidebar';
import '../styles/Admin.css';

const ManageContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedContact, setSelectedContact] = useState(null);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    const token = localStorage.getItem('adminToken');
    try {
      const response = await axios.get('http://localhost:5000/api/contacts', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setContacts(response.data.data);
    } catch (error) {
      console.error('Error fetching contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    
    const token = localStorage.getItem('adminToken');
    try {
      await axios.delete(`http://localhost:5000/api/contacts/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchContacts();
      if (selectedContact && selectedContact._id === id) {
        setSelectedContact(null);
      }
    } catch (error) {
      console.error('Error deleting contact:', error);
      alert('Failed to delete message');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="admin-layout">
      <AdminHeader />
      <div className="admin-container">
        <AdminSidebar />
        <main className="admin-content">
          <div className="page-header">
            <h2>Contact Messages</h2>
            <span className="badge">{contacts.length} messages</span>
          </div>

          {loading ? (
            <div className="loading">Loading messages...</div>
          ) : contacts.length === 0 ? (
            <div className="no-data">No contact messages yet.</div>
          ) : (
            <div className="contacts-layout">
              <div className="contacts-list">
                {contacts.map((contact) => (
                  <div
                    key={contact._id}
                    className={`contact-item ${selectedContact?._id === contact._id ? 'active' : ''}`}
                    onClick={() => setSelectedContact(contact)}
                  >
                    <div className="contact-header">
                      <h4>{contact.name}</h4>
                      <span className="contact-date">{formatDate(contact.createdAt)}</span>
                    </div>
                    <p className="contact-email">{contact.email}</p>
                    <p className="contact-subject">{contact.subject}</p>
                  </div>
                ))}
              </div>

              <div className="contact-details">
                {selectedContact ? (
                  <>
                    <div className="detail-header">
                      <div>
                        <h3>{selectedContact.subject}</h3>
                        <p className="detail-meta">
                          From: <strong>{selectedContact.name}</strong> ({selectedContact.email})
                        </p>
                        <p className="detail-meta">
                          Received: {formatDate(selectedContact.createdAt)}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDelete(selectedContact._id)}
                        className="btn btn-delete"
                      >
                        Delete
                      </button>
                    </div>
                    <div className="detail-body">
                      <h4>Message:</h4>
                      <p>{selectedContact.message}</p>
                    </div>
                    <div className="detail-actions">
                      <a
                        href={`mailto:${selectedContact.email}?subject=Re: ${selectedContact.subject}`}
                        className="btn btn-primary"
                      >
                        Reply via Email
                      </a>
                    </div>
                  </>
                ) : (
                  <div className="no-selection">
                    <p>Select a message to view details</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ManageContacts;