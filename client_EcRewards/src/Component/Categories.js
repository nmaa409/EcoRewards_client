import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import wood from './wood.png'
import plastic from './plastic.png'
import glass from './glass.png'
import paper from './paper.png'

const CategoriesPage = ({ language = "ar" }) => {
  const navigate = useNavigate();

  // المواد لكل قسم
  const materialsList = {
    plastic: ["Bottles", "Household", "Shopping Bags"],
    glass: ["Bottles", "Windows" , "Mirrors", "Electrical items" , "Decor"],
    wood: ["Kitchen Utensils ", "Furniture Wood"],
    paper: ["Books", "Cardboard", "Newspaper"],
  };

  // الترجمة
  const translations = {
    ar: {
      title: "أنواع المواد",
      categories: {
        plastic: "البلاستيك",
        glass: "الزجاج",
        wood: "الخشب",
        paper: "الورق",
      },
      descriptions: {
        plastic: "اكتشف المواد البلاستيكية التي يمكنك إعادة تدويرها.",
        glass: "تعرّف على العناصر الزجاجية القابلة لإعادة التدوير.",
        wood: "مواد خشبية يمكن إعادة استخدامها أو تدويرها.",
        paper: "كل ما يتعلق بالورق والكرتون وإعادة تدويرهما.",
      },
    },
    en: {
      title: "Types of Materials",
      categories: {
        plastic: "Plastic",
        glass: "Glass",
        wood: "Wood",
        paper: "Paper",
      },
      descriptions: {
        plastic: "Discover recyclable plastic materials.",
        glass: "Find out which glass items are recyclable.",
        wood: "Wood materials that can be reused or recycled.",
        paper: "Everything about recycling papers & cardboard.",
      },
    },
  };

  const t = translations[language];

  // الأقسام
  const categories = [
    {
      id: 1,
      key: "plastic",
      bg: "#29a04dc2",
      img: plastic,
    },
    {
      id: 2,
      key: "glass",
      bg: "#2b5a39ce",
      img: glass,
    },
    {
      id: 3,
      key: "wood",
      bg: "#074d07d5",
      img: wood ,
    },
    {
      id: 4,
      key: "paper",
      bg: "#4fad4cc5",
      img:paper,
    },
  ];

  // انتقال لصفحة التفاصيل
  const openMaterial = (material) => {
    navigate(`/Details/${encodeURIComponent(material)}`);
  };

  return (
    <Container className="py-5" dir={language === "ar" ? "rtl" : "ltr"}>
      <br/><br/><br/><br/><br/>
      <h2 className="text-center mb-5 fw-bold">{t.title}</h2>

      <Row>
        {categories.map((c) => (
          <Col md={6} className="mb-4" key={c.id}>
            <Card
              className="shadow-lg border-0"
              style={{
                backgroundColor: c.bg,
                borderRadius: "20px",
                overflow: "hidden",
                minHeight: "360px",
                color: "#fff",
              }}
            >
              {/* صورة */}
              <div style={{ width: "300px", height: "160px"  , right: "100px", bottom: "15px" }}>
                <img
                  src={c.img}
                  alt={c.key}
                  style={{
                    width: "100%",
                    height: "100%",
                      right: "500px",
                    bottom: "40px"
                  }}
                />
              </div>

              <Card.Body className="d-flex flex-column">
                <h3 className="fw-bold mb-2">{t.categories[c.key]}</h3>
                <p style={{ opacity: 0.9 }}>{t.descriptions[c.key]}</p>

                {/* 🔥 عرض المواد بدل زر VIEW ITEMS */}
                <div className="mt-auto">
                  {materialsList[c.key].map((mat, idx) => (
                    <Button
                      key={idx}
                      onClick={() => openMaterial(mat)}
                      style={{
                        backgroundColor: "#fff",
                        color: "#000",
                        borderRadius: "30px",
                        padding: "6px 20px",
                        border: "none",
                        margin: "5px",
                      }}
                    >
                      {mat}
                    </Button>
                  ))}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default CategoriesPage;
