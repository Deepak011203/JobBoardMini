import React, { useState } from 'react';
import { Form, Button, Alert, Card } from 'react-bootstrap';
import { LogIn, Mail, Lock } from 'lucide-react';

const LoginForm = ({ onLogin, error, loading }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <Card className="shadow">
      <Card.Body className="p-5">
        <div className="text-center mb-4">
          <LogIn size={48} className="text-primary mb-3" />
          <h2>Login to Your Account</h2>
          <p className="text-muted">Enter your credentials to access your dashboard</p>
        </div>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Email Address</Form.Label>
            <div className="input-group">
              <span className="input-group-text">
                <Mail size={20} />
              </span>
              <Form.Control
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label>Password</Form.Label>
            <div className="input-group">
              <span className="input-group-text">
                <Lock size={20} />
              </span>
              <Form.Control
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </Form.Group>

          <Button 
            variant="primary" 
            type="submit" 
            className="w-100 py-2" 
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </Button>
        </Form>

        <div className="text-center mt-4">
          <p className="mb-0">
            Don't have an account? <a href="/register" className="text-decoration-none">Register here</a>
          </p>
        </div>

        <div className="mt-4 p-3 bg-light rounded">
          <h6 className="mb-2">Demo Credentials:</h6>
          <p className="mb-1">
            <strong>Employee:</strong> employee@example.com / password123
          </p>
          <p className="mb-0">
            <strong>Admin:</strong> admin@example.com / admin123
          </p>
        </div>
      </Card.Body>
    </Card>
  );
};

export default LoginForm;