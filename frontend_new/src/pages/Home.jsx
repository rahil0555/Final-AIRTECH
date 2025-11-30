import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BarChart, Bar, XAxis, PieChart, Pie, Cell } from "recharts";

export default function Home() {
  const nav = useNavigate();
  const user = localStorage.getItem("user");

  const [analysis, setAnalysis] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem("analysis");
    if (!raw) return;

    try {
      const parsed = JSON.parse(raw);
      setAnalysis({
        scores: parsed.scores || {},
        strengths: parsed.strengths || [],
        weaknesses: parsed.weaknesses || [],
        learning_path: parsed.learning_path || [],
      });
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleDemoClick = () => {
    if (!user) nav("/login");
    else nav("/record");
  };

  const chartData = analysis
    ? [
        { name: "Tone", value: analysis.scores.tone || 0 },
        { name: "Pacing", value: analysis.scores.pacing || 0 },
        { name: "Pronun.", value: analysis.scores.pronunciation || 0 },
        { name: "Visual", value: analysis.scores.visual_presence || 0 },
        { name: "Conf.", value: analysis.scores.consciousness || 0 },
        { name: "Summary", value: analysis.scores.summary || 0 },
      ]
    : [];

  const colors = ["#38bdf8", "#0ea5e9", "#38bdf8", "#0ea5e9", "#38bdf8", "#0ea5e9"];

  return (
    <div className="home-wrapper">
      {/* HERO */}
      <section className="hero container hero-upgraded">
        <div className="hero-text">
          <h1>Level Up Your Speaking Confidence</h1>
          <p>
            AirTech helps students collaborate, learn, and overcome speaking fear
            through tests, 1:1 conversations, group discussions, and drills.
          </p>

          <button className="hero-cta" onClick={handleDemoClick}>
            🎤 Take Your Free Demo Test
          </button>

          <p className="hero-subnote">
            Start with a simple 45-second speaking test.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="container">
        <h2>What You Get</h2>

        <div className="cards-row">
          <div className="feature-card">
            <h3>Personalized Path</h3>
            <p>Your learning journey is crafted based on your performance.</p>
          </div>

          <div className="feature-card">
            <h3>1:1 Conversations</h3>
            <p>Talk with mentors or peers to improve your speaking.</p>
          </div>

          <div className="feature-card">
            <h3>Group Discussions</h3>
            <p>Practice real-world group dynamics in a safe space.</p>
          </div>
        </div>
      </section>

      {/* DRILLS + PRACTICE MODES */}
      <section className="container">
        <h2>Practice & Drills</h2>

        {/* 🔹 Buttons for 1:1 and GD */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
          <button onClick={() => nav("/one-on-one")}>
            Try 1:1 Practice
          </button>
          <button onClick={() => nav("/group-discussion")}>
            Try Group Discussion
          </button>
        </div>

        <p>Five drills to improve specific parts of your communication.</p>

        <div className="cards-row">
          <div className="drill-card">
            <h3>Pacing Drill</h3>
            <p>Check if you speak too fast or too slow.</p>
            <button onClick={() => nav("/drills/pacing")}>
              Try Pacing Drill
            </button>
          </div>

          <div className="drill-card">
            <h3>Tonality Drill</h3>
            <p>Practice emphasizing the right words.</p>
            <button onClick={() => nav("/drills/tonality")}>
              Try Tonality Drill
            </button>
          </div>

          {/* MOCK DRILLS */}
          <div className="drill-card">
            <h3>Gesture Drill</h3>
            <p>Improve your hand and body movement (coming soon).</p>
            <button onClick={() => alert("Gesture Drill coming soon!")}>
              Coming Soon
            </button>
          </div>

          <div className="drill-card">
            <h3>Facial Expressions</h3>
            <p>Practice expressions & eye contact (coming soon).</p>
            <button onClick={() => alert("Facial Expression Drill coming soon!")}>
              Coming Soon
            </button>
          </div>

          <div className="drill-card">
            <h3>Confidence Drill</h3>
            <p>Boost presence & confidence (coming soon).</p>
            <button onClick={() => alert("Confidence Drill coming soon!")}>
              Coming Soon
            </button>
          </div>
        </div>
      </section>

      {/* ANALYTICS SECTION */}
      <section className="container">
        <h2>Your Analytics</h2>

        {!analysis ? (
          <p style={{ color: "#6b7280" }}>
            Take a demo test or practice session to see analytics here.
          </p>
        ) : (
          <>
            <div className="chart-wrapper">
              <BarChart width={320} height={220} data={chartData}>
                <XAxis dataKey="name" stroke="#9ca3af" />
                <Bar dataKey="value">
                  {chartData.map((d, i) => (
                    <Cell key={i} fill={colors[i]} />
                  ))}
                </Bar>
              </BarChart>
            </div>

            <div className="chart-wrapper">
              <PieChart width={320} height={260}>
                <Pie
                  data={chartData}
                  cx={160}
                  cy={130}
                  outerRadius={90}
                  innerRadius={45}
                  dataKey="value"
                >
                  {chartData.map((d, i) => (
                    <Cell key={i} fill={colors[i]} />
                  ))}
                </Pie>
              </PieChart>
            </div>

            <h3>Strengths</h3>
            <ul>
              {analysis.strengths.map((s, i) => (
                <li key={i}>✅ {s}</li>
              ))}
            </ul>

            <h3 style={{ marginTop: 18 }}>Areas to Improve</h3>
            <ul>
              {analysis.weaknesses.map((w, i) => (
                <li key={i} style={{ color: "#b91c1c" }}>
                  ⚠️ {w}
                </li>
              ))}
            </ul>

            <h3 style={{ marginTop: 18 }}>Recommended Learning Path</h3>
            <ul>
              {analysis.learning_path.map((l, i) => (
                <li key={i}>📌 {l}</li>
              ))}
            </ul>
          </>
        )}
      </section>
    </div>
  );
}
