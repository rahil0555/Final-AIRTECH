import { useState } from "react";
import { useNavigate } from "react-router-dom";
import VideoRecorder from "../components/VideoRecorder";

export default function OneOnOne() {
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleFinish = async (videoBlob) => {
    if (!videoBlob) {
      alert("No video captured.");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("video", videoBlob, "oneonone_recording.webm");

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

      // Save analytics for Home page (latest session)
      localStorage.setItem("analysis", JSON.stringify(data));

      // Show popup feedback immediately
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
      <h2>1:1 Conversation Recording</h2>
      <p>
        Record a short response as if you are talking to one person. 
        This helps us understand how you behave in a 1:1 interaction.
      </p>

      <VideoRecorder onFinish={handleFinish} />

      {loading && (
        <p style={{ marginTop: 16, color: "#D2042D" }}>
          ⏳ Analyzing your video… Please wait…
        </p>
      )}

      <p style={{ marginTop: 16, fontSize: 14, color: "gray" }}>
        🎥 Imagine you are speaking directly to a friend or interviewer.
      </p>

      {/* Feedback modal */}
      {feedback && (
        <div className="feedback-modal">
          <div className="feedback-box">
            <h2>1:1 Conversation Feedback</h2>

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
              Continue to Home
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
