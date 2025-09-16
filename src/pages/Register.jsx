import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import RegisterForm from '../components/auth/RegisterForm';

const Register = ({ onRegister, error, loading, darkMode }) => {
  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <RegisterForm onRegister={onRegister} error={error} loading={loading} />
        </Col>
      </Row>
    </Container>
  );
};

export default Register;