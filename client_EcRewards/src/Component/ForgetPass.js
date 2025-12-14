import React, { useState, useEffect } from 'react';
import { Container, Form, Button, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import bgImage from './mm.jpg';

const ForgotPassword = ({ language }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  // الترجمات
  const t = {
    en: {
      title: "Forgot Password",
      emailLabel: "Email address",
      emailPlaceholder: "Enter email",
      sendOTP: "Send OTP",
      sending: "Sending...",
      otpSent: "OTP sent to your email",
      errorSending: "Error sending OTP"
    },
    ar: {
      title: "نسيت كلمة المرور",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "أدخل البريد الإلكتروني",
      sendOTP: "إرسال رمز التحقق",
      sending: "جارٍ الإرسال...",
      otpSent: "تم إرسال رمز التحقق إلى بريدك الإلكتروني",
      errorSending: "حدث خطأ أثناء إرسال الرمز"
    }
  }[language || "en"];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsSubmitting(true);

    try {
      const res = await axios.post('http://localhost:5000/forgot-password', { email });
      if (res.data.success) {
        setSuccess(t.otpSent);
        localStorage.setItem('resetEmail', email);
        setTimeout(() => navigate('/verify-otp'), 2000);
      }
    } catch (err) {
      setError(err.response?.data?.message || t.errorSending);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      dir={language === "ar" ? "rtl" : "ltr"}
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        position: 'relative',
      }}
    >
      {/* Overlay لتغميق الخلفية */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0.5)',
        zIndex: 1
      }}></div>

      <Container className="py-5" style={{ zIndex: 2 }}>
        <div className="mx-auto" style={{ maxWidth: '450px' }}>
          <h1 className="text-center display-5 fw-bold mb-5 text-white">{t.title}</h1>

          <div className="rounded-4 p-4" style={{
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
            border: '1px solid rgba(255,255,255,0.18)',
          }}>
            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label className="text-white">{t.emailLabel}</Form.Label>
                <Form.Control
                  type="email"
                  placeholder={t.emailPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{ background: 'rgba(255,255,255,0.8)' }}
                />
              </Form.Group>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-100"
                variant="success"
              >
                {isSubmitting ? t.sending : t.sendOTP}
              </Button>

              <div className={`d-flex justify-content-between mt-3 ${language === "ar" ? "flex-row-reverse" : ""}`}>
                <Button
                  variant="link"
                  className="text-white p-0"
                  onClick={() => navigate('/login')}
                >
                  {language === "ar" ? "تسجيل الدخول؟" : "Back to Login"}
                </Button>
              </div>
            </Form>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ForgotPassword;
