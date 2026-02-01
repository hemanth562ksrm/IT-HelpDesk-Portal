import React, { useState, useEffect, createContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import Dashboard from './Pages/Dashboard';
import SubmitTicket from './Pages/SubmitTicket';
import MyTickets from './Pages/MyTickets';
import AdminDashboard from './Pages/AdminDashboard';
import './Styles/main.css';

// Create global contexts to share state across the application without prop-drilling.
export const UserContext = createContext();
export const TicketContext = createContext();

function App() {
  const [user, setUser] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);

  // On initial load, check localStorage for existing data.
  useEffect(() => {
    const storedTickets = localStorage.getItem('tickets');
    const storedEmployees = localStorage.getItem('employees');
    const storedUser = localStorage.getItem('currentUser');
    
    if (storedTickets) setTickets(JSON.parse(storedTickets));
    if (storedEmployees) setEmployees(JSON.parse(storedEmployees));
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setIsAdmin(parsedUser.email === 'admin@techserve.com');
    }
  }, []);

  // Automatically save tickets to localStorage whenever the tickets state changes.
  useEffect(() => { 
    if (tickets.length > 0) localStorage.setItem('tickets', JSON.stringify(tickets)); 
  }, [tickets]);

  // Automatically save employees to localStorage.
  useEffect(() => { 
    if (employees.length > 0) localStorage.setItem('employees', JSON.stringify(employees)); 
  }, [employees]);

  // Save the currently logged-in user to localStorage.
  useEffect(() => {
    if (user) localStorage.setItem('currentUser', JSON.stringify(user));
    else localStorage.removeItem('currentUser');
  }, [user]);

  return (
    <UserContext.Provider value={{ user, setUser, isAdmin, setIsAdmin }}>
      <TicketContext.Provider value={{ tickets, setTickets, employees, setEmployees }}>
        <Router>
          <div className="app">
            <Navbar />
            <div className="container">
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
                <Route path="/submit-ticket" element={user ? <SubmitTicket /> : <Navigate to="/login" />} />
                <Route path="/my-tickets" element={user ? <MyTickets /> : <Navigate to="/login" />} />
                <Route path="/admin" element={isAdmin ? <AdminDashboard /> : <Navigate to="/login" />} />
                <Route path="/" element={<Navigate to="/login" />} />
              </Routes>
            </div>
          </div>
        </Router>
      </TicketContext.Provider>
    </UserContext.Provider>
  );
}

export default App;