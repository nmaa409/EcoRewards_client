import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, ListGroup, Button, Form, Alert } from "react-bootstrap";
import { FiUser, FiMail, FiPhone, FiMapPin, FiCheckCircle, FiClock, FiTruck, FiPackage } from "react-icons/fi";
import bgImage from './mm.jpg'; // نفس الخلفية المستخدمة في اللوجن

const MyProfile = ({ language = "ar" }) => {
  const [userData, setUserData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState("");

  const nonEditableFields = ["full_name"];

  const translations = {
    ar: {
      title: "الملف الشخصي",
      basicInfo: "المعلومات الأساسية",
      fullName: "الاسم الكامل",
      email: "البريد الإلكتروني",
      phone: "رقم الهاتف",
      location: "الموقع",
      orderHistory: "سجل الطلبات",
      save: "حفظ التغييرات",
      edit: "تعديل الملف الشخصي",
      cancel: "إلغاء",
      steps: ["تم الاستلام", "قيد التنفيذ", "قيد الشحن", "مكتمل"],
      noOrders: "لا توجد طلبات حتى الآن."
    },
    en: {
      title: "User Profile",
      basicInfo: "Basic Information",
      fullName: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      location: "Location",
      orderHistory: "Order History",
      save: "Save Changes",
      edit: "Edit Profile",
      cancel: "Cancel",
      steps: ["Received", "Processing", "Shipping", "Completed"],
      noOrders: "No orders yet."
    }
  };

  const t = translations[language] || translations.en;

  const [orders, setOrders] = useState([]);

  useEffect(() => { 
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUserData(parsedUser);
    }
  }, []);

  useEffect(() => {
    if (!userData?._id) return;

    const fetchOrders = async () => {
      try {
        const res = await fetch(`http://localhost:5000/orders/${userData._id}`);
        const data = await res.json();
        setOrders(data);
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };

    fetchOrders();
  }, [userData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone") {
      const regex = /^[79]\d{0,7}$/;
      if (!regex.test(value) && value !== "") return;
    }
    setUserData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    const phoneRegex = /^[79]\d{7}$/;
    if (!phoneRegex.test(userData.phone)) {
      setError(language === "ar"
        ? "رقم الهاتف غير صالح. يجب أن يتكون من 8 أرقام ويبدأ بـ 7 أو 9."
        : "Invalid phone number. Must start with 7 or 9 and contain 8 digits."
      );
      return;
    }
    try {
      setError("");
      await fetch(`http://localhost:5000/api/user/${userData._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });
      alert(language === "ar" ? "✅ تم تحديث الملف الشخصي بنجاح!" : "✅ Profile updated successfully!");
      setIsEditing(false);
    } catch (err) {
      console.error(err);
      alert(language === "ar" ? "❌ حدث خطأ أثناء تحديث الملف" : "❌ Error updating profile");
    }
  };

  const stepIcons = [
    <FiPackage size={24} />,
    <FiClock size={24} />,
    <FiTruck size={24} />,
    <FiCheckCircle size={24} />
  ];

  const getStepColor = (stepIndex, orderStatus) => {
    const currentIndex = t.steps.indexOf(orderStatus);
    if (stepIndex < currentIndex) return "#28a745"; // أخضر
    if (stepIndex === currentIndex) return "#ffc107"; // أصفر
    return "#6c757d"; // رمادي
  };

  if (!userData) return <div>Loading...</div>;

  return (
    <div
      className="min-vh-100"
      dir={language === "ar" ? "rtl" : "ltr"}
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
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
        backdropFilter: 'blur(6px)',
        zIndex: 1
      }}></div>

      <Container className="py-5" style={{ zIndex: 2, position: 'relative' }}>
        {/* Header المستخدم */}
        <Row className="align-items-center mb-5"> {/* زيادة المسافة أسفل الهيدر */}
          <Col md="auto">
            <div style={{
              width: 70, height: 70, borderRadius: "50%", backgroundColor: "#145f3c",
              display: "flex", justifyContent: "center", alignItems: "center", color: "white", fontSize: 24
            }}>
              {userData.full_name ? userData.full_name.slice(0, 2).toUpperCase() : "U"}
            </div>
          </Col>
          <Col>
            <h1 style={{ color: "#ffffff", marginBottom: "0.5rem" }}>{t.title}</h1>
            <div className="text-white-50" style={{ marginBottom: "1rem" }}>
              {userData.full_name} — {userData.email}
            </div>
          </Col>
        </Row>

        <Row className="g-4 mb-5">
          {/* معلومات أساسية */}
          <Col lg={4}>
            <Card className="shadow-sm border-0" style={{
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.18)',
            }}>
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h3 style={{ color: "#ffffff" }}>{t.basicInfo}</h3>
                  {isEditing ? (
                    <Button variant="secondary" onClick={() => setIsEditing(false)}>{t.cancel}</Button>
                  ) : (
                    <Button variant="outline-light" onClick={() => setIsEditing(true)}>{t.edit}</Button>
                  )}
                </div>

                {error && <Alert variant="danger">{error}</Alert>}

                <ListGroup variant="flush">
                  {[ 
                    { icon: FiUser, label: t.fullName, name: "full_name", value: userData.full_name },
                    { icon: FiMail, label: t.email, name: "email", value: userData.email },
                    { icon: FiPhone, label: t.phone, name: "phone", value: userData.phone },
                    { icon: FiMapPin, label: t.location, name: "location", value: userData.location }
                  ].map((field, idx) => (
                    <ListGroup.Item 
                      key={idx} 
                      className="d-flex align-items-center gap-3 border-0 py-3" 
                      style={{ background: 'transparent' }}
                    >
                      <field.icon style={{ color: "#ffffff" }} />
                      <div className="w-100">
                        <small className="text-white-50">{field.label}</small>
                        {isEditing ? (
                          nonEditableFields.includes(field.name) ? (
                            <Form.Control
                              type="text"
                              value={field.value || ""}
                              disabled
                              style={{
                                background: 'rgba(255,255,255,0.2)',
                                color: '#ccc',
                                cursor: "not-allowed"
                              }}
                            />
                          ) : (
                            <Form.Control
                              type="text"
                              name={field.name}
                              value={field.value || ""}
                              onChange={handleChange}
                              style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}
                            />
                          )
                        ) : (
                          <div className="fw-bold text-white">{field.value}</div>
                        )}
                      </div>
                    </ListGroup.Item>
                  ))}
                </ListGroup>

                {isEditing && <Button className="mt-3" variant="success" onClick={handleSave}>{t.save}</Button>}
              </Card.Body>
            </Card>
          </Col>

          {/* سجل الطلبات مع Stepper */}
          <Col lg={8}>
            <Card className="shadow-sm border-0" style={{
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.18)',
            }}>
              <Card.Body>
                <h3 style={{ color: "#ffffff" }}>{t.orderHistory}</h3>
                {orders && orders.length > 0 ? (
                  orders.map((order) => (
                    <Card key={order._id} className="mb-4 shadow-sm" style={{ background: 'rgba(255,255,255,0.1)' }}>
                      <Card.Body>
                        <h5 className="text-white">{order.product}</h5>
                        <p className="text-white-50">{language === "ar" ? "تاريخ الطلب:" : "Order Date:"} {order.date}</p>
                        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
                          {t.steps.map((step, index) => (
                            <div key={index} style={{ textAlign: "center", flex: 1, position: "relative" }}>
                              <div style={{
                                width: 40, height: 40, borderRadius: "50%",
                                backgroundColor: getStepColor(index, order.status),
                                color: "white", display: "flex", alignItems: "center", justifyContent: "center",
                                margin: "0 auto", zIndex: 1
                              }}>
                                {stepIcons[index]}
                              </div>
                              {index < t.steps.length - 1 && (
                                <div style={{
                                  position: "absolute", top: 20, left: "50%", width: "100%", height: 4,
                                  backgroundColor: getStepColor(index, order.status), zIndex: 0, transform: "translateX(50%)"
                                }} />
                              )}
                              <small style={{ display: "block", marginTop: 8, color: '#fff' }}>{step}</small>
                            </div>
                          ))}
                        </div>
                      </Card.Body>
                    </Card>
                  ))
                ) : (
                  <div className="text-white-50">{t.noOrders}</div>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default MyProfile;
