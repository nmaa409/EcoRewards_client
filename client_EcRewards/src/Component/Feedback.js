import React, { useState } from "react";
import { Modal, Form, Button } from "react-bootstrap";
import { FiMessageCircle } from "react-icons/fi";
import axios from "axios";

function FeedbackModal({ t, user }) {
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [email, setEmail] = useState(user?.email || "");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(0);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    try {
      const feedbackData = { email, message, rating , rating: 5 };
      await axios.post("http://localhost:5000/api/feedback", feedbackData);
      setReviewSubmitted(true);
      setMessage("");
    } catch (error) {
      console.error("Error submitting feedback:", error);
      alert("Failed to send feedback. Please try again.");
    }
  };

  const handleClose = () => {
    setShowFeedbackModal(false);
    setReviewSubmitted(false);
    setMessage("");
    setRating(0);
  };


  React.useEffect(() => {
  setEmail(user?.email || "");
}, [user]);


  return (
    <>
      {/* --- Floating Feedback Button --- */}
      <Button
        style={{
          position: "fixed",
          bottom: "15px",
          right: "80px",
          borderRadius: "50%",
          padding: "14px",
          zIndex: 9999,
          backgroundColor: "#28a745",
          border: "1px solid #fff",
        }}
        onClick={() => setShowFeedbackModal(true)}
      >
        <FiMessageCircle size={25} color="#fff" />
      </Button>

      {/* --- Feedback Modal --- */}
      <Modal show={showFeedbackModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{t.feedback || "Feedback"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {!reviewSubmitted ? (
            <Form onSubmit={handleFeedbackSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Your Feedback</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your feedback..."
                  required
                />
              </Form.Group>

              <Button type="submit" variant="success">
                {t.submit || "Submit"}
              </Button>
            </Form>
          ) : (
            <div className="text-center">
              <h5>{t.rateUs || "Rate us"}</h5>
              <div style={{ fontSize: "2rem" }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    style={{
                      cursor: "pointer",
                      color: star <= rating ? "#ffc107" : "#e4e5e9",
                    }}
                    onClick={() => setRating(star)}
                  >
                    ★
                  </span>
                ))}
              </div>
              {rating > 0 && (
                <p className="mt-2">
                  You rated {rating} star{rating > 1 ? "s" : ""}
                </p>
              )}
              <Button
                className="mt-3"
                variant="primary"
                onClick={async () => {
                  try {
                    await axios.post("http://localhost:5000/api/feedback", {
                      email,
                      message: "Rating only",
                      rating,
                    });
                    alert("Thank you for your rating!");
                    handleClose();
                  } catch (error) {
                    console.error("Error submitting rating:", error);
                  }
                }}
              >
                Submit Rating
              </Button>
            </div>
          )}
        </Modal.Body>
      </Modal>
    </>
  );
}

export default FeedbackModal;
