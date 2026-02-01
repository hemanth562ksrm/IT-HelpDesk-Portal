import React from 'react';

// A reusable card component to display ticket information.
const TicketCard = ({ ticket, onUpdateStatus, isEmployeeView }) => {
  const getStatusClass = (status) => `status-${status.toLowerCase().replace(' ', '-')}`;
  const getPriorityClass = (priority) => `priority-${priority.toLowerCase()}`;

  const handleStatusChange = (e) => {
    if (onUpdateStatus) onUpdateStatus(ticket.id, e.target.value);
  };

  return (
    <div className="ticket-card">
      <div className="ticket-header">
        <h3 className="ticket-title">{ticket.title}</h3>
        <span className="ticket-id">ID: {ticket.id}</span>
      </div>
      <div className="ticket-body">
        <p className="ticket-description">{ticket.description}</p>
        <div className="ticket-meta">
          <span className={`ticket-priority ${getPriorityClass(ticket.priority)}`}>{ticket.priority}</span>
          <span className={`ticket-status ${getStatusClass(ticket.status)}`}>{ticket.status}</span>
          <span className="ticket-department">{ticket.department}</span>
        </div>
        {/* Admins can update the status, employees cannot */}
        {!isEmployeeView && (
          <div className="ticket-actions">
            <label htmlFor={`status-${ticket.id}`}>Update Status:</label>
            <select id={`status-${ticket.id}`} value={ticket.status} onChange={handleStatusChange}>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
        )}
      </div>
    </div>
  );
};

export default TicketCard;