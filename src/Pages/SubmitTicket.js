import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext, TicketContext } from '../App';
import TicketForm from '../Components/TicketForm';

const SubmitTicket = () => {
  const { user } = useContext(UserContext);
  const { tickets, setTickets } = useContext(TicketContext);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const navigate = useNavigate();

  const generateTicketId = () => `TK-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 7)}`.toUpperCase();

  const handleSubmit = (ticketData) => {
    const newTicket = { id: generateTicketId(), ...ticketData, employeeId: user.employeeId, employeeName: user.name, status: 'Open', createdAt: new Date().toISOString() };
    setTickets([...tickets, newTicket]); setTicketId(newTicket.id); setSubmitSuccess(true);
  };

  if (submitSuccess) {
    return (
      <div className="submit-success">
        <h2>Ticket Submitted Successfully!</h2>
        <p>Your ticket ID is: <strong>{ticketId}</strong></p>
        <p>Please save this ID for future reference.</p>
        <div className="success-actions">
          <button className="btn btn-primary" onClick={() => navigate('/my-tickets')}>View My Tickets</button>
          <button className="btn btn-secondary" onClick={() => setSubmitSuccess(false)}>Submit Another Ticket</button>
        </div>
      </div>
    );
  }

  return (
    <div className="submit-ticket-page">
      <h2>Submit New Ticket</h2>
      <TicketForm onSubmit={handleSubmit} />
    </div>
  );
};

export default SubmitTicket;