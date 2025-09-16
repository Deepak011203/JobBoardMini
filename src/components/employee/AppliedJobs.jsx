import React from 'react';
import { Card, Badge, Table, Alert } from 'react-bootstrap';
import { Briefcase, Calendar, MapPin, Building } from 'lucide-react';

const AppliedJobs = ({ applications, jobs, darkMode }) => {
  const getStatusVariant = (status) => {
    switch(status) {
      case 'Accepted': return 'success';
      case 'Rejected': return 'danger';
      case 'Pending': return 'warning';
      default: return 'secondary';
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>My Applications</h2>
        <Badge bg="primary" className="fs-6 p-2">
          {applications.length} Applications
        </Badge>
      </div>
      
      {applications.length > 0 ? (
        <Card className={darkMode ? 'bg-dark text-light' : ''}>
          <Card.Body className="p-0">
            <Table responsive striped bordered hover variant={darkMode ? 'dark' : ''}>
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Company</th>
                  <th>Location</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {applications.map(app => {
                  const job = jobs.find(j => j.id === app.jobId);
                  if (!job) return null;
                  
                  return (
                    <tr key={app.id}>
                      <td>
                        <div className="d-flex align-items-center">
                          <Briefcase size={16} className="me-2" />
                          {job.title}
                        </div>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <Building size={16} className="me-2" />
                          {job.company}
                        </div>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <MapPin size={16} className="me-2" />
                          {job.location}
                        </div>
                      </td>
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
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      ) : (
        <Alert variant="info" className="text-center">
          <Briefcase size={48} className="mb-3" />
          <h4>No Applications Yet</h4>
          <p>You haven't applied to any jobs yet. Start browsing available positions to apply.</p>
          <a href="/jobs" className="btn btn-primary">
            Browse Jobs
          </a>
        </Alert>
      )}
    </div>
  );
};

export default AppliedJobs;