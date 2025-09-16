import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import ProtectedRoute from './components/common/ProtectedRoute';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import Login from './pages/Login';
import Register from './pages/Register';
import EmployeeDashboard from './pages/EmployeeDashboard';
import AdminDashboard from './pages/AdminDashboard';
import { jobs, users, applications } from './data/mockData';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [appState, setAppState] = useState({
    jobs: [],
    users: [],
    applications: []
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  // Initialize app state with mock data
  useEffect(() => {
    setAppState({
      jobs: [...jobs],
      users: [...users],
      applications: [...applications]
    });
    
    // Check for saved user session
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // ... (other functions like handleLogin, handleRegister, etc.)

  const userApplications = appState.applications.filter(app => app.userId === user?.id);

  return (
    <Router>
      <div className="App">
        <Header 
          user={user} 
          onLogout={handleLogout} 
          onToggleTheme={() => setDarkMode(!darkMode)}
          darkMode={darkMode}
        />
        
        <main className="min-vh-100">
          <Routes>
            <Route path="/" element={<Home darkMode={darkMode} />} />
            <Route 
              path="/jobs" 
              element={
                <Jobs 
                  jobs={appState.jobs} 
                  user={user} 
                  onApply={handleApply}
                  onEdit={() => {}}
                  onDelete={() => {}}
                  darkMode={darkMode}
                />
              } 
            />
            <Route 
              path="/login" 
              element={
                user ? <Navigate to="/" replace /> : 
                <Login 
                  onLogin={handleLogin} 
                  error={error} 
                  loading={loading} 
                  darkMode={darkMode}
                />
              } 
            />
            {/* Add other routes here */}
          </Routes>
        </main>
        
        <Footer darkMode={darkMode} />
      </div>
    </Router>
  );
}

export default App;