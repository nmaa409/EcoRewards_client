import React, { useEffect, useState } from "react";
import { Container, Table, Card, Badge } from "react-bootstrap";
import axios from "axios";

export default function AdminFeedback() {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/feedback");
        setFeedbacks(res.data);
      } catch (error) {
        console.error("Error fetching feedbacks:", error);
      }
    };

    fetchFeedback();
  }, []);

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(135deg, #0a0f12 0%, #112025 100%)",
        position: "relative",
      }}
    >

      {/* Overlay خفيف لإعطاء عمق */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.3)",
          zIndex: 1,
        }}
      ></div>

      <Container style={{ zIndex: 2 }}>
        <Card
          className="p-4"
          style={{
            background: "rgba(255, 255, 255, 0.12)",
            backdropFilter: "blur(12px)",
            borderRadius: "20px",
            border: "1px solid rgba(255,255,255,0.2)",
            boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
          }}
        >
          <h2 className="text-center mb-4 text-white fw-bold">
            User Feedback
          </h2>

          <div
            style={{
              background: "rgba(255,255,255,0.18)",
              borderRadius: "15px",
              padding: "15px",
            }}
          >
            <Table bordered hover responsive variant="light">
              <thead className="table-success text-center">
                <tr>
                  <th>#</th>
                  <th>Email</th>
                  <th>Message</th>
                  <th>Rating</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody style={{ background: "rgba(255,255,255,0.75)" }}>
                {feedbacks.length > 0 ? (
                  feedbacks.map((fb, index) => (
                    <tr key={fb._id}>
                      <td>{index + 1}</td>
                      <td>{fb.email}</td>
                      <td>{fb.message}</td>
                      <td>
                        {fb.rating ? (
                          <Badge bg="success" className="px-3 py-2">
                            ⭐ {fb.rating}
                          </Badge>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td>{new Date(fb.createdAt).toLocaleString()}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center text-muted">
                      No feedback available
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>
        </Card>
      </Container>
    </div>
  );
}
