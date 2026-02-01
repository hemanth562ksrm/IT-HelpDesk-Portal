import React, { useState, useContext, useEffect } from 'react';
import { TicketContext } from '../App';
import AdminSidebar from '../Components/AdminSidebar';
import TicketCard from '../Components/TicketCard';

const AdminDashboard = () => {
  const { tickets, setTickets, employees } = useContext(TicketContext);
  const [activeTab, setActiveTab] = useState('tickets');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState('All');
  const [filterDepartment, setFilterDepartment] = useState('All');
  const [filteredTickets, setFilteredTickets] = useState(tickets);

  useEffect(() => {
    let result = tickets;
    if (searchTerm) result = result.filter(ticket => ticket.id.toLowerCase().includes(searchTerm.toLowerCase()) || ticket.title.toLowerCase().includes(searchTerm.toLowerCase()));
    if (filterPriority !== 'All') result = result.filter(ticket => ticket.priority === filterPriority);
    if (filterDepartment !== 'All') result = result.filter(ticket => ticket.department === filterDepartment);
    setFilteredTickets(result);
  }, [tickets, searchTerm, filterPriority, filterDepartment]);

  const handleUpdateStatus = (ticketId, newStatus) => {
    setTickets(tickets.map(ticket => ticket.id === ticketId ? { ...ticket, status: newStatus } : ticket));
  };

  const getUniqueDepartments = () => ['All', ...new Set(tickets.map(ticket => ticket.department))];

  return (
    <div className="admin-dashboard">
      <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="admin-content">
        {activeTab === 'tickets' && (
          <div>
            <h2>Manage Tickets</h2>
            <div className="admin-filters">
              <div className="filter-group"><label>Search:</label><input type="text" placeholder="Search by ID or title" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} /></div>
              <div className="filter-group"><label>Priority:</label><select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}><option value="All">All</option><option value="High">High</option><option value="Medium">Medium</option><option value="Low">Low</option></select></div>
              <div className="filter-group"><label>Department:</label><select value={filterDepartment} onChange={(e) => setFilterDepartment(e.target.value)}>{getUniqueDepartments().map(dept => <option key={dept} value={dept}>{dept}</option>)}</select></div>
            </div>
            <div className="tickets-container">{filteredTickets.length > 0 ? filteredTickets.map(ticket => <TicketCard key={ticket.id} ticket={ticket} onUpdateStatus={handleUpdateStatus} isEmployeeView={false} />) : <p>No tickets found matching the filters.</p>}</div>
          </div>
        )}
        {activeTab === 'employees' && (
          <div>
            <h2>Registered Employees</h2>
            <div className="employees-table-container">
              <table className="employees-table"><thead><tr><th>Name</th><th>Email</th><th>Department</th><th>Employee ID</th></tr></thead><tbody>{employees.map((employee, index) => <tr key={index}><td>{employee.name}</td><td>{employee.email}</td><td>{employee.department}</td><td>{employee.employeeId}</td></tr>)}</tbody></table>
              {employees.length === 0 && <p>No employees registered yet.</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;