import { Container, Form, Button, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import React, { useState } from 'react';
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaUserShield } from "react-icons/fa"; // ✅ أيقونة الأدمن
import bgImage from './mm.jpg';

const Login = ({ language, setUser }) => {
  const [username, setUsername] = useState("");
  const [pass, setPass] = useState("");
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const t = {
    en: {
      title: "ECOREWARDS",
      username: "Username",
      password: "Password",
      login: "Login",
      loggingIn: "Logging in...",
      forgotPassword: "Forgot Password?",
      createAccount: "Create Account",
      admin: "Admin Login",
      errors: {
        usernameRequired: "Username is required.",
        passwordRequired: "Password is required.",
        invalidCredentials: "Incorrect username or password."
      }
    },
    ar: {
      title: "ECOREWARDS",
      username: "اسم المستخدم",
      password: "كلمة المرور",
      login: "تسجيل الدخول",
      loggingIn: "جارٍ تسجيل الدخول...",
      forgotPassword: "نسيت كلمة المرور؟",
      createAccount: "إنشاء حساب",
      admin: "تسجيل دخول الأدمن",
      errors: {
        usernameRequired: "اسم المستخدم مطلوب.",
        passwordRequired: "كلمة المرور مطلوبة.",
        invalidCredentials: "اسم المستخدم أو كلمة المرور غير صحيحة."
      }
    }
  }[language || "en"];

  const handleSubmit = async (e) => {
  e.preventDefault();
  setGeneralError("");

  const validationErrors = {};
  if (!username.trim()) validationErrors.username = t.errors.usernameRequired;
  if (!pass.trim()) validationErrors.pass = t.errors.passwordRequired;

  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  setErrors({});
  setLoading(true);

  try {
    const response = await axios.post("http://localhost:5000/login", {
      username,
      pass,
    });

    if (response.data.success) {
      // حفظ المستخدم في الذاكرة
      setUser(response.data.user);

      // حفظه في localStorage
      localStorage.setItem("user", JSON.stringify(response.data.user));
      localStorage.setItem("userId", response.data.user._id);

      // التوجيه الصحيح
      navigate("/");
      return;
    }

    setGeneralError(t.errors.invalidCredentials);

  } catch (error) {
    setGeneralError(error.response?.data?.message || t.errors.invalidCredentials);
  } finally {
    setLoading(false);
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
      {/* 🔹 أيقونة دخول الأدمن في الأعلى */}
      <div
        onClick={() => navigate("/AdminLogin")}
        title={t.admin}
        style={{
          position: "absolute",
          top: "20px",
          [language === "ar" ? "left" : "right"]: "20px",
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
        <FaUserShield size={24} color="white" />
      </div>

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
            {generalError && <Alert variant="danger">{generalError}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label className="text-white">{t.username}</Form.Label>
                <Form.Control
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  style={{ background: 'rgba(255,255,255,0.8)' }}
                />
                {errors.username && <div className="text-danger">{errors.username}</div>}
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label className="text-white">{t.password}</Form.Label>
                <Form.Control
                  type="password"
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  style={{ background: 'rgba(255,255,255,0.8)' }}
                />
                {errors.pass && <div className="text-danger">{errors.pass}</div>}
              </Form.Group>

              <Button
                variant="success"
                type="submit"
                className="w-100"
                disabled={loading}
              >
                {loading ? t.loggingIn : t.login}
              </Button>

              <div className={`d-flex justify-content-between mt-3 ${language === "ar" ? "flex-row-reverse" : ""}`}>
                <Link to="/forgot-password" className="text-white">
                  {t.forgotPassword}
                </Link>
                <Link to="/register" className="text-white">
                  {t.createAccount}
                </Link>
              </div>
            </Form>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Login;
