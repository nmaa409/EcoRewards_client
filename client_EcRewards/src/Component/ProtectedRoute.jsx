// Component/ProtectedRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ user, children }) => {
  if (!user) {
    // المستخدم غير مسجل دخول، أعيده للصفحة Login
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default ProtectedRoute;
