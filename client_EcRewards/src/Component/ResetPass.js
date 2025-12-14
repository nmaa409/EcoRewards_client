import React, { useState } from 'react';
import { Container, Form, Button, Alert } from 'react-bootstrap';
import axios from 'axios';

const ResetPassword = ({ language }) => {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [step, setStep] = useState(1); // 1: أدخل الإيميل، 2: أدخل كلمة المرور
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  // الترجمات
  const t = {
    en: {
      title: "Reset Password",
      emailLabel: "Email Address",
      emailPlaceholder: "Enter your email",
      continue: "Continue",
      newPasswordLabel: "New Password",
      confirmPasswordLabel: "Confirm New Password",
      passwordHelp: "Must be at least 8 characters and include uppercase, lowercase, number, and symbol.",
      resetPassword: "Reset Password",
      emailRequired: "Please enter your email address",
      emailNotFound: "Email not found",
      passwordRequired: "Please enter a new password",
      passwordWeak: "Password must be 8–16 characters, include uppercase, lowercase, number, and special character.",
      confirmPasswordRequired: "Please confirm your password",
      passwordsMismatch: "Passwords do not match",
      passwordResetSuccess: "Password reset successfully! You can now login.",
      generalError: "Server error"
    },
    ar: {
      title: "إعادة تعيين كلمة المرور",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "أدخل البريد الإلكتروني",
      continue: "استمرار",
      newPasswordLabel: "كلمة المرور الجديدة",
      confirmPasswordLabel: "تأكيد كلمة المرور الجديدة",
      passwordHelp: "كلمة المرور يجب أن تكون 8–16 حرفًا، تحتوي على حرف كبير وصغير، رقم ورمز خاص.",
      resetPassword: "إعادة تعيين كلمة المرور",
      emailRequired: "يرجى إدخال البريد الإلكتروني",
      emailNotFound: "البريد الإلكتروني غير موجود",
      passwordRequired: "يرجى إدخال كلمة المرور الجديدة",
      passwordWeak: "يجب أن تكون كلمة المرور 8 أحرف على الأقل وتشمل حرف كبير وصغير ورقم ورمز",
      confirmPasswordRequired: "يرجى تأكيد كلمة المرور",
      passwordsMismatch: "كلمتا المرور غير متطابقتين",
      passwordResetSuccess: "تم إعادة تعيين كلمة المرور بنجاح! يمكنك الآن تسجيل الدخول.",
      generalError: "حدث خطأ في الخادم"
    }
  }[language || 'en'];

  // التحقق من قوة كلمة المرور
  const isStrongPassword = (password) => {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,16}$/.test(password);
  };

  // عند إرسال الإيميل
  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSuccess('');

    if (!email) {
      setErrors({ email: t.emailRequired });
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/reset-password-direct', { email, newPassword });
      if (res.data.success) {
        setStep(2);
      } else {
        setErrors({ email: t.emailNotFound });
      }
    } catch (err) {
      setErrors({ email: err.response?.data?.message || t.generalError });
    }
  };

  // عند إرسال كلمة المرور الجديدة
  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSuccess('');

    const validationErrors = {};

    if (!newPassword) validationErrors.newPassword = t.passwordRequired;
    else if (!isStrongPassword(newPassword)) validationErrors.newPassword = t.passwordWeak;

    if (!confirmPassword) validationErrors.confirmPassword = t.confirmPasswordRequired;
    else if (newPassword !== confirmPassword) validationErrors.confirmPassword = t.passwordsMismatch;

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const res = await axios.post('http://localhost:3000/reset-password-direct', {
        email,
        newPassword,
      });

      if (res.data.success) {
        setSuccess(t.passwordResetSuccess);
        setStep(3); // إخفاء النموذج بعد النجاح
      } else {
        setErrors({ general: res.data.message || t.generalError });
      }
    } catch (err) {
      setErrors({ general: err.response?.data?.message || t.generalError });
    }
  };

  return (
    <Container className="py-5" style={{ maxWidth: '500px' }} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <h2 className="mb-4">{t.title}</h2>

      {success && <Alert variant="success">{success}</Alert>}
      {errors.general && <Alert variant="danger">{errors.general}</Alert>}

      {step === 1 && (
        <Form onSubmit={handleEmailSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>{t.emailLabel}</Form.Label>
            <Form.Control
              type="email"
              placeholder={t.emailPlaceholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              isInvalid={!!errors.email}
            />
            <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
          </Form.Group>
          <Button variant="primary" type="submit">{t.continue}</Button>
        </Form>
      )}

      {step === 2 && (
        <Form onSubmit={handlePasswordSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>{t.newPasswordLabel}</Form.Label>
            <Form.Control
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              isInvalid={!!errors.newPassword}
            />
            <Form.Control.Feedback type="invalid">{errors.newPassword}</Form.Control.Feedback>
            <Form.Text className="text-muted">{t.passwordHelp}</Form.Text>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>{t.confirmPasswordLabel}</Form.Label>
            <Form.Control
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              isInvalid={!!errors.confirmPassword}
            />
            <Form.Control.Feedback type="invalid">{errors.confirmPassword}</Form.Control.Feedback>
          </Form.Group>

          <Button variant="success" type="submit">{t.resetPassword}</Button>
        </Form>
      )}
    </Container>
  );
};

export default ResetPassword;
