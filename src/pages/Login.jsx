import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import LoginForm from '../components/auth/LoginForm';

const Login = ({ onLogin, error, loading, darkMode }) => {
  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={6} lg={5}>
          <LoginForm onLogin={onLogin} error={error} loading={loading} />
        </Col>
      </Row>
    </Container>
  );
};

export default Login;