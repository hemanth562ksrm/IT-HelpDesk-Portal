import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// This is the entry point of the React application.
// It renders the main App component into the 'root' div in the HTML.
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);