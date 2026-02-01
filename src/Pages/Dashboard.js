import React, { useContext } from 'react';
import { UserContext, TicketContext } from '../App';

const Dashboard = () => {
  const { user } = useContext(UserContext);
  const { tickets } = useContext(TicketContext);
  const userTickets = tickets.filter(ticket => ticket.employeeId === user.employeeId);
  const openTickets = userTickets.filter(t => t.status === 'Open').length;
  const inProgressTickets = userTickets.filter(t => t.status === 'In Progress').length;
  const closedTickets = userTickets.filter(t => t.status === 'Closed').length;

  return (
    <div className="dashboard">
      <h2>Welcome, {user.name}!</h2>
      <div className="dashboard-stats">
        <div className="stat-card"><h3>{userTickets.length}</h3><p>Total Tickets</p></div>
        <div className="stat-card"><h3>{openTickets}</h3><p>Open Tickets</p></div>
        <div className="stat-card"><h3>{inProgressTickets}</h3><p>In Progress</p></div>
        <div className="stat-card"><h3>{closedTickets}</h3><p>Closed Tickets</p></div>
      </div>
      <div className="dashboard-info">
        <h3>Your Information</h3>
        <div className="info-card">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Department:</strong> {user.department}</p>
          <p><strong>Employee ID:</strong> {user.employeeId}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;