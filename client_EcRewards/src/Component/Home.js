import React, { useState, useEffect } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FaPlusCircle, FaTrashAlt, FaEdit } from "react-icons/fa";
import mm from './mm.jpg';
import sort from "./sort.png";
import scan from './scan.png';
import reward from './reward.png';
import ImgBox from './ImgBox'
import { useNavigate } from "react-router-dom";
import './Home.css'; // ضع كل CSS المحسنة هنا




const Home = ({ isAdmin = false, language = "en" }) => {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);

  const translations = {
    en: {
      heroTexts: [
        "Towards a sustainable green world",
        "Together to transform waste into resources",
        "A clean environment for a better future"
      ]
    },
    ar: {
      heroTexts: [
        "نحو عالم أخضر مستدام",
        "معًا لتحويل النفايات إلى موارد",
        "بيئة نظيفة من أجل مستقبل أفضل"
      ]
    }
  };

  const t = translations[language] || translations.en;
  const [currentTextIndex, setCurrentTextIndex] = useState(0);


  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [openSection, setOpenSection] = useState(null);



  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/home");
        setContent(res.data);
      } catch (err) {
        console.error("Error fetching home content:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, []);



  useEffect(() => {
  if (!content || !content.features) return; // إذا لم توجد البيانات لا نفعل شيء

  const interval = setInterval(() => {
    setCurrentIndex((prev) => (prev + 1) % content.features.length);
  }, 2500);

  return () => clearInterval(interval);
}, [content]); // فقط راقب content



  if (loading) return <p>Loading...</p>;
  if (!content) return <p>No content available</p>;

  const handleBoxClick = (mat) => {
    navigate(`/categories?material=${mat.name?.en?.toLowerCase()}`);
  };

  // ================== Admin Handlers ==================
  const handleEditVision = async () => {
    const titleEn = prompt("Enter Vision title (English):", content.visionTitle.en);
    const titleAr = prompt("Enter Vision title (Arabic):", content.visionTitle.ar);
    const textEn = prompt("Enter Vision text (English):", content.visionText.en);
    const textAr = prompt("Enter Vision text (Arabic):", content.visionText.ar);

    if (titleEn && titleAr && textEn && textAr) {
      const updated = { ...content };
      updated.visionTitle = { en: titleEn, ar: titleAr };
      updated.visionText = { en: textEn, ar: textAr };
      setContent(updated);
      await axios.put("http://localhost:5000/api/home/update", updated);
    }
  };

  const handleAddMaterial = async () => {
    const nameEn = prompt("Material name (English):");
    const nameAr = prompt("Material name (Arabic):");

    if (nameEn && nameAr) {
      const updated = { ...content };
      if (!updated.materials) updated.materials = [];
      updated.materials.push({ name: { en: nameEn, ar: nameAr } });
      setContent(updated);
      await axios.put("http://localhost:5000/api/home/update", updated);
    }
  };

  const handleEditMaterial = async (index) => {
    const newNameEn = prompt(
      "Edit material name (English):",
      content.materials[index].name.en
    );
    const newNameAr = prompt(
      "Edit material name (Arabic):",
      content.materials[index].name.ar
    );

    if (newNameEn && newNameAr) {
      const updated = { ...content };
      updated.materials[index].name = { en: newNameEn, ar: newNameAr };
      setContent(updated);
      await axios.put("http://localhost:5000/api/home/update", updated);
    }
  };

  const handleDeleteMaterial = async (index) => {
    if (!window.confirm("Are you sure you want to delete this material?")) return;
    const updated = { ...content };
    updated.materials.splice(index, 1);
    setContent(updated);
    await axios.put("http://localhost:5000/api/home/update", updated);
  };

  const handleEditWhoWeAre = async () => {
    const titleEn = prompt('Enter "Who We Are" title (English):', content.whoWeAreTitle.en);
    const titleAr = prompt('Enter "Who We Are" title (Arabic):', content.whoWeAreTitle.ar);
    const textEn = prompt('Enter "Who We Are" text (English):', content.whoWeAreText.en);
    const textAr = prompt('Enter "Who We Are" text (Arabic):', content.whoWeAreText.ar);

    if (titleEn && titleAr && textEn && textAr) {
      const updated = { ...content };
      updated.whoWeAreTitle = { en: titleEn, ar: titleAr };
      updated.whoWeAreText = { en: textEn, ar: textAr };
      setContent(updated);
      await axios.put("http://localhost:5000/api/home/update", updated);
    }
  };

  const handleEditFeature = async (index) => {
    const newTitleEn = prompt("New title (English):", content.features[index].title.en);
    const newTitleAr = prompt("New title (Arabic):", content.features[index].title.ar);
    const newContentEn = prompt("New content (English):", content.features[index].content.en);
    const newContentAr = prompt("New content (Arabic):", content.features[index].content.ar);

    if (newTitleEn && newTitleAr && newContentEn && newContentAr) {
      const updated = { ...content };
      updated.features[index].title = { en: newTitleEn, ar: newTitleAr };
      updated.features[index].content = { en: newContentEn, ar: newContentAr };
      setContent(updated);
      await axios.put("http://localhost:5000/api/home/update", updated);
    }
  };

  const handleDeleteFeature = async (index) => {
    const updated = { ...content };
    updated.features.splice(index, 1);
    setContent(updated);
    await axios.put("http://localhost:5000/api/home/update", updated);
  };

  const handleAddFeature = async () => {
    const titleEn = prompt("Feature title (English):");
    const titleAr = prompt("Feature title (Arabic):");
    const textEn = prompt("Feature content (English):");
    const textAr = prompt("Feature content (Arabic):");

    if (titleEn && titleAr && textEn && textAr) {
      const updated = { ...content };
      updated.features.push({
        title: { en: titleEn, ar: titleAr },
        content: { en: textEn, ar: textAr },
        icon: "♻️",
      });
      setContent(updated);
      await axios.put("http://localhost:5000/api/home/update", updated);
    }
  };


  



  return (
    <div style={{ direction: language === "ar" ? "rtl" : "ltr", textAlign: language === "ar" ? "right" : "left" }}>
      {/* Hero Section */}
      <div className="container-fluid">
        <img src={mm} style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100vw',
          minHeight: '20vh',
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)'
        }}></img>
        <section
          className="d-flex align-items-center justify-content-center"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100vw',
            minHeight: '100vh',
            background: 'linear-gradient(to bottom, #54996b80, rgba(255, 255, 255, 0.9))',
            padding: '0',
            margin: '0'
          }}
        >
       <Container fluid style={{ direction: "ltr" }}>
  <Row className="align-items-center">
    <Col
      md={6}
      className="text-start ms-auto"
      style={{ paddingLeft: '3vw' }}   // يبقى ثابت كما هو
    >

      {/* العنوان */}
      <h1
        className="text-custom-blue"
        style={{
          fontFamily: "'Montserrat', sans-serif",
          color: '#1a5e3eff',
          fontWeight: '600'
        }}
      >
        {language === "ar"
          ? <>مرحبًا بكم في <br /> مجتمع ECOREWARDS</>
          : <>WELCOME TO THE <br /> ECOREWARDS COMMUNITY</>}
      </h1>

      {/* الوصف */}
      <h5
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: '1.7rem',
          color: '#706f6fff'
        }}
      >
        {language === "ar"
          ? <>منصة ذكية لإعادة التدوير تحول النفايات إلى فرص. <br /> انضم إلينا في بناء عُمان أنظف وأكثر خضرة.</>
          : <>A smart recycling platform turning waste into opportunities. <br /> Join us in building a cleaner, greener Oman.</>}
      </h5>

      <br /><br />

    </Col>
  </Row>
</Container>


        </section>



        <br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br />
        {/* Materials Section */}
        <Container className="my-5">


          <Card className="p-3 shadow rounded-5 bg-light" style={{ width: "100%", maxWidth: "1200px", border: "1px solid #555" }}>
            <h2 className=" text-center mb-4 h3">
              {content.materialsTitle?.[language] || "Materials We Collect"}
            </h2>
            <div className="d-flex justify-content-between flex-wrap">
              {content.materials?.map((mat, index) => (
                <div key={index} style={{ flex: "1 1 250px", margin: "0.5rem" }}>

                  <div
                    className="d-flex justify-content-center align-items-center p-3 rounded-5 shadow-sm"
                    style={{
                      cursor: "pointer",
                      border: "1px solid #666",
                      boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.2)",
                      transition: "background-color 0.3s ease-in-out",
                      backgroundColor: hoveredIndex === index ? "#54996be7" : "white",
                      color: hoveredIndex === index ? "white" : "black",
                    }}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onClick={() => {
                      window.location.href = "/Categories"; // 🔥 الانتقال للكتالوج
                    }}
                  >
                    <span className="fw-bold" style={{ fontSize: "1.1rem" }}>
                      {mat.name?.[language] || "Unnamed"}
                    </span>
                  </div>



                  {isAdmin && (
                    <div className="d-flex justify-content-center gap-3 mt-2">
                      <FaEdit className="text-success" style={{ cursor: "pointer" }} onClick={() => handleEditMaterial(index)} />
                      <FaTrashAlt className="text-danger" style={{ cursor: "pointer" }} onClick={() => handleDeleteMaterial(index)} />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {isAdmin && (
              <div className="text-center mt-4">
                <Button variant="light" className="fw-bold px-4 py-2 rounded-4 shadow-sm btn-hover" onClick={handleAddMaterial}>
                  <FaPlusCircle className="me-2" /> Add Material
                </Button>
              </div>
            )}

          </Card>
        </Container>





        <br /><br /><br /><br /><br />

        <div className="container-fluid p-0" style={{ marginTop: "0px" }}>
          <Row className="justify-content-center g-4">
            {/* Vision Section */}
            <Col xs={12} md={4}>
              <Card className="border-0 shadow-lg position-relative p-5 text-center card-hover h-100">
                <Card.Title as="h2" className="mb-4 text-success">
                  {content.visionTitle[language]}
                </Card.Title>
                <Card.Text className="fs-5 text-muted lead">
                  {content.visionText[language]}
                </Card.Text>
                {isAdmin && (
                  <Button variant="outline-primary" onClick={handleEditVision} className="btn-hover mt-3">
                    <FaEdit className="me-2" /> Edit Vision (EN/AR)
                  </Button>
                )}
              </Card>
            </Col>

            {/* Who We Are Section */}
            <Col xs={12} md={4}>
              <Card className="border-0 shadow-lg position-relative p-5 text-center card-hover h-100">
                <Card.Title as="h2" className="text-success mb-4">
                  {content.whoWeAreTitle[language]}
                </Card.Title>
                <Card.Text className="fs-5 text-muted lead">
                  {content.whoWeAreText[language]}
                </Card.Text>
                {isAdmin && (
                  <Button variant="outline-primary" onClick={handleEditWhoWeAre} className="btn-hover mt-3">
                    <FaEdit className="me-2" /> Edit "Who We Are" (EN/AR)
                  </Button>
                )}
              </Card>
            </Col>
          </Row>
        </div>




      <br /><br /><br /><br />


   <section className="how-section py-5" style={{ direction: language === "ar" ? "rtl" : "ltr" }}>
  <Container>

    {/* العنوان الرئيسي */}
    <h1 className="text-center how-title mb-3">
      {language === "ar" ? "كيف يعمل التطبيق؟" : "How does the app work?"}
    </h1>

    {/* الوصف */}
    <p className="text-center how-subtitle mx-auto mb-5">
      {language === "ar"
        ? "اكتشف كيف يمكنك تحويل النفايات إلى مكافآت بسهولة! اتبع الخطوات البسيطة التالية وابدأ بصنع تأثير إيجابي على بيئة عُمان."
        : "Discover how you can turn waste into rewards easily! Follow the simple steps below and start making a positive impact on Oman's environment."
      }
    </p>

    <Row className="text-center">

      {/* --- Step 1 --- */}
      <Col md={4} className="mb-5">
        <div className="how-card">
          <img src={sort} alt="sort" className="how-icon mb-3" />

          <h4 className="how-step-title">
            {language === "ar" ? "قم بفرزها" : "Sort the Waste"}
          </h4>

          <p className="how-step-desc">
            {language === "ar"
              ? "اعثر على أقرب نقطة تجميع عبر التطبيق، أو اطلب من فريقنا استلام العناصر من موقعك."
              : "Find the nearest collection point through the app, or request our team to pick up items from your location."
            }
          </p>
        </div>
      </Col>

      {/* --- Step 2 --- */}
      <Col md={4} className="mb-5">
        <div className="how-card">
          <img src={scan} alt="scan" className="how-icon mb-3" />

          <h4 className="how-step-title">
            {language === "ar" ? "قم بمسح العنصر" : "Scan the Item"}
          </h4>

          <p className="how-step-desc">
            {language === "ar"
              ? "استخدم التطبيق لمسح المواد البلاستيكية، الورقية، أو المعدنية، وسيقوم الذكاء الاصطناعي بالتعرف عليها فوراً وتحديد قيمتها."
              : "Use the app to scan plastic, paper, or metal items. AI will instantly recognize the material and calculate its reward value."
            }
          </p>
        </div>
      </Col>

      {/* --- Step 3 --- */}
      <Col md={4} className="mb-5">
        <div className="how-card">
          <img src={reward} alt="reward" className="how-icon mb-3" />

          <h4 className="how-step-title">
            {language === "ar" ? "احصل على المكافآت" : "Earn Rewards"}
          </h4>

          <p className="how-step-desc">
            {language === "ar"
              ? "اربح مكافآت مالية عند إعادة تدوير النفايات، أو قم بالتبرع بها."
              : "Earn financial rewards for recycling waste, or choose to donate them."
            }
          </p>
        </div>
      </Col>

    </Row>

    {/* زر اعرف المزيد */}
    <div className="text-center mt-3">
      <button className="learn-btn" onClick={() => navigate("/what-we-do")}>
        {language === "ar" ? "اعرف المزيد" : "Learn More"}
      </button>
    </div>

  </Container>
</section>




        <br /><br /><br /><br />


{/* <Container id="features" className="my-5">
  <Card 
    className="border-2 p-5 shadow-lg text-center position-relative"
    style={{ 
      minHeight: "250px", 
      width: "100%", 
      maxWidth: "1300px",
      backgroundColor: "#1a5e3eff", 
      color: "white",
      borderRadius: "20px"
    }}
  >
    {content?.features?.length > 0 && (
      <div 
        className="feature-text-container"
        style={{ fontSize: "1.5rem", fontWeight: "bold", minHeight: "100px" }}
      >
        <div key={currentIndex} className="feature-text animate-feature">
          <strong>{content.features[currentIndex].title[language]}:</strong>
          {" "}
          {content.features[currentIndex].content[language]}
        </div>
      </div>
    )}


            {isAdmin && (
              <div className="d-flex justify-content-center gap-3 mt-4 flex-wrap">
                {content.features.map((feature, index) => (
                  <React.Fragment key={index}>
                    <FaEdit
                      className="text-primary"
                      style={{ cursor: "pointer" }}
                      onClick={() => handleEditFeature(index)}
                    />
                    <FaTrashAlt
                      className="text-danger"
                      style={{ cursor: "pointer" }}
                      onClick={() => handleDeleteFeature(index)}
                    />
                  </React.Fragment>
                ))}
                <Button variant="success" onClick={handleAddFeature} className="btn-hover ms-3">
                  <FaPlusCircle className="me-2" /> Add Feature
                </Button>
              </div>
            )}
          </Card>
        </Container> */}





        <br /><br /><br />

      <ImgBox/>

        {/* Quote Section */}
        <Row className="mb-5">
          <Col className="text-center">
            <blockquote className="quote-block fs-4 text-muted">
              "{content.quote[language]}"
            </blockquote>
          </Col>
        </Row>
        <br /><br /><br />
      </div>
    </div>

  );
};


export default Home;
