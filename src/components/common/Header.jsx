import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { LogOut, User, Briefcase, Moon, Sun } from 'lucide-react';

const Header = ({ user, onLogout, onToggleTheme, darkMode }) => {
  return (
    <Navbar bg={darkMode ? "dark" : "light"} variant={darkMode ? "dark" : "light"} expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand href="/" className="d-flex align-items-center">
          <Briefcase className="me-2" size={24} />
          <span className="fw-bold">JobBoard</span>
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="/jobs">Jobs</Nav.Link>
            {user && user.role === 'employee' && (
              <Nav.Link href="/dashboard">Dashboard</Nav.Link>
            )}
            {user && user.role === 'admin' && (
              <Nav.Link href="/admin">Admin Panel</Nav.Link>
            )}
          </Nav>
          
          <Nav className="d-flex align-items-center">
            <Button 
              variant="outline-secondary" 
              className="me-2" 
              onClick={onToggleTheme}
              size="sm"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </Button>
            
            {user ? (
              <>
                <Navbar.Text className="me-2">
                  Signed in as: <span className="fw-bold">{user.name}</span>
                </Navbar.Text>
                <Button variant="outline-danger" onClick={onLogout} size="sm">
                  <LogOut size={18} className="me-1" /> Logout
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline-primary" href="/login" className="me-2" size="sm">
                  <User size={18} className="me-1" /> Login
                </Button>
                <Button variant="primary" href="/register" size="sm">
                  Register
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;