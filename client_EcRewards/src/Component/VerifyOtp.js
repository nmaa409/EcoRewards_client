import React, { useState } from 'react';
import { Container, Form, Button, Alert } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const VerifyOtp = () => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const email = localStorage.getItem('resetEmail');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const res = await axios.post('http://localhost:5000/verify-otp', {
        email,
        otp,
      });

      if (res.data.success) {
        setSuccess('OTP verified!');
        localStorage.setItem('verifiedOTP', otp);
        setTimeout(() => navigate('/ResetPass'), 1500);
      } else {
        setError('Invalid or expired OTP');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Server error');
    }
  };

  return (
    <Container className="py-5" style={{ maxWidth: '500px' }}>
      <h2>Enter OTP</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}
      <Form onSubmit={handleSubmit}>
        <Form.Group>
          <Form.Label>OTP Code</Form.Label>
          <Form.Control
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />
        </Form.Group>
        <Button className="mt-3" type="submit">Verify</Button>
      </Form>
    </Container>
  );
};

export default VerifyOtp;
