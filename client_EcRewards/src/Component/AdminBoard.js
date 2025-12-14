import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { FiUsers, FiHeart, FiCheckCircle, FiRefreshCcw , FiMessageCircle} from "react-icons/fi";
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, } from "chart.js";
import { Line, Doughnut, Bar } from "react-chartjs-2";
import AdminFeedback from "./AdminFeedback"

// تسجيل العناصر
ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function AdminBoard({ language = "en", theme }) {

  // النصوص حسب اللغة
  const texts = {
    en: {
      users: "Users",
      donations: "Donations",
      completed: "Completed",
      pending: "Pending",
      platformStats: "Platform Stats",
      monthlySales: "Monthly Sales Overview",
      materialSales: "Material Sales",
    },
    ar: {
      users: "المستخدمون",
      donations: "التبرعات",
      completed: "المكتمل",
      pending: "قيد الانتظار",
      platformStats: "إحصاءات المنصة",
      monthlySales: "ملخص المبيعات الشهرية",
      materialSales: "مبيعات المواد",
    },
  };

  const t = texts[language];
  const navigate = useNavigate();


  // بيانات الرسم البياني الخطي (المبيعات فقط)
  const lineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Sales",
        data: [120, 150, 130, 170, 160, 180],
        borderColor: "#2E7D32", // أخضر داكن
        backgroundColor: "#81C784", // أخضر فاتح
        tension: 0.3,
        fill: false,
      },
    ],
  };

  // بيانات المخطط الدائري (Platform Stats)
  const doughnutData = {
    labels: [t.users, t.donations, t.completed, t.pending],
    datasets: [
      {
        label: "Stats",
        data: [150, 75, 120, 30],
        backgroundColor: ["#1B5E20", "#388E3C", "#66BB6A", "#A5D6A7"], // درجات أخضر
        hoverOffset: 4,
      },
    ],
  };


  // بيانات الرسم البياني لمبيعات المواد
  const materialsSalesData = {
    labels: ["Plastic", "Paper", "Glass", "Metal", "Electronics"],
    datasets: [
      {
        label: "Material Sales",
        data: [120, 90, 60, 40, 30],
        backgroundColor: [
          "#1B5E20",
          "#2E7D32",
          "#388E3C",
          "#66BB6A",
          "#A5D6A7",
        ],
      },
    ],
  };

  return (
    <Container style={{ direction: language === "ar" ? "rtl" : "ltr", textAlign: language === "ar" ? "right" : "left" }}>
      <Row className="mb-4">
        {/* البطاقات على جهة اليسار */}
        <Col md={6}>
          <Row>
            <Col md={6} className="mb-3">
              <Card className="text-center p-3 shadow-sm" style={{ backgroundColor: "#C8E6C9" }}>
                <FiUsers size={30} color="#1B5E20" />
                <h5>{t.users}</h5>
                <h3>150</h3>
              </Card>
            </Col>
            <Col md={6} className="mb-3">
              <Card className="text-center p-3 shadow-sm" style={{ backgroundColor: "#C8E6C9" }}>
                <FiHeart size={30} color="#1B5E20" />  {/* أيقونة مناسبة للتبرعات */}
                <h5>{t.donations}</h5>
                <h3>75</h3>
              </Card>
            </Col>


            <Col md={6} className="mb-3">
              <Card className="text-center p-3 shadow-sm" style={{ backgroundColor: "#C8E6C9" }}>
                <FiCheckCircle size={30} color="#1B5E20" />
                <h5>{t.completed}</h5>
                <h3>120</h3>
              </Card>
            </Col>
            <Col md={6} className="mb-3">
              <Card className="text-center p-3 shadow-sm" style={{ backgroundColor: "#C8E6C9" }}>
                <FiRefreshCcw size={30} color="#1B5E20" />
                <h5>{t.pending}</h5>
                <h3>30</h3>
              </Card>
            </Col>
          </Row>

          {/* المخطط الدائري أصغر حجمًا */}
          <Card className="p-3 shadow-sm mt-3" style={{ maxWidth: "70%", margin: "0 auto" }}>
            <h5 className="text-center">{t.platformStats}</h5>
            <Doughnut data={doughnutData} />
          </Card>
        </Col>



        {/* الرسم البياني الخطي على اليمين */}
        <Col md={6}>
          <Card className="p-3 shadow-sm mb-3">
            <h5>{t.monthlySales}</h5>
            <Line data={lineData} options={{ responsive: true }} />
          </Card>

          <Card className="p-3 shadow-sm mt-3" style={{ maxWidth: "80%", margin: "0 auto", height: 250 }}>
            <h5 className="text-center">{t.materialSales}</h5>
            <Bar
              data={materialsSalesData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  x: {
                    ticks: { beginAtZero: true },
                    grid: { display: true },
                  },
                  y: {
                    grid: { display: false },
                  },
                },
                plugins: {
                  legend: { display: false },
                },
                barPercentage: 0.5,      // أعمدة أنحف
                categoryPercentage: 0.7, // مسافة مناسبة بين الأعمدة
              }}
              height={30}
            />
          </Card>

        </Col>



        {/* Admin Home*/}
        <Col className="text-center my-3">
          <Button
            onClick={() => navigate("/AdminHome")}
            className="text-center p-3 shadow-sm rounded-4"
            style={{
              backgroundColor: "#A5D6A7",
              border: "none",
              width: "200px",
              height: "150px",
              cursor: "pointer",
            }}
          >
            <FiCheckCircle size={30} color="#1B5E20" className="mb-2" />
            <h5 className="text-dark fw-bold mb-1">Admin Page</h5>
            <h6 className="text-muted">Modify Home Content</h6>
          </Button>
        </Col>




        {/* Admin feedback */}
        <Col className="text-center my-3">
          <Button
            onClick={() => navigate("/AdminFeedback")}
            className="text-center p-3 shadow-sm rounded-4"
            style={{
              backgroundColor: "#A5D6A7",
              border: "none",
              width: "200px",
              height: "150px",
              cursor: "pointer",
            }}
          >
            <FiMessageCircle size={30} color="#1B5E20" className="mb-2" />
            <h5 className="text-dark fw-bold mb-1">Feedback</h5>
            <h6 className="text-muted">User Comments & Ratings</h6>
          </Button>
        </Col>


      </Row>
    </Container>
  );
}
