import React from 'react';
import { Link } from 'react-router-dom';

const AdminSidebar = ({ activeTab, setActiveTab }) => {
  return (
    <div className="admin-sidebar">
      <div className="sidebar-header">
        <h3>Admin Panel</h3>
      </div>
      <ul className="sidebar-menu">
        <li 
          className={activeTab === 'tickets' ? 'active' : ''}
          onClick={() => setActiveTab('tickets')}
        >
          Manage Tickets
        </li>
        <li 
          className={activeTab === 'employees' ? 'active' : ''}
          onClick={() => setActiveTab('employees')}
        >
          View Employees
        </li>
      </ul>
      <div className="sidebar-footer">
        <Link to="/dashboard">Back to Dashboard</Link>
      </div>
    </div>
  );
};

export default AdminSidebar;