import React, { useState, useEffect } from 'react';
import { Navbar, Container, NavDropdown, Form } from 'react-bootstrap';
import { FiSettings, FiUser, FiSun, FiMoon, FiBook, FiLogIn, FiGlobe, FiSearch ,   FiLogOut } from 'react-icons/fi';
import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import MyProfile from './Component/MyProfile';
import Home from './Component/Home';
import Login from './Component/Login';
import Registeration from './Component/Registration';
import ForgetPass from './Component/ForgetPass';
import Details from './Component/Details';
import AdminLogin from './Component/AdminLogin';
import AdminBoard from './Component/AdminBoard';
import ResetPass from './Component/ResetPass';
import VerifyOtp from './Component/VerifyOtp';
import Footer from "./Component/Footer";
import Categories from "./Component/Categories";
import FeedbackModal from './Component/Feedback';
import AdminHome from './Component/AdminHome';
import WhatWeDo from "./Component/WhatWeDo";
import ProtectedRoute from './Component/ProtectedRoute';
import AdminFeedback from "./Component/AdminFeedback";
import './App.css';

function App() {
  const [username, setUsername] = useState('');
  const [language, setLanguage] = useState(localStorage.getItem("language") || "en");
  const [theme, setTheme] = useState('light');
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [user, setUser] = useState(null); // حالة تسجيل الدخول
  const [isAdmin, setIsAdmin] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();


  const hideHeaderFooter =
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/AdminLogin" ||
    location.pathname === "/forgot-password" ||
    location.pathname === "/verify-otp" ||
    location.pathname === "/ResetPass";


  const items = [
    "Plastic Bottles",
    "Paper Waste",
    "Metal Cans",
    "Glass Containers",
    "Electronics",
    "Organic Waste",
    "Cardboard",
    "Textiles",
    "Batteries",
    "Wood",
  ];

  const translations = {
    en: {
      home: "Home",
      whoWeAre: "Who we are",
      contact: "Contact us",
      whatWeDo: "What we do",
      login: "Login",
      myProfile: "My Profile",
      addAccount: "Add account",
      logout: "Logout",
      settings: "Settings",
      language: "Language",
      themeSwitcher: "Theme Switcher",
      lightMode: "Light Mode",
      darkMode: "Dark Mode",
      resetPassword: "Reset password",
      loginAdmin: "Login as Admin",
      search: "Search...",
      feedback: "Feedback",
      submit: "Submit",
      rateUs: "Rate us:"
    },
    ar: {
      home: "الرئيسية",
      whoWeAre: "من نحن",
      contact: "تواصل معنا",
      whatWeDo: "ماذا نفعل",
      login: "تسجيل الدخول",
      myProfile: "ملفي الشخصي",
      addAccount: "إضافة حساب",
      logout: "تسجيل الخروج",
      settings: "الإعدادات",
      language: "اللغة",
      themeSwitcher: "وضع المظهر",
      lightMode: "الوضع الفاتح",
      darkMode: "الوضع الداكن",
      resetPassword: "إعادة تعيين كلمة المرور",
      loginAdmin: "تسجيل دخول كمسؤول",
      search: "بحث...",
      feedback: "تقييم",
      submit: "إرسال",
      rateUs: "قيمنا:"
    }
  };

  const t = translations[language] || translations.en;

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    document.body.className = newTheme;
  };

  useEffect(() => {
    localStorage.setItem("language", language);
    const savedUser = localStorage.getItem("user");
    const savedAdmin = localStorage.getItem("isAdmin") === "true";
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedAdmin) setIsAdmin(true);
  }, [language]);





  const allowedKeywords = ["plastic", "paper", "wood","glass"]; // الكلمات المسموح بها

const handleSearchChange = (e) => {
  const value = e.target.value;
  setSearchQuery(value);

  if (value.length > 0) {
    // اقتراحات من العناصر المسموح بها فقط
    const filtered = items.filter(
      (item) =>
        allowedKeywords.includes(item.toLowerCase()) &&
        item.toLowerCase().includes(value.toLowerCase())
    );
    setSuggestions(filtered);
  } else {
    setSuggestions([]);
  }
};

const handleSuggestionClick = (item) => {
  setSearchQuery(item);
  setSuggestions([]);
  navigate(`/Categories?item=${encodeURIComponent(item)}`);
};

const handleSearchSubmit = (e) => {
  e.preventDefault();
  const query = searchQuery.trim().toLowerCase();

  if (allowedKeywords.includes(query)) {
    // الانتقال للصفحة فقط إذا كانت الكلمة مسموح بها
    navigate(`/Categories?item=${encodeURIComponent(query)}`);
  } else {
    // أي كلمة غير مسموح بها → يمكن عرض رسالة أو تجاهل
    alert("This keyword is not allowed.");
  }
  setSuggestions([]);
};

  return (
    <div className={theme} dir="ltr">
      {/* 🔹 أظهر الـ Navbar فقط إذا كان المستخدم مسجل دخول */}
      {!hideHeaderFooter && (user || isAdmin) && (
     <Navbar expand="lg" className="custom-navbar"style={{background: "transparent",boxShadow: "none",position: "absolute",top: 0,left: 0,width: "100%",padding: "15px 0",zIndex: 9999, }}>


  <Container>
<Navbar.Brand as={Link} to="/">ECOREWARDS</Navbar.Brand>

    <Navbar.Collapse id="basic-navbar-nav">
      <div className="me-auto nav-links-container">
        <Link to="/" className="mx-3">HOME</Link>
        <a href="#who-we-are" className="mx-3">WHO WE ARE</a>
        <Link to="/what-we-do" className="mx-3">WHAT WE DO</Link>
        <a href="#contact" className="mx-3">CONTANT</a>
      </div>


              {/* البحث */}
              <Form className="position-relative me-3" onSubmit={handleSearchSubmit}>
                <div className="input-group">
                  <Form.Control
                    type="search"
                    placeholder={t.search}
                    className="border-0 rounded-pill"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    style={{
                      backgroundColor: theme === 'dark' ? '#2c2c2c' : '#f8f9fa',
                      minWidth: '200px',
                      color: theme === 'dark' ? '#fff' : '#000'
                    }}
                  />
                  <button
                    className="btn btn-link"
                    type="submit"
                    style={{
                      position: 'absolute',
                      right: '10px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      zIndex: 5,
                      color: theme === 'dark' ? '#fff' : '#000'
                    }}
                  >
                    <FiSearch />
                  </button>
                </div>
              </Form>



 {/* أيقونات المستخدم والإعدادات */}
<div className="d-flex align-items-center gap-4">

  {/* أيقونة البروفايل */}
  <span 
    style={{ cursor: "pointer" , color: "#fff"}}
    onClick={() => navigate("/Myprofile")}
  >
    <FiUser className="fs-5" />
  </span>

  {/* الإعدادات */}
  <NavDropdown
    as="span"
    title={<FiSettings className=" fs-5" />}
    id="settings-dropdown"
    align="end"
    className="no-arrow"
  >
    <NavDropdown.Header>{t.language}</NavDropdown.Header>

    <NavDropdown.Item active={language === "en"} onClick={() => setLanguage("en")}>
      <FiGlobe className="me-2" /> English
    </NavDropdown.Item>

    <NavDropdown.Item active={language === "ar"} onClick={() => setLanguage("ar")}>
      <FiBook className="me-2" /> العربية
    </NavDropdown.Item>

    <NavDropdown.Divider />

    <NavDropdown.Header>{t.themeSwitcher}</NavDropdown.Header>

    <NavDropdown.Item onClick={() => handleThemeChange("light")}>
      <FiSun className="me-2" /> {t.lightMode}
    </NavDropdown.Item>

    <NavDropdown.Item onClick={() => handleThemeChange("dark")}>
      <FiMoon className="me-2" /> {t.darkMode}
    </NavDropdown.Item>

  </NavDropdown>

  {/* تسجيل الخروج */}
<FiLogOut
  size={20} // sets the icon size to 20px
  className="text-withe"
  style={{ cursor: "pointer", color: "#fff" }}
  onClick={() => {
    setUser(null);
    localStorage.removeItem('user');
    navigate('/login');
  }}
  title={t.logout}
/>
</div>      
</Navbar.Collapse>
</Container>
</Navbar>
)}
 


      <div style={{ width: "100%", padding: 0, margin: 0 }}>
        <Routes>
          {/* صفحات محمية */}
          <Route path="/" element={<ProtectedRoute user={user}><Home language={language} /></ProtectedRoute>} />
          <Route path="/Myprofile" element={<ProtectedRoute user={user}><MyProfile theme={theme} language={language} /></ProtectedRoute>} />

          {/* صفحات تسجيل دخول وتسجيل */}
          <Route path="/login" element={<Login setUser={setUser} theme={theme} language={language} />} />
          <Route path="/register" element={<Registeration theme={theme} language={language} />} />
          <Route path="/forgot-password" element={<ForgetPass theme={theme} language={language} />} />
          <Route path="/ResetPass" element={<ResetPass theme={theme} language={language} />} />
          <Route path="/verify-otp" element={<VerifyOtp theme={theme} language={language} />} />

          {/* باقي الصفحات */}
          <Route path="/Categories" element={<Categories theme={theme} language={language} />} />
          <Route path="/Details/:item" element={<Details theme={theme} language={language} />} />
          <Route path="/AdminLogin" element={<AdminLogin theme={theme} language={language} setIsAdmin={setIsAdmin} />} />
          <Route path="/AdminBoard" element={<AdminBoard theme={theme} language={language} />} />
          <Route path="/AdminHome" element={<AdminHome theme={theme} language={language} />} />
          <Route path="/what-we-do" element={<WhatWeDo language={language} isAdmin={true} />} />
          <Route path="/AdminFeedback" element={<AdminFeedback />} />
          
        </Routes>

        {/* 🔹 أظهر Footer فقط إذا كان المستخدم مسجل دخول */}
        {!hideHeaderFooter && (user || isAdmin) && <Footer language={language} />}

        {/* 🔹 أظهر Feedback فقط إذا كان المستخدم مسجل دخول */}
        {user && <FeedbackModal t={t} user={user} />}
      </div>
    </div>
    
  );

}

export default function AppWrapper() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}
