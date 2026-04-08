import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Amplify, Auth } from 'aws-amplify/ui-react';

import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Expense Management</h1>
      </header>
      <main>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route 
            path="/" 
            element={
              <Auth>
                <Dashboard />
              </Auth>
            } 
          />
        </Routes>
      </main>
    </div>
  );
}

function Login() {
  return (
    <div className="login">
      <h2>Login to Expense Management</h2>
      <p>Please sign in to access your expense data.</p>
      {/* TODO: Add Cognito login form */}
    </div>
  );
}

function Dashboard() {
  return (
    <div className="dashboard">
      <h2>Expense Dashboard</h2>
      <div className="dashboard-content">
        <div className="stats-section">
          <h3>Quick Stats</h3>
          <div className="stats-grid">
            <div className="stat-card">
              <h4>Total Expenses</h4>
              <p className="stat-number">1,234</p>
            </div>
            <div className="stat-card">
              <h4>This Month</h4>
              <p className="stat-number">$456</p>
            </div>
          </div>
        </div>
        
        <div className="actions-section">
          <h3>Actions</h3>
          <div className="action-buttons">
            <button>View Expenses</button>
            <button>Manage Categories</button>
            <button>Add Expense</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
