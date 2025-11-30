import { useNavigate } from "react-router-dom";

export default function Drills() {
  const nav = useNavigate();

  return (
    <div className="container">
      <h2>Your Drill Center</h2>
      <p style={{ marginBottom: 16 }}>
        Choose a drill to work on a specific part of your communication. Pacing
        and tonality are active. The other modules are mockups for now.
      </p>

      <div className="cards-row">
        <div className="drill-card">
          <h3>Pacing Drill</h3>
          <p>We listen to your voice and tell you if you&apos;re too fast, slow or balanced.</p>
          <button onClick={() => nav("/drills/pacing")}>
            Start Pacing Drill
          </button>
        </div>

        <div className="drill-card">
          <h3>Tonality Drill</h3>
          <p>We check how much you vary your tone and how expressive you sound.</p>
          <button onClick={() => nav("/drills/tonality")}>
            Start Tonality Drill
          </button>
        </div>

        <div className="drill-card drill-disabled">
          <h3>Gesture Drill</h3>
          <p>Mock module. This will later use video to analyze your gestures.</p>
        </div>

        <div className="drill-card drill-disabled">
          <h3>Facial Expressions Drill</h3>
          <p>Mock module. Will focus on eye contact and expressions later.</p>
        </div>

        <div className="drill-card drill-disabled">
          <h3>Confidence Drill</h3>
          <p>Mock module. Planned to track your confidence over time.</p>
        </div>
      </div>
    </div>
  );
}
