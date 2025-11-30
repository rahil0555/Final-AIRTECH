import { useState } from "react";
import { useNavigate } from "react-router-dom";
import VideoRecorder from "../components/VideoRecorder";

export default function GroupDiscussion() {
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
    formData.append("video", videoBlob, "group_discussion_recording.webm");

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

      // Save analytics for Home
      localStorage.setItem("analysis", JSON.stringify(data));

      // Show popup feedback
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
      <h2>Group Discussion Recording</h2>
      <p>
        Record a short response as if you are in a group discussion.  
        This helps us see how you present ideas when multiple people are involved.
      </p>

      <VideoRecorder onFinish={handleFinish} />

      {loading && (
        <p style={{ marginTop: 16, color: "#D2042D" }}>
          ⏳ Analyzing your video… Please wait…
        </p>
      )}

      <p style={{ marginTop: 16, fontSize: 14, color: "gray" }}>
        🎥 Imagine 3–4 people are in the room and you are sharing your point.
      </p>

      {/* Feedback modal */}
      {feedback && (
        <div className="feedback-modal">
          <div className="feedback-box">
            <h2>Group Discussion Feedback</h2>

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
