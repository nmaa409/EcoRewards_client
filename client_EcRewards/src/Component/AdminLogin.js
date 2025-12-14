import React, { useState } from 'react';
import { Container, Form, Button, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FaUserAlt } from "react-icons/fa";
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import bgImage from './mm.jpg'; // ✅ نفس خلفية صفحة المستخدم

const AdminLogin = ({ theme, language, setIsAdmin }) => {
  const [admin_user, setAdmin_user] = useState('');
  const [admin_pass, setAdmin_pass] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // ✅ الترجمات
  const t = {
    en: {
      title: "ADMIN PORTAL",
      subtitle: "ECOREWARDS MANAGEMENT",
      usernameLabel: "Admin Username",
      passwordLabel: "Admin Password",
      loginButton: "Login",
      loggingIn: "Logging in...",
      forgotPassword: "Forgot password?",
      bothRequired: "Both username and password are required.",
      loginFailed: "Invalid admin credentials.",
      requestFailed: "Login request failed."
    },
    ar: {
      title: "بوابة الأدمن",
      subtitle: "إدارة نظام ECOREWARDS",
      usernameLabel: "اسم مستخدم الأدمن",
      passwordLabel: "كلمة مرور الأدمن",
      loginButton: "تسجيل الدخول",
      loggingIn: "جارٍ تسجيل الدخول...",
      forgotPassword: "نسيت كلمة المرور؟",
      bothRequired: "اسم المستخدم وكلمة المرور مطلوبان.",
      loginFailed: "بيانات الأدمن غير صحيحة.",
      requestFailed: "فشل طلب تسجيل الدخول."
    }
  }[language || 'en'];

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!admin_user || !admin_pass) {
      setError(t.bothRequired);
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/AdminLogin", {
        admin_user,
        admin_pass
      });

      if (res.status === 200) {
        navigate('/AdminBoard');
      } else {
        setError(res.data.message || t.loginFailed);
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || t.requestFailed);
    } finally {
      setLoading(false);
    }
  };


  setIsAdmin(true);
localStorage.setItem("isAdmin", "true");

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        position: 'relative'
      }}
    >
      {/* 🔹 طبقة شفافة فوق الخلفية */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0,0,0,0.5)',
          zIndex: 1
        }}
      ></div>

      <Container className="py-5" style={{ zIndex: 2 }}>
        <div className="mx-auto" style={{ maxWidth: '450px' }}>
          {/* العنوان */}
          <h1 className="text-center display-6 fw-bold text-white mb-2">
            {t.title}
          </h1>
          <p className="text-center text-white-50 mb-4">{t.subtitle}</p>



          {/* 🔙 أيقونة الرجوع لتسجيل دخول المستخدم */}
          <div
            onClick={() => navigate("/")}
            title={language === "ar" ? "تسجيل دخول المستخدم" : "User Login"}
            style={{
              position: "absolute",
              top: "20px",
              [language === "ar" ? "right" : "left"]: "20px",
              background: "rgba(255,255,255,0.2)",
              borderRadius: "50%",
              padding: "10px",
              cursor: "pointer",
              zIndex: 3,
              transition: "0.3s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.4)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.2)")}
          >
            <FaUserAlt size={22} color="white" />
          </div>


          {/* نموذج تسجيل الدخول */}
          <div
            className="rounded-4 p-4"
            style={{
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
              border: '1px solid rgba(255,255,255,0.18)',
            }}
          >
            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label className="text-white small">
                  {t.usernameLabel}
                </Form.Label>
                <Form.Control
                  type="text"
                  value={admin_user}
                  onChange={(e) => setAdmin_user(e.target.value)}
                  style={{
                    background: 'rgba(255,255,255,0.8)',
                    borderRadius: '8px'
                  }}
                />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label className="text-white small">
                  {t.passwordLabel}
                </Form.Label>
                <Form.Control
                  type="password"
                  value={admin_pass}
                  onChange={(e) => setAdmin_pass(e.target.value)}
                  style={{
                    background: 'rgba(255,255,255,0.8)',
                    borderRadius: '8px'
                  }}
                />
              </Form.Group>

              <Button
                variant="success"
                type="submit"
                className="w-100 fw-semibold"
                disabled={loading}
              >
                {loading ? t.loggingIn : t.loginButton}
              </Button>

              <div className="text-center mt-3">
                <a href="/forgot-password" className="text-white small">
                  {t.forgotPassword}
                </a>
              </div>
            </Form>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default AdminLogin;
