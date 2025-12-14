import { Container, Form, Button, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import React, { useState } from 'react';
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';
import bgImage from './mm.jpg';

const Registration = ({ language }) => {
  const [email, setEmail] = useState("");
  const [full_name, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [pass, setPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // الترجمات
  const t = {
    en: {
      title: "ECOREWARDS",
      email: "Email",
      fullName: "Full Name",
      username: "Username",
      password: "Password",
      confirmPassword: "Confirm Password",
      signUp: "Sign Up",
      haveAccount: "Have an account?",
      login: "Login",
      errors: {
        emailRequired: "Email is required.",
        emailInvalid: "Please enter a valid email address.",
        fullNameRequired: "Full name is required.",
        fullNameInvalid: "Full name must contain only letters (4–20 characters).",
        usernameRequired: "Username is required.",
        usernameInvalid: "Username must start with a letter and be 4–16 characters.",
        passwordRequired: "Password is required.",
        passwordWeak: "Password must be 8–16 characters, include uppercase, lowercase, number, and special character.",
        confirmPasswordRequired: "Please confirm your password.",
        passwordsMismatch: "Passwords do not match."
      }
    },
    ar: {
      title: "ECOREWARDS",
      email: "البريد الإلكتروني",
      fullName: "الاسم الكامل",
      username: "اسم المستخدم",
      password: "كلمة المرور",
      confirmPassword: "تأكيد كلمة المرور",
      signUp: "إنشاء حساب",
      haveAccount: "هل لديك حساب؟",
      login: "تسجيل الدخول",
      errors: {
        emailRequired: "البريد الإلكتروني مطلوب.",
        emailInvalid: "يرجى إدخال بريد إلكتروني صالح.",
        fullNameRequired: "الاسم الكامل مطلوب.",
        fullNameInvalid: "يجب أن يحتوي الاسم الكامل على أحرف فقط (4–20 حرف).",
        usernameRequired: "اسم المستخدم مطلوب.",
        usernameInvalid: "يجب أن يبدأ اسم المستخدم بحرف وأن يكون 4–16 حرفًا.",
        passwordRequired: "كلمة المرور مطلوبة.",
        passwordWeak: "كلمة المرور يجب أن تكون 8–16 حرفًا، تحتوي على حرف كبير وصغير، رقم ورمز خاص.",
        confirmPasswordRequired: "يرجى تأكيد كلمة المرور.",
        passwordsMismatch: "كلمتا المرور غير متطابقتين."
      }
    }
  }[language || "en"];

  const isStrongPassword = (password) => {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,16}$/;
    return regex.test(password);
  };

  const validateFields = () => {
    const newErrors = {};
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;

    if (!email.trim()) newErrors.email = t.errors.emailRequired;
    else if (!emailRegex.test(email)) newErrors.email = t.errors.emailInvalid;

    const fullNameRegex = /^[A-Za-z\u0600-\u06FF\s]{4,20}$/;
    if (!full_name.trim()) newErrors.full_name = t.errors.fullNameRequired;
    else if (!fullNameRegex.test(full_name)) newErrors.full_name = t.errors.fullNameInvalid;

    const usernameRegex = /^[A-Za-z][A-Za-z0-9_]{3,15}$/;
    if (!username.trim()) newErrors.username = t.errors.usernameRequired;
    else if (!usernameRegex.test(username)) newErrors.username = t.errors.usernameInvalid;

    if (!pass) newErrors.pass = t.errors.passwordRequired;
    else if (!isStrongPassword(pass)) newErrors.pass = t.errors.passwordWeak;

    if (!confirmPass) newErrors.confirmPass = t.errors.confirmPasswordRequired;
    else if (pass !== confirmPass) newErrors.confirmPass = t.errors.passwordsMismatch;

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateFields();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      const response = await axios.post("http://localhost:5000/api/register", {
        email,
        full_name,
        username,
        pass
      });

      if (response.data.success) {
        navigate("/login");
      }
    } catch (error) {
      const message =
        error.response?.data?.message ||
        (language === "ar" ? "فشل التسجيل." : "Registration failed.");
      setErrors({ general: message });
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
      {/* Overlay شفاف */}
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
            {errors.general && <Alert variant="danger">{errors.general}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label className="text-white">{t.email}</Form.Label>
                <Form.Control
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ background: 'rgba(255,255,255,0.8)' }}
                />
                {errors.email && <div className="text-danger">{errors.email}</div>}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="text-white">{t.fullName}</Form.Label>
                <Form.Control
                  type="text"
                  value={full_name}
                  onChange={(e) => setFullName(e.target.value)}
                  style={{ background: 'rgba(255,255,255,0.8)' }}
                />
                {errors.full_name && <div className="text-danger">{errors.full_name}</div>}
              </Form.Group>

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

              <Form.Group className="mb-3">
                <Form.Label className="text-white">{t.password}</Form.Label>
                <Form.Control
                  type="password"
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  style={{ background: 'rgba(255,255,255,0.8)' }}
                />
                {errors.pass && <div className="text-danger">{errors.pass}</div>}
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label className="text-white">{t.confirmPassword}</Form.Label>
                <Form.Control
                  type="password"
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                  style={{ background: 'rgba(255,255,255,0.8)' }}
                />
                {errors.confirmPass && <div className="text-danger">{errors.confirmPass}</div>}
              </Form.Group>

              <Button
                variant="success"
                type="submit"
                className="w-100"
                disabled={loading}
              >
                {loading ? (language === "ar" ? "جارٍ التسجيل..." : "Registering...") : t.signUp}
              </Button>

              <div className={`text-center mt-3 ${language === "ar" ? "text-end" : ""}`}>
                <span className="text-white">{t.haveAccount} </span>
                <Link to="/login" className="text-success">
                  {t.login}
                </Link>
              </div>
            </Form>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Registration;
