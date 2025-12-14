import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaRecycle, FaGift, FaLeaf, FaHandsHelping } from "react-icons/fa";
import recycle from './recycle.png';
import planet from './planet.png';
import donation from './donation.png';
import empact from './empact.png';
import one from './one.png';
import two from './two.png';
import three from './three.png';
import four from './four.png';
import map from './map.png';
import mm from './mm.jpg';

const WhatWeDo = ({ language = "en" }) => {
    const translations = {
        en: {
            title: "WHAT WE DO",
            intro:
                "We are an innovative digital platform dedicated to protecting the environment through recycling. Our mission is to transform waste into value by encouraging individuals and organizations to recycle effectively and responsibly.",
            sections: [
                { icon: <FaRecycle className="text-success fs-1 mb-3" />, title: "Smart Recycling", text: "We collect recyclable materials such as plastic, paper, and metal through our platform, ensuring they reach factories for proper processing." },
                { icon: <FaGift className="text-warning fs-1 mb-3" />, title: "Rewards System", text: "Users earn financial rewards or redeemable points when they recycle, promoting active participation and motivation." },
                { icon: <FaHandsHelping className="text-info fs-1 mb-3" />, title: "Donations", text: "You can choose to donate your recycling rewards to people in need, contributing to a more sustainable and compassionate community." },
                { icon: <FaLeaf className="text-success fs-1 mb-3" />, title: "Environmental Impact", text: "Through digital innovation, we aim to build a cleaner and greener world — one recycled item at a time." }
            ],
            sites: [
                { img: one, name: "Sohar", desc: "Sultan Qaboos Street, opposite the central market, reception hall open from 9 AM to 5 PM" },
                { img: two, name: "Muscat", desc: "Al Qurum area, near City Center, open from 8 AM to 6 PM" },
                { img: three, name: "Salalah", desc: "Al Nahda Street, main services complex, available from Sunday to Thursday, 9 AM to 4 PM" },
                { img: four, name: "Al Buraimi", desc: "Sultan Street, opposite the gas station, reception open from 8 AM to 5 PM" },
            ]
        },
        ar: {
            title: "ماذا نفعل",
            intro:
                "نحن منصة رقمية مبتكرة تهدف إلى حماية البيئة من خلال إعادة التدوير. رسالتنا هي تحويل النفايات إلى قيمة عبر تشجيع الأفراد والمؤسسات على إعادة التدوير بفعالية ومسؤولية.",
            sections: [
                { icon: <FaRecycle className="text-success fs-1 mb-3" />, title: "إعادة التدوير الذكية", text: "نقوم بجمع المواد القابلة لإعادة التدوير مثل البلاستيك والورق والمعادن عبر منصتنا لضمان وصولها إلى المصانع للمعالجة السليمة." },
                { icon: <FaGift className="text-warning fs-1 mb-3" />, title: "نظام المكافآت", text: "يحصل المستخدمون على مكافآت مالية أو نقاط يمكن استبدالها عند إعادة التدوير، مما يشجع على المشاركة الفعالة." },
                { icon: <FaHandsHelping className="text-info fs-1 mb-3" />, title: "التبرعات", text: "يمكنك التبرع بمكافآتك للأشخاص المحتاجين، لتساهم في بناء مجتمع أكثر استدامة وتعاونًا." },
                { icon: <FaLeaf className="text-success fs-1 mb-3" />, title: "الأثر البيئي", text: "من خلال الابتكار الرقمي، نسعى لبناء عالم أنظف وأكثر خضرة — عن طريق إعادة تدوير عنصر واحد في كل مرة." }
            ],
            sites: [
                { img: one, name: "صحار", desc: "شارع السلطان قابوس، مقابل السوق المركزي، صالة الاستقبال مفتوحة من 9 صباحًا إلى 5 مساءً" },
                { img: two, name: "مسقط", desc: "منطقة القرم، قرب مركز المدينة، مواعيد العمل من 8 صباحًا إلى 6 مساءً" },
                { img: three, name: "صلالة", desc: "شارع النهضة، مجمع الخدمات الرئيسي، متاح من الأحد إلى الخميس من 9 صباحًا إلى 4 مساءً" },
                { img: four, name: "البريمي", desc: "شارع السلطان، مقابل محطة البنزين، مواعيد الاستقبال من 8 صباحًا إلى 5 مساءً" },
            ]
        }
    };

    const t = translations[language] || translations.en;

    return (
        <div style={{ direction: language === "ar" ? "rtl" : "ltr", textAlign: language === "ar" ? "right" : "left", minHeight: "100vh", backgroundColor: "#f9f9f9" }}>

            {/* Top Section */}
            <div
                className="row custom-row"
                style={{
                    backgroundImage: `url(${mm})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: "53vh",
                    position: "relative",
                    paddingTop: 0,
                    marginTop: 0,
                }}
            >
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "hsla(132, 42%, 21%, 0.68)", zIndex: 0 }}></div>

                <div className="col-md-8 d-flex align-items-center justify-content-center flex-column" style={{ zIndex: 2 }}>
                    <h1 className="text-white fw-bold" style={{ fontSize: "3.5rem", textAlign: "center" }}>{t.title}</h1>
                    <h5 style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "1.4rem", color: "#f8f9fa", maxWidth: "800px", textAlign: "lift", marginTop: "25px" }}>{t.intro}</h5>
                </div>
            </div>





            <br /><br /><br /><br /><br />

            <Row className="g-4 mt-4">
                {t.sections.map((section, index) => {
                    let imgSrc = index === 0 ? recycle : index === 1 ? planet : index === 2 ? donation : empact;
                    return (
                        <Col key={index} xs={12} sm={6} md={6} className="d-flex justify-content-center">
                            <Card
                                className="border-0 shadow rounded-4 text-center"
                                style={{ width: "500px", padding: "35px", transition: "transform .3s ease, box-shadow .3s ease" }}
                                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-7px)"; e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.12)"; }}
                                onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"; }}
                            >
                                <div style={{ marginBottom: "15px", display: "flex", justifyContent: "center" }}>
                                    <img src={imgSrc} alt={section.title} style={{ width: 60 }} />
                                </div>
                                <Card.Title className="fw-bold text-success" style={{ fontSize: "1.5rem" }}>{section.title}</Card.Title>
                                <Card.Text style={{ color: "gray", fontSize: "1rem" }}>{section.text}</Card.Text>
                            </Card>
                        </Col>
                    );
                })}
            </Row>


            

            <br /><br /><br /><br />
            <div style={{ textAlign: "center", marginBottom: "30px" }}>
                <h2 style={{ fontSize: "2rem", color: "#198754", fontWeight: "600" }}>
                    {language === "ar" ? "مواقعنا التي نستقبل منها النفايات" : "Our Collection Sites"}
                </h2>
                <p style={{ fontSize: "1rem", color: "gray", marginTop: "10px" }}>
                    {language === "ar" ? "تجدون أدناه تفاصيل جميع المواقع مع عناوينها وأوقات العمل." : "Below you can find details of all sites with their addresses and working hours."}
                </p>
            </div>
            <br /><br />

            <Row className="justify-content-center align-items-start">
                <Col xs={12} md={6} style={{ textAlign: "center", marginBottom: "30px" }}>
                    <img src={map} alt="Map" style={{ width: "80%", maxWidth: "450px", borderRadius: "10px" }} />
                </Col>

                <Col>
                    <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
                        {t.sites.map((site, idx) => (
                            <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "20px" }}>
                                <img src={site.img} alt={`Site ${idx+1}`} style={{ width: "80px" }} />
                                <div>
                                    <span style={{ fontSize: "1.2rem", fontWeight: "600" }}>{site.name}</span>
                                    <p style={{ fontSize: "0.95rem", color: "gray", marginTop: "5px" }}>{site.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Col>
            </Row>

        </div>
    );
};

export default WhatWeDo;
