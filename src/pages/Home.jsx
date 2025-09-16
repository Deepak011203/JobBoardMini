import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Search, Briefcase, Users, ArrowRight } from 'lucide-react';

const Home = ({ darkMode }) => {
  return (
    <div>
      {/* Hero Section */}
      <section className={`py-5 ${darkMode ? 'bg-dark text-light' : 'bg-primary text-light'}`}>
        <Container>
          <Row className="align-items-center min-vh-50">
            <Col lg={6}>
              <h1 className="display-4 fw-bold mb-4">
                Find Your Dream Job Today
              </h1>
              <p className="lead mb-4">
                Connect with top employers and discover opportunities that match your skills and aspirations.
              </p>
              <div className="d-flex gap-3">
                <Button variant="light" size="lg" href="/jobs">
                  Browse Jobs <ArrowRight size={20} className="ms-1" />
                </Button>
                <Button variant="outline-light" size="lg" href="/register">
                  Create Account
                </Button>
              </div>
            </Col>
            <Col lg={6} className="text-center">
              <img 
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80" 
                alt="Job search" 
                className="img-fluid rounded shadow"
                style={{ maxHeight: '400px' }}
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="fw-bold">Why Choose Our Job Board?</h2>
              <p className="lead text-muted">We connect talented professionals with great opportunities</p>
            </Col>
          </Row>
          
          <Row>
            <Col md={4} className="mb-4">
              <Card className={`h-100 text-center border-0 shadow-sm ${darkMode ? 'bg-dark text-light' : ''}`}>
                <Card.Body className="p-4">
                  <div className="bg-primary rounded-circle d-inline-flex p-3 mb-3">
                    <Search size={32} className="text-white" />
                  </div>
                  <Card.Title>Easy Job Search</Card.Title>
                  <Card.Text>
                    Find jobs that match your skills and preferences with our advanced search filters.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            
            <Col md={4} className="mb-4">
              <Card className={`h-100 text-center border-0 shadow-sm ${darkMode ? 'bg-dark text-light' : ''}`}>
                <Card.Body className="p-4">
                  <div className="bg-success rounded-circle d-inline-flex p-3 mb-3">
                    <Briefcase size={32} className="text-white" />
                  </div>
                  <Card.Title>Employer Solutions</Card.Title>
                  <Card.Text>
                    Post jobs, manage applications, and find the perfect candidates for your company.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            
            <Col md={4} className="mb-4">
              <Card className={`h-100 text-center border-0 shadow-sm ${darkMode ? 'bg-dark text-light' : ''}`}>
                <Card.Body className="p-4">
                  <div className="bg-info rounded-circle d-inline-flex p-3 mb-3">
                    <Users size={32} className="text-white" />
                  </div>
                  <Card.Title>Career Growth</Card.Title>
                  <Card.Text>
                    Access resources and opportunities to advance your career and develop new skills.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className={`py-5 ${darkMode ? 'bg-secondary text-light' : 'bg-light'}`}>
        <Container>
          <Row className="text-center">
            <Col lg={8} className="mx-auto">
              <h2 className="fw-bold mb-3">Ready to Take the Next Step?</h2>
              <p className="lead mb-4">
                Join thousands of professionals who have found their dream jobs through our platform.
              </p>
              <Button variant="primary" size="lg" href="/register">
                Get Started Today
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Home;