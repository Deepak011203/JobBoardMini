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

  const handleAddJob = (jobData) => {
    onAddJob(jobData);
    setShowJobForm(false);
  };

  const handleEditJob = (jobData) => {
    onEditJob(editingJob.id, jobData);
    setEditingJob(null);
  };

  const handleDeleteJob = (jobId) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      onDeleteJob(jobId);
    }
  };

  const openEditForm = (job) => {
    setEditingJob(job);
    setShowJobForm(true);
  };

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Admin Panel</h2>
        <Button onClick={() => setShowJobForm(true)}>
          <Plus size={18} className="me-1" /> Add New Job
        </Button>
      </div>
      
      <Tabs defaultActiveKey="overview" id="admin-tabs" className="mb-3">
        <Tab eventKey="overview" title="Overview">
          <AdminDashboard 
            users={users} 
            jobs={jobs} 
            applications={applications} 
            darkMode={darkMode}
          />
        </Tab>
        <Tab eventKey="applications" title="Applications">
          <ApplicationsList 
            applications={applications} 
            jobs={jobs} 
            users={users} 
            darkMode={darkMode}
          />
        </Tab>
        <Tab eventKey="jobs" title="Manage Jobs">
          <div className="row">
            {jobs.map(job => (
              <div key={job.id} className="col-md-6 col-lg-4 mb-4">
                <JobCard 
                  job={job} 
                  onEdit={openEditForm}
                  onDelete={handleDeleteJob}
                  userRole="admin"
                  darkMode={darkMode}
                />
              </div>
            ))}
          </div>
        </Tab>
      </Tabs>
      
      <JobForm
        show={showJobForm}
        onHide={() => {
          setShowJobForm(false);
          setEditingJob(null);
        }}
        onSubmit={editingJob ? handleEditJob : handleAddJob}
        job={editingJob}
        darkMode={darkMode}
      />
    </Container>
  );
};

export default AdminDashboardPage;