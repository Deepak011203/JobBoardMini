import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import JobCard from './components/common/JobCard';
import ProtectedRoute from './components/common/ProtectedRoute';
import LoginForm from './components/auth/LoginForm';
import RegisterForm from './components/auth/RegisterForm';
// import Dashboard from './components/employee/Dashboard';
import JobApplication from './components/employee/JobApplication';
import AppliedJobs from './components/employee/AppliedJobs';
import AdminDashboard from './components/admin/AdminDashboard'; //  KEEP THIS
import JobForm from './components/admin/JobForm';
import ApplicationsList from './components/admin/ApplicationList';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import Login from './pages/Login';
import Register from './pages/Register';
import EmployeeDashboard from './pages/EmployeeDashboard';
//  Removed duplicate: import AdminDashboard from './pages/AdminDashboard';
import { jobs, users, applications } from './data/mockData';
import './App.css';
// import Dashboard from './components/employee/Dashboard';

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

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.body.classList.add('dark-mode');
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  // Logout
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  // Login
  const handleLogin = (email, password) => {
    setLoading(true);
    setError('');
    
    setTimeout(() => {
      const foundUser = appState.users.find(u => u.email === email && u.password === password);
      if (foundUser) {
        setUser(foundUser);
        localStorage.setItem('user', JSON.stringify(foundUser));
        setError('');
      } else {
        setError('Invalid email or password');
      }
      setLoading(false);
    }, 1000);
  };

  // Register
  const handleRegister = (userData) => {
    setLoading(true);
    setError('');
    
    setTimeout(() => {
      const emailExists = appState.users.some(u => u.email === userData.email);
      if (emailExists) {
        setError('Email already exists');
      } else {
        const newUser = {
          id: Math.max(...appState.users.map(u => u.id), 0) + 1,
          email: userData.email,
          password: userData.password,
          role: 'employee',
          name: userData.name,
          phone: userData.phone,
          resume: userData.resume
        };
        
        setAppState(prev => ({
          ...prev,
          users: [...prev.users, newUser]
        }));
        
        setUser(newUser);
        localStorage.setItem('user', JSON.stringify(newUser));
        setError('');
      }
      setLoading(false);
    }, 1000);
  };

  // Apply for job
  const handleApply = (jobId, coverLetter, resume) => {
    const newApplication = {
      id: Math.max(...appState.applications.map(a => a.id), 0) + 1,
      jobId,
      userId: user.id,
      status: 'Pending',
      appliedDate: new Date().toISOString().split('T')[0],
      coverLetter,
      resume
    };
    
    setAppState(prev => ({
      ...prev,
      applications: [...prev.applications, newApplication]
    }));
    
    alert('Application submitted successfully!');
  };

  // Add job
  const handleAddJob = (jobData) => {
    const newJob = {
      id: Math.max(...appState.jobs.map(j => j.id), 0) + 1,
      ...jobData,
      postedDate: new Date().toISOString().split('T')[0]
    };
    
    setAppState(prev => ({
      ...prev,
      jobs: [...prev.jobs, newJob]
    }));
  };

  // Edit job
  const handleEditJob = (jobId, jobData) => {
    setAppState(prev => ({
      ...prev,
      jobs: prev.jobs.map(job =>
        job.id === jobId ? { ...job, ...jobData } : job
      )
    }));
  };

  // Delete job
   const handleDeleteJob = (jobId) => {
    if (window.confirm('Are you sure you want to delete this job?')) { 
      setAppState(prev => ({
        ...prev,
        jobs: prev.jobs.filter(job => job.id !== jobId),
        applications: prev.applications.filter(app => app.jobId !== jobId)
      }));
    }
  };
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
                  onEdit={(job) => {
                    alert(`Edit job: ${job.title}`); 
                  }}
                  onDelete={(jobId) => handleDeleteJob(jobId)}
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
            <Route 
              path="/register" 
              element={
                user ? <Navigate to="/" replace /> : 
                <Register 
                  onRegister={handleRegister} 
                  error={error} 
                  loading={loading} 
                  darkMode={darkMode}
                />
              } 
            />
            {/* Employee Dashboard (protected) */}
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute user={user} role="employee">
                  <EmployeeDashboard 
                    user={user} 
                    applications={userApplications} 
                    jobs={appState.jobs} 
                    onApply={handleApply}
                    darkMode={darkMode}
                  />
                </ProtectedRoute>
              } 
            />
            {/* Admin Dashboard (protected) */}
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute user={user} role="admin">
                  <AdminDashboard 
                    users={appState.users} 
                    jobs={appState.jobs} 
                    applications={appState.applications} 
                    onAddJob={handleAddJob}
                    onEditJob={handleEditJob}   
                    onDeleteJob={handleDeleteJob}
                    darkMode={darkMode}
                  />
                </ProtectedRoute>
              } 
            />
            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        
        <Footer darkMode={darkMode} />
      </div>
    </Router>
  );
}

export default App;
