import React, { useState, useContext } from 'react';
import { TicketContext, UserContext } from '../App';
import TicketCard from '../Components/TicketCard';

const MyTickets = () => {
  const { user } = useContext(UserContext);
  const { tickets } = useContext(TicketContext);
  const [filter, setFilter] = useState('All');
  const userTickets = tickets.filter(ticket => ticket.employeeId === user.employeeId);
  const filteredTickets = filter === 'All' ? userTickets : userTickets.filter(ticket => ticket.status === filter);

  return (
    <div className="my-tickets-page">
      <h2>My Tickets</h2>
      <div className="ticket-filters">
        <button className={filter === 'All' ? 'active' : ''} onClick={() => setFilter('All')}>All ({userTickets.length})</button>
        <button className={filter === 'Open' ? 'active' : ''} onClick={() => setFilter('Open')}>Open ({userTickets.filter(t => t.status === 'Open').length})</button>
        <button className={filter === 'In Progress' ? 'active' : ''} onClick={() => setFilter('In Progress')}>In Progress ({userTickets.filter(t => t.status === 'In Progress').length})</button>
        <button className={filter === 'Closed' ? 'active' : ''} onClick={() => setFilter('Closed')}>Closed ({userTickets.filter(t => t.status === 'Closed').length})</button>
      </div>
      <div className="tickets-container">
        {filteredTickets.length > 0 ? filteredTickets.map(ticket => <TicketCard key={ticket.id} ticket={ticket} isEmployeeView={true} />) : <p>No tickets found matching this filter.</p>}
      </div>
    </div>
  );
};

export default MyTickets;