import React from 'react';
import { Card, Table, Badge, Button } from 'react-bootstrap';
import { Eye, Download, Calendar, User, Mail } from 'lucide-react';

const ApplicationsList = ({ applications, jobs, users, darkMode }) => {
  const getStatusVariant = (status) => {
    switch(status) {
      case 'Accepted': return 'success';
      case 'Rejected': return 'danger';
      case 'Pending': return 'warning';
      default: return 'secondary';
    }
  };

  const handleDownloadResume = (application) => {
    // In a real app, this would download the resume file
    alert(`Downloading resume for application #${application.id}`);
  };

  const handleViewDetails = (application) => {
    // In a real app, this would show application details
    alert(`Viewing details for application #${application.id}`);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Job Applications</h2>
        <Badge bg="primary" className="fs-6 p-2">
          {applications.length} Applications
        </Badge>
      </div>
      
      <Card className={darkMode ? 'bg-dark text-light' : ''}>
        <Card.Body className="p-0">
          <Table responsive striped bordered hover variant={darkMode ? 'dark' : ''}>
            <thead>
              <tr>
                <th>Applicant</th>
                <th>Job Title</th>
                <th>Company</th>
                <th>Applied Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map(app => {
                const job = jobs.find(j => j.id === app.jobId);
                const user = users.find(u => u.id === app.userId);
                
                if (!job || !user) return null;
                
                return (
                  <tr key={app.id}>
                    <td>
                      <div>
                        <div className="d-flex align-items-center">
                          <User size={16} className="me-2" />
                          {user.name}
                        </div>
                        <small className="text-muted">
                          <Mail size={14} className="me-1" />
                          {user.email}
                        </small>
                      </div>
                    </td>
                    <td>{job.title}</td>
                    <td>{job.company}</td>
                    <td>
                      <div className="d-flex align-items-center">
                        <Calendar size={16} className="me-2" />
                        {new Date(app.appliedDate).toLocaleDateString()}
                      </div>
                    </td>
                    <td>
                      <Badge bg={getStatusVariant(app.status)}>
                        {app.status}
                      </Badge>
                    </td>
                    <td>
                      <Button 
                        variant="outline-primary" 
                        size="sm" 
                        className="me-2"
                        onClick={() => handleViewDetails(app)}
                      >
                        <Eye size={16} />
                      </Button>
                      <Button 
                        variant="outline-success" 
                        size="sm"
                        onClick={() => handleDownloadResume(app)}
                      >
                        <Download size={16} />
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </div>
  );
};

export default ApplicationsList;