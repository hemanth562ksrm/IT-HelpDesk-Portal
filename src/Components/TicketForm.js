import React, { useState } from 'react';

// A form component for submitting or editing a ticket.
const TicketForm = ({ onSubmit, initialData = {} }) => {
  const [title, setTitle] = useState(initialData.title || '');
  const [description, setDescription] = useState(initialData.description || '');
  const [priority, setPriority] = useState(initialData.priority || 'Medium');
  const [department, setDepartment] = useState(initialData.department || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !description || !department) {
      alert('Please fill in all required fields.');
      return;
    }
    onSubmit({ title, description, priority, department });
    // Reset form if it's for a new ticket, not an edit
    if (!initialData.id) {
      setTitle(''); setDescription(''); setPriority('Medium'); setDepartment('');
    }
  };

  return (
    <form className="ticket-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Issue Title</label>
        <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Brief description of the issue" required />
      </div>
      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Detailed description of the issue" rows="5" required />
      </div>
      <div className="form-group">
        <label htmlFor="priority">Priority</label>
        <select id="priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>
      <div className="form-group">
        <label htmlFor="department">Department</label>
        <input type="text" id="department" value={department} onChange={(e) => setDepartment(e.target.value)} placeholder="Your department" required />
      </div>
      <button type="submit" className="btn btn-primary">{initialData.id ? 'Update Ticket' : 'Submit Ticket'}</button>
    </form>
  );
};

export default TicketForm;