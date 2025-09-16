import React from 'react';
import { Row, Col, Card, Badge } from 'react-bootstrap';
import { Briefcase, CheckCircle, Clock, User } from 'lucide-react';
// ✅ Added chart imports
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const Dashboard = ({ user, applications, jobs, darkMode }) => {
  const pendingApps = applications.filter(app => app.status === 'Pending').length;
  const acceptedApps = applications.filter(app => app.status === 'Accepted').length;
  const rejectedApps = applications.filter(app => app.status === 'Rejected').length; // ✅ Added rejected count
  const totalApps = applications.length;

  const recentApplications = applications.slice(0, 3);

  // ✅ Chart data
  const chartData = [
    { name: 'Total', value: totalApps },
    { name: 'Pending', value: pendingApps },
    { name: 'Accepted', value: acceptedApps },
    { name: 'Rejected', value: rejectedApps }
  ];

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Employee Dashboard</h2>
        <Badge bg="primary" className="fs-6 p-2">
          <User size={16} className="me-1" /> {user.name}
        </Badge>
      </div>
      
      {/* ✅ Summary Cards */}
      <Row className="mb-4">
        <Col md={4} className="mb-3">
          <Card className={`text-center h-100 ${darkMode ? 'bg-dark text-light' : ''}`}>
            <Card.Body>
              <Briefcase size={36} className="text-primary mb-2" />
              <h3>{totalApps}</h3>
              <Card.Title>Total Applications</Card.Title>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4} className="mb-3">
          <Card className={`text-center h-100 ${darkMode ? 'bg-dark text-light' : ''}`}>
            <Card.Body>
              <Clock size={36} className="text-warning mb-2" />
              <h3>{pendingApps}</h3>
              <Card.Title>Pending Applications</Card.Title>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4} className="mb-3">
          <Card className={`text-center h-100 ${darkMode ? 'bg-dark text-light' : ''}`}>
            <Card.Body>
              <CheckCircle size={36} className="text-success mb-2" />
              <h3>{acceptedApps}</h3>
              <Card.Title>Accepted Applications</Card.Title>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* ✅ Added Bar Chart Section */}
      <Row className="mb-4">
        <Col>
          <Card className={darkMode ? 'bg-dark text-light' : ''}>
            <Card.Header>
              <h5 className="mb-0">Applications Overview</h5>
            </Card.Header>
            <Card.Body>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#8884d8" /> {/* ✅ Chart bar */}
                </BarChart>
              </ResponsiveContainer>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      
      {/* ✅ Recent Applications List */}
      <Row>
        <Col md={8}>
          <Card className={darkMode ? 'bg-dark text-light' : ''}>
            <Card.Header>
              <h5 className="mb-0">Recent Applications</h5>
            </Card.Header>
            <Card.Body>
              {recentApplications.length > 0 ? (
                <div className="list-group">
                  {recentApplications.map(app => {
                    const job = jobs.find(j => j.id === app.jobId);
                    return (
                      <div key={app.id} className={`list-group-item ${darkMode ? 'bg-secondary text-light' : ''}`}>
                        <div className="d-flex justify-content-between">
                          <h6 className="mb-1">{job?.title || 'Unknown Job'}</h6>
                          <Badge bg={
                            app.status === 'Accepted' ? 'success' : 
                            app.status === 'Rejected' ? 'danger' : 'warning'
                          }>
                            {app.status}
                          </Badge>
                        </div>
                        <p className="mb-1">{job?.company}</p>
                        <small>Applied on: {new Date(app.appliedDate).toLocaleDateString()}</small>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-muted">You haven't applied to any jobs yet.</p>
              )}
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4}>
          <Card className={darkMode ? 'bg-dark text-light' : ''}>
            <Card.Header>
              <h5 className="mb-0">Quick Actions</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-grid gap-2">
                <a href="/jobs" className="btn btn-primary">
                  Browse Jobs
                </a>
                <a href="/applications" className="btn btn-outline-primary">
                  View All Applications
                </a>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
