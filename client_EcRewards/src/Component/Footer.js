import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaInstagram, FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { QRCodeSVG } from "qrcode.react";

const Footer = ({ language = "en" }) => {
  const translations = {
    en: {
      slogan: "EcoRewards",
      contact: "Contact",
      QRCodes: "QR Codes",
      rights: "All rights reserved.",
      channels: {
        instagram: "Instagram",
        whatsapp: "WhatsApp",
      },
      address: "Muscat, Oman",
      description: (
        <>
          A smart recycling platform turning waste <br />
          into opportunities. Join us in <br />
          building a cleaner, greener Oman
        </>
      ),
    },
    ar: {
      slogan: "EcoRewards",
      contact: "تواصل معنا",
      QRCodes: "رموز QR",
      rights: "جميع الحقوق محفوظة.",
      channels: {
        instagram: "انستجرام",
        whatsapp: "واتساب",
      },
      address: "مسقط، عمان",
      description: (
        <>
          منصة إعادة تدوير ذكية تُحوّل النفايات إلى فرص.<br />
          انضموا إلينا في بناء عُمان أكثر نظافةً.<br />
          واستدامة لجميع المواطنين.
        </>
      ),
    },
  };

  const t = translations[language] || translations.en;
  const isRTL = language === "ar";
  const textAlign = isRTL ? "right" : "left";
  const flexDirection = isRTL ? "row-reverse" : "row";

  return (
    <footer
      id="contact"
      className="bg-success text-white pt-5 pb-4"
      style={{
        width: "100%",
        fontFamily: "Poppins, Cairo, sans-serif",
      }}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <Container>
        <Row
          className="align-items-start mb-4"
          style={{ flexDirection }}
        >
          {/* شعار ومقدمة */}
          <Col md={4} className="mb-4" style={{ textAlign }}>
            <h3 className="fw-bold mb-3" style={{ fontSize: "2rem", letterSpacing: "0.5px" }}>
              {t.slogan}
            </h3>
            <p className="mb-4" style={{ fontSize: "1rem", lineHeight: "1.8", color: "rgba(255,255,255,0.9)" }}>
              {t.description}
            </p>
          </Col>

          {/* تواصل معنا */}
          <Col md={4} className="mb-4" style={{ textAlign }}>
            <h5 className="fw-semibold mb-3">{t.contact}</h5>
            <div className="d-flex flex-column gap-3 mb-3">
              <a href="https://goo.gl/maps/qkA7Vh4QvT2xvXzF8" target="_blank" rel="noopener noreferrer" className="text-white text-decoration-none d-flex align-items-center gap-2">
                <FaMapMarkerAlt /> {t.address}
              </a>
              <a href="mailto:info@ecorewards.com" className="text-white text-decoration-none d-flex align-items-center gap-2">
                <FaEnvelope /> info@ecorewards.com
              </a>
              <a href="https://wa.me/96890406060" target="_blank" rel="noopener noreferrer" className="text-white text-decoration-none d-flex align-items-center gap-2">
                <FaWhatsapp /> {t.channels.whatsapp}
              </a>
              <a href="https://www.instagram.com/ecorewards__/" target="_blank" rel="noopener noreferrer" className="text-white text-decoration-none d-flex align-items-center gap-2">
                <FaInstagram /> {t.channels.instagram}
              </a>
            </div>
          </Col>

          {/* QR Codes */}
<Col md={4} className="mb-4" style={{ textAlign }}>
  <h5 className="fw-semibold mb-3">{t.QRCodes}</h5>
  <div className="d-flex gap-3 mt-3" style={{ justifyContent: "flex-start" }}>
    <div className="text-center">
      <QRCodeSVG value="https://www.instagram.com/ecorewards__/" size={80} />
      <p className="mb-0 mt-1" style={{ fontSize: "0.8rem" }}>
        {t.channels.instagram}
      </p>
    </div>
    <div className="text-center">
      <QRCodeSVG value="https://wa.me/96890406060" size={80} />
      <p className="mb-0 mt-1" style={{ fontSize: "0.8rem" }}>
        {t.channels.whatsapp}
      </p>
    </div>
  </div>
</Col>

        </Row>

        {/* الشريط السفلي */}
        <Row className="border-top border-light pt-3 text-center">
          <Col>
            <p className="small mb-0" style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.85)" }}>
              © {new Date().getFullYear()} <strong>EcoRewards</strong>. {t.rights}
            </p>
          </Col>
        </Row>
      </Container>

      <style jsx>{`
        a:hover {
          opacity: 0.8;
          transition: 0.3s ease;
          text-decoration: underline;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
