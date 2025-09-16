import React, { useState } from 'react';
import { Container, Tabs, Tab } from 'react-bootstrap';
import Dashboard from '../components/employee/Dashboard';
import AppliedJobs from '../components/employee/AppliedJobs';
import JobApplication from '../components/employee/JobApplication';

const EmployeeDashboard = ({ user, applications, jobs, onApply, darkMode }) => {
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);

  const handleApply = (job) => {
    setSelectedJob(job);
    setShowApplicationModal(true);
  };

  const handleSubmitApplication = (jobId, coverLetter, resume) => {
    onApply(jobId, coverLetter, resume);
  };

  return (
    <Container className="py-4">
      <Tabs defaultActiveKey="dashboard" id="employee-tabs" className="mb-3">
        <Tab eventKey="dashboard" title="Dashboard">
          <Dashboard 
            user={user} 
            applications={applications} 
            jobs={jobs} 
            darkMode={darkMode}
          />
        </Tab>
        <Tab eventKey="applications" title="My Applications">
          <AppliedJobs 
            applications={applications} 
            jobs={jobs} 
            darkMode={darkMode}
          />
        </Tab>
      </Tabs>
      
      <JobApplication
        job={selectedJob}
        show={showApplicationModal}
        onHide={() => setShowApplicationModal(false)}
        onSubmit={handleSubmitApplication}
        darkMode={darkMode}
      />
    </Container>
  );
};

export default EmployeeDashboard;