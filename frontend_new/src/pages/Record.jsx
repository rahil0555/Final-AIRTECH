import { useNavigate } from "react-router-dom";
import VideoRecorder from "../components/VideoRecorder";
import { useState } from "react";

export default function Record() {
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null); // ⭐ NEW

  const updateFlowStep1 = () => {
    const stored = localStorage.getItem("flowStatus");
    const flow = stored
      ? JSON.parse(stored)
      : { step1Completed: false, step2Slot: null, step3Slot: null, step4Completed: false };

    flow.step1Completed = true;
    localStorage.setItem("flowStatus", JSON.stringify(flow));
  };

  const handleFinish = async (videoBlob) => {
    if (!videoBlob) {
      alert("No video captured.");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("video", videoBlob, "recording.webm");

    try {
      const res = await fetch("http://localhost:8000/analyze", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        alert("Backend error. Ensure backend is running.");
        setLoading(false);
        return;
      }

      const data = await res.json();

      // Save analytics for Home page
      localStorage.setItem("analysis", JSON.stringify(data));
      updateFlowStep1();

      // ⭐ NEW: Show popup feedback immediately
      setFeedback(data);

    } catch (error) {
      console.error(error);
      alert("Error sending video to backend.");
    }

    setLoading(false);
  };

  const goHome = () => {
    setFeedback(null);
    nav("/");
  };

  return (
    <div className="container">
      <h2>Step 1 — Solo Recording</h2>
      <p>
        Record a short video to help us understand your speaking style.
      </p>

      <VideoRecorder onFinish={handleFinish} />

      {loading && (
        <p style={{ marginTop: 16, color: "#D2042D" }}>
          ⏳ Analyzing your video… Please wait…
        </p>
      )}

      <p style={{ marginTop: 16, fontSize: 14, color: "gray" }}>
        🎥 Keep your face centered and maintain eye contact.
      </p>

      {/* ⭐ MODAL POPUP FOR FEEDBACK */}
      {feedback && (
        <div className="feedback-modal">
          <div className="feedback-box">
            <h2>Your Speaking Feedback</h2>

            <h3>Strengths</h3>
            <ul>
              {feedback.strengths?.map((s, i) => (
                <li key={i}>👍 {s}</li>
              ))}
            </ul>

            <h3>Areas to Improve</h3>
            <ul>
              {feedback.weaknesses?.map((w, i) => (
                <li key={i} style={{ color: "#b91c1c" }}>
                  ⚠️ {w}
                </li>
              ))}
            </ul>

            <h3>Recommendations</h3>
            <ul>
              {feedback.learning_path?.map((step, i) => (
                <li key={i}>📌 {step}</li>
              ))}
            </ul>

            <button
              style={{ marginTop: 20, width: "100%" }}
              onClick={goHome}
            >
              Continue to Analytics
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
