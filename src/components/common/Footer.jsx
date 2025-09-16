import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Heart, Github, Linkedin, Mail } from 'lucide-react';

const Footer = ({ darkMode }) => {
  return (
    <footer className={`py-4 mt-5 ${darkMode ? 'bg-dark text-light' : 'bg-light text-dark'}`}>
      <Container>
        <Row>
          <Col md={6}>
            <h5>JobBoard</h5>
            <p>Find your dream job or the perfect candidate with our platform.</p>
          </Col>
          <Col md={3}>
            <h6>Quick Links</h6>
            <ul className="list-unstyled">
              <li><a href="/" className="text-decoration-none">Home</a></li>
              <li><a href="/jobs" className="text-decoration-none">Browse Jobs</a></li>
              <li><a href="/login" className="text-decoration-none">Login</a></li>
              <li><a href="/register" className="text-decoration-none">Register</a></li>
            </ul>
          </Col>
          <Col md={3}>
            <h6>Connect With Us</h6>
            <div className="d-flex gap-3">
              <a href="#" className="text-decoration-none">
                <Github size={20} />
              </a>
              <a href="#" className="text-decoration-none">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-decoration-none">
                <Mail size={20} />
              </a>
            </div>
          </Col>
        </Row>
        <hr />
        <Row>
          <Col className="text-center">
            <p className="mb-0">
              Made with <Heart size={16} className="text-danger" /> by JobBoard Team
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;