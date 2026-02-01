// This file is included as per the project structure requirements
// In this implementation, ticket data is stored in localStorage
// This file can be used for initial data if needed

export const initialTickets = [
  {
    id: 'TK-DEMO-001',
    title: 'Computer not starting',
    description: 'My computer is not turning on. I have checked the power connection but nothing happens.',
    priority: 'High',
    department: 'Finance',
    employeeId: 'EMP001',
    employeeName: 'John Doe',
    status: 'Open',
    createdAt: new Date().toISOString()
  },
  {
    id: 'TK-DEMO-002',
    title: 'Printer not working',
    description: 'The printer on the 3rd floor is not printing. It shows an error message.',
    priority: 'Medium',
    department: 'HR',
    employeeId: 'EMP002',
    employeeName: 'Jane Smith',
    status: 'In Progress',
    createdAt: new Date().toISOString()
  }
];