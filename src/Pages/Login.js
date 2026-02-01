import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext, TicketContext } from '../App';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { setUser, setIsAdmin } = useContext(UserContext);
  const { employees } = useContext(TicketContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    // Check for hardcoded admin credentials
    if (email === 'admin@techserve.com' && password === 'admin123') {
      const adminUser = { name: 'Admin', email: 'admin@techserve.com', department: 'IT', employeeId: 'ADMIN001' };
      setUser(adminUser); setIsAdmin(true); navigate('/admin'); return;
    }
    
    // Check for employee credentials
    const employee = employees.find(emp => emp.email === email && emp.password === password);
    if (employee) { 
      const { password, ...userWithoutPassword } = employee; 
      setUser(userWithoutPassword); setIsAdmin(false); navigate('/dashboard'); 
    } else { 
      setError('Invalid email or password'); 
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>Login</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group"><label htmlFor="email">Email</label><input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
          <div className="form-group"><label htmlFor="password">Password</label><input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
          <button type="submit" className="btn btn-primary">Login</button>
        </form>
        <p>Don't have an account? <a href="/signup">Sign up</a></p>
      </div>
    </div>
  );
};

export default Login;