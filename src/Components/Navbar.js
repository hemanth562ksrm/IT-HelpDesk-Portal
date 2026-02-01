import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserContext } from '../App';

// Navigation bar component that changes links based on user login status.
const Navbar = () => {
  const { user, setUser, isAdmin } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null); // Clear user from state
    navigate('/login'); // Redirect to login page
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/dashboard">IT HelpDesk Portal</Link>
      </div>
      <div className="nav-links">
        {user ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/submit-ticket">Submit Ticket</Link>
            <Link to="/my-tickets">My Tickets</Link>
            {isAdmin && <Link to="/admin">Admin Panel</Link>}
            <span className="user-info">{user.name}</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;