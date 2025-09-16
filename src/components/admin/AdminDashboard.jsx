import React from 'react';
import { Row, Col, Card, Badge, Table } from 'react-bootstrap';
import { Users, Briefcase, FileText, BarChart3 } from 'lucide-react';

const AdminDashboard = ({ users, jobs, applications, darkMode }) => {
  const activeJobs = jobs.filter(job => job.status === 'Active').length;
  const totalApplications = applications.length;
  const pendingApplications = applications.filter(app => app.status === 'Pending').length;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Admin Dashboard</h2>
        <Badge bg="primary" className="fs-6 p-2">
          <BarChart3 size={16} className="me-1" /> Overview
        </Badge>
      </div>
      
      <Row className="mb-4">
        <Col md={3} className="mb-3">
          <Card className={`text-center h-100 ${darkMode ? 'bg-dark text-light' : ''}`}>
            <Card.Body>
              <Users size={36} className="text-primary mb-2" />
              <h3>{users.filter(u => u.role === 'employee').length}</h3>
              <Card.Title>Registered Users</Card.Title>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={3} className="mb-3">
          <Card className={`text-center h-100 ${darkMode ? 'bg-dark text-light' : ''}`}>
            <Card.Body>
              <Briefcase size={36} className="text-success mb-2" />
              <h3>{jobs.length}</h3>
              <Card.Title>Total Jobs</Card.Title>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={3} className="mb-3">
          <Card className={`text-center h-100 ${darkMode ? 'bg-dark text-light' : ''}`}>
            <Card.Body>
              <FileText size={36} className="text-warning mb-2" />
              <h3>{totalApplications}</h3>
              <Card.Title>Total Applications</Card.Title>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={3} className="mb-3">
          <Card className={`text-center h-100 ${darkMode ? 'bg-dark text-light' : ''}`}>
            <Card.Body>
              <FileText size={36} className="text-info mb-2" />
              <h3>{pendingApplications}</h3>
              <Card.Title>Pending Applications</Card.Title>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      
      <Row>
        <Col md={6}>
          <Card className={darkMode ? 'bg-dark text-light' : ''}>
            <Card.Header>
              <h5 className="mb-0">Recent Job Postings</h5>
            </Card.Header>
            <Card.Body>
              {jobs.slice(0, 5).length > 0 ? (
                <Table responsive striped bordered hover variant={darkMode ? 'dark' : ''}>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Company</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {jobs.slice(0, 5).map(job => (
                      <tr key={job.id}>
                        <td>{job.title}</td>
                        <td>{job.company}</td>
                        <td>
                          <Badge bg={job.status === 'Active' ? 'success' : 'secondary'}>
                            {job.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <p className="text-muted">No job postings yet.</p>
              )}
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={6}>
          <Card className={darkMode ? 'bg-dark text-light' : ''}>
            <Card.Header>
              <h5 className="mb-0">Quick Actions</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-grid gap-2">
                <a href="/admin/jobs" className="btn btn-primary">
                  Manage Jobs
                </a>
                <a href="/admin/applications" className="btn btn-outline-primary">
                  View Applications
                </a>
                <a href="/admin/add-job" className="btn btn-success">
                  Add New Job
                </a>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AdminDashboard;