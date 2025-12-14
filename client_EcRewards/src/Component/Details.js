import React, { useState } from "react";
import { Container, Form, Button, Row, Col, Card, Alert, Modal } from "react-bootstrap";
import { FiMapPin, FiCalendar, FiCamera, FiCheckCircle, FiCreditCard } from "react-icons/fi";
import axios from "axios";

const PlasticRecyclingPage = ({ language = "en" }) => {
  const [pickupType, setPickupType] = useState("home");
  const [paymentType, setPaymentType] = useState("");
  const [showInvoice, setShowInvoice] = useState(false);
  const [invoiceData, setInvoiceData] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({
    quantity: "",
    date: "",
    location: "",
    image: null,
    detectedQuantity: "",
    cardNumber: "",
  });

  const translations = {
    en: {
      title: "Recycling Request",
      inputDetails: "1. Input Details",
      quantity: "Quantity (kg)",
      placeholderQuantity: "Enter quantity",
      scan: "Scan Materials",
      rescan: "Rescan",
      detected: "Detected Quantity",
      simulated: "(Simulated detection)",
      collection: "2. Collection Method",
      home: "Home Pickup",
      dropoff: "Drop-off Point",
      date: "Pickup Date",
      location: "Location",
      placeholderLocation: "Enter address",
      payment: "3. Cash or Donation",
      cash: "Cash",
      donation: "Donation",
      thankYou: "💚 Thank you for your kind donation!",
      cardNumber: "Card Number",
      placeholderCard: "1234 5678 9012 3456",
      submit: "Submit Request",
      invoiceTitle: "Invoice Details",
      close: "Close",
    },
    ar: {
      title: "طلب إعادة التدوير",
      inputDetails: "١. إدخال التفاصيل",
      quantity: "الكمية (كجم)",
      placeholderQuantity: "أدخل الكمية",
      scan: "مسح المواد",
      rescan: "إعادة المسح",
      detected: "الكمية المكتشفة",
      simulated: "(اكتشاف تجريبي)",
      collection: "٢. طريقة الجمع",
      home: "استلام من المنزل",
      dropoff: "نقطة تسليم",
      date: "تاريخ الاستلام",
      location: "الموقع",
      placeholderLocation: "أدخل العنوان",
      payment: "٣. كاش أو تبرع",
      cash: "كاش",
      donation: "تبرع",
      thankYou: "💚 شكراً لتبرعك الكريم!",
      cardNumber: "رقم البطاقة",
      placeholderCard: "١٢٣٤ ٥٦٧٨ ٩٠١٢ ٣٤٥٦",
      submit: "إرسال الطلب",
      invoiceTitle: "بيانات الفاتورة",
      close: "إغلاق",
    },
  };

  const t = translations[language];

  const handleImageUpload = (e) => {
    const file = e.target.files ? e.target.files[0] : null;
    if (file) {
      const randomQuantity = Math.floor(Math.random() * 50) + 1;
      setFormData({
        ...formData,
        image: URL.createObjectURL(file),
        detectedQuantity: randomQuantity.toString(),
      });
    }
  };

  const handleLocationClick = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          setFormData({ ...formData, location: `${lat},${lng}` });
          window.open(`https://www.google.com/maps?q=${lat},${lng}`, "_blank");
        },
        () => alert("⚠️ GPS not enabled or permission denied")
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!paymentType) return alert(language === "ar" ? "اختر طريقة الدفع" : "Select payment type");
    if (pickupType === "home" && !formData.location) return alert(language === "ar" ? "أدخل الموقع" : "Enter location");

    const storedUser = localStorage.getItem("user");
    const userId = storedUser ? JSON.parse(storedUser)._id : null;
    if (!userId) return alert(language === "ar" ? "الرجاء تسجيل الدخول" : "Please login");

    const invoice = {
      customer: userId,
      full_name: "Rayan Said",
      quantity: (formData.quantity || formData.detectedQuantity || "0") + " Kg",
      location: pickupType === "dropoff" ? "Drop-off Point" : formData.location,
      pickup: pickupType,
      payment: paymentType,
      type: "Plastic",
      description: "Recycling materials",
      due_date: formData.date ? new Date(formData.date).toISOString() : new Date().toISOString(),
      card_number: paymentType === "cash" ? formData.cardNumber : null,
    };

    console.log("Sending invoice:", invoice); // تتبع البيانات قبل الإرسال

    try {
      const res = await axios.post("http://localhost:5000/api/invoices", invoice);
      console.log("Response:", res.data);

      setInvoiceData(res.data.invoice);
      setShowInvoice(true);

      // تحديث الطلبات في localStorage
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        parsedUser.orders = parsedUser.orders || [];
        parsedUser.orders.push({
          _id: res.data.invoice._id,
          product: invoice.type + " Recycling",
          date: invoice.due_date,
          status: "Received",
          progress: 25,
          quantity: invoice.quantity,
          location: invoice.location,
          pickup: invoice.pickup,
          payment: invoice.payment,
        });
        localStorage.setItem("user", JSON.stringify(parsedUser));
      }
    } catch (err) {
      console.error(err);
      alert(language === "ar" ? "حدث خطأ أثناء حفظ الفاتورة" : "Error saving invoice");
    }
  };

  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split("T")[0];

  return (
    <Container className="my-5" dir={language === "ar" ? "rtl" : "ltr"}>
      <h2 className="text-success mb-4">
        <FiCheckCircle className="me-2" /> {t.title}
      </h2>
      <Card className="shadow-sm">
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            {/* Quantity */}
            <div className="mb-4">
              <h5 className="fw-bold mb-3">{t.inputDetails}</h5>
              <Row className="g-3 align-items-end">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>{t.quantity}</Form.Label>
                    <Form.Control
                      type="number"
                      min="1"
                      required
                      placeholder={t.placeholderQuantity}
                      value={formData.detectedQuantity || formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    />
                  </Form.Group>
                </Col>
                <Col>
                  <Form.Group>
                    <Form.Label className="d-block">{t.scan}</Form.Label>
                    <Form.Control
                      type="file"
                      accept="image/*"
                      style={{ display: "none" }}
                      id="upload-image"
                      onChange={handleImageUpload}
                    />
                    <label htmlFor="upload-image">
                      <Button variant="success" className="w-100">
                        <FiCamera className="me-2" /> {t.scan}
                      </Button>
                    </label>
                  </Form.Group>
                </Col>
              </Row>
            </div>

            {/* Pickup */}
            <div className="mb-4">
              <h5 className="fw-bold mb-3">{t.collection}</h5>
              <div className="d-flex gap-3 mb-3">
                <Button variant={pickupType === "home" ? "success" : "outline-success"} onClick={() => setPickupType("home")}>{t.home}</Button>
                <Button variant={pickupType === "dropoff" ? "success" : "outline-success"} onClick={() => setPickupType("dropoff")}>{t.dropoff}</Button>
              </div>

              {pickupType === "home" && (
                <div className="bg-light p-3 rounded">
                  <Row className="g-3">
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label><FiCalendar className="me-2" /> {t.date}</Form.Label>
                        <Form.Control type="date" required min={tomorrow} value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label><FiMapPin className="me-2" /> {t.location}</Form.Label>
                        <div className="d-flex">
                          <Form.Control type="text" required placeholder={t.placeholderLocation} value={formData.location} readOnly />
                          <Button variant="outline-success" className="ms-2" onClick={handleLocationClick}>
                            {language === "ar" ? "افتح الخريطة" : "Open Map"}
                          </Button>
                        </div>
                      </Form.Group>
                    </Col>
                  </Row>
                </div>
              )}
            </div>

            {/* Payment */}
            <div className="mb-4">
              <h5 className="fw-bold mb-3">{t.payment}</h5>
              <div className="d-flex gap-3 mb-3">
                <Button variant={paymentType === "cash" ? "success" : "outline-success"} onClick={() => setPaymentType("cash")}>{t.cash}</Button>
                <Button variant={paymentType === "donation" ? "success" : "outline-success"} onClick={() => setPaymentType("donation")}>{t.donation}</Button>
              </div>

              {paymentType === "donation" && <Alert variant="success">{t.thankYou}</Alert>}

              {paymentType === "cash" && (
                <Form.Group className="mt-3">
                  <Form.Label><FiCreditCard className="me-2" /> {t.cardNumber}</Form.Label>
                  <Form.Control
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    minLength="16"
                    maxLength="16"
                    required
                    placeholder={t.placeholderCard}
                    value={formData.cardNumber}
                    onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value.replace(/\D/g, "") })}
                  />
                </Form.Group>
              )}
            </div>

            <div className="text-end">
              <Button variant="success" size="lg" type="submit">{t.submit}</Button>
            </div>
          </Form>
        </Card.Body>
      </Card>

      {/* Modal الفاتورة */}
      <Modal show={showInvoice} onHide={() => setShowInvoice(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>{t.invoiceTitle}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {invoiceData && (
            <>
              <p>🧾 <strong>Invoice Number:</strong> {invoiceData.invoice_number}</p>
              <p>📦 <strong>Quantity:</strong> {invoiceData.quantity}</p>
              <p>📅 <strong>Date:</strong> {new Date(invoiceData.due_date).toLocaleDateString()}</p>
              <p>📍 <strong>Location:</strong> {invoiceData.location}</p>
              <p>🚚 <strong>Pickup:</strong> {invoiceData.pickup}</p>
              <p>💳 <strong>Payment:</strong> {invoiceData.payment}</p>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="success" onClick={() => setShowInvoice(false)}>{t.close}</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default PlasticRecyclingPage;
