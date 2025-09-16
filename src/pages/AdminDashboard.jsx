import React, { useState } from 'react';
import { Container, Tabs, Tab, Button } from 'react-bootstrap';
import { Plus } from 'lucide-react';
import AdminDashboard from '../components/admin/AdminDashboard';
import ApplicationsList from '../components/admin/ApplicationsList';
import JobForm from '../components/admin/JobForm';
import JobCard from '../components/common/JobCard';

const AdminDashboardPage = ({ users, jobs, applications, onAddJob, onEditJob, onDeleteJob, darkMode }) => {
  const [showJobForm, setShowJobForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);

  // ✅ Called when a new job is added
  const handleAddJob = (jobData) => {
    onAddJob(jobData); // parent App handles state update
    setShowJobForm(false);
  };

  // ✅ Called when an existing job is edited
  const handleEditJob = (jobData) => {
    onEditJob(editingJob.id, jobData); // parent App updates job
    setEditingJob(null);
  };

  // ✅ Called when admin deletes a job
  const handleDeleteJob = (jobId) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      onDeleteJob(jobId); // parent App removes job
    }
  };

  // ✅ Open job form pre-filled for editing
  const openEditForm = (job) => {
    setEditingJob(job);
    setShowJobForm(true);
  };

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Admin Panel</h2>
        {/* ✅ Button to open "Add Job" form */}
        <Button onClick={() => setShowJobForm(true)}>
          <Plus size={18} className="me-1" /> Add New Job
        </Button>
      </div>
      
      <Tabs defaultActiveKey="overview" id="admin-tabs" className="mb-3">
        {/* ✅ Overview tab */}
        <Tab eventKey="overview" title="Overview">
          <AdminDashboard 
            users={users} 
            jobs={jobs} 
            applications={applications} 
            darkMode={darkMode}
          />
        </Tab>

        {/* ✅ Applications tab */}
        <Tab eventKey="applications" title="Applications">
          <ApplicationsList 
            applications={applications} 
            jobs={jobs} 
            users={users} 
            darkMode={darkMode}
          />
        </Tab>

        {/* ✅ Jobs management tab */}
        <Tab eventKey="jobs" title="Manage Jobs">
          <div className="row">
            {jobs.map(job => (
              <div key={job.id} className="col-md-6 col-lg-4 mb-4">
                <JobCard 
                  job={job} 
                  onEdit={openEditForm}        // ✅ Pass edit handler
                  onDelete={handleDeleteJob}   // ✅ Pass delete handler
                  userRole="admin"             // ✅ Enables Edit/Delete buttons
                  darkMode={darkMode}
                />
              </div>
            ))}
          </div>
        </Tab>
      </Tabs>
      
      {/* ✅ JobForm works for both Add and Edit modes */}
      <JobForm
        show={showJobForm}
        onHide={() => {
          setShowJobForm(false);
          setEditingJob(null);
        }}
        onSubmit={editingJob ? handleEditJob : handleAddJob}
        job={editingJob} // if editing, pass job to pre-fill form
        darkMode={darkMode}
      />
    </Container>
  );
};

export default AdminDashboardPage;
