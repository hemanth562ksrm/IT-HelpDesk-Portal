import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { TicketContext } from '../App';

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', department: '', employeeId: '' });
  const [error, setError] = useState('');
  const { setEmployees } = useContext(TicketContext);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault(); setError('');
    if (!formData.name || !formData.email || !formData.password || !formData.department || !formData.employeeId) { setError('Please fill in all fields'); return; }
    const storedEmployees = localStorage.getItem('employees'); const employees = storedEmployees ? JSON.parse(storedEmployees) : [];
    if (employees.find(emp => emp.email === formData.email)) { setError('Email already registered'); return; }
    employees.push(formData); setEmployees(employees); localStorage.setItem('employees', JSON.stringify(employees)); navigate('/login');
  };

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>Employee Registration</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group"><label htmlFor="name">Full Name</label><input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required /></div>
          <div className="form-group"><label htmlFor="email">Email</label><input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required /></div>
          <div className="form-group"><label htmlFor="password">Password</label><input type="password" id="password" name="password" value={formData.password} onChange={handleChange} required /></div>
          <div className="form-group"><label htmlFor="department">Department</label><input type="text" id="department" name="department" value={formData.department} onChange={handleChange} required /></div>
          <div className="form-group"><label htmlFor="employeeId">Employee ID</label><input type="text" id="employeeId" name="employeeId" value={formData.employeeId} onChange={handleChange} required /></div>
          <button type="submit" className="btn btn-primary">Register</button>
        </form>
        <p>Already have an account? <a href="/login">Login</a></p>
      </div>
    </div>
  );
};

export default Signup;