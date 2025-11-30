import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Record from "./pages/Record";
import PacingDrill from "./pages/PacingDrill";
import TonalityDrill from "./pages/TonalityDrill";
import OneOnOne from "./pages/OneOnOne";
import GroupDiscussion from "./pages/GroupDiscussion";

export default function App() {
  const Protected = ({ children }) => {
    const user = localStorage.getItem("user");
    return user ? children : <Navigate to="/login" />;
  };

  return (
    <BrowserRouter>
      <Navbar />

      <main style={{ minHeight: "calc(100vh - 140px)" }}>
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected */}
          <Route
            path="/record"
            element={
              <Protected>
                <Record />
              </Protected>
            }
          />

          <Route
            path="/drills/pacing"
            element={
              <Protected>
                <PacingDrill />
              </Protected>
            }
          />

          <Route
            path="/drills/tonality"
            element={
              <Protected>
                <TonalityDrill />
              </Protected>
            }
          />

          <Route
            path="/one-on-one"
            element={
              <Protected>
                <OneOnOne />
              </Protected>
            }
          />

          <Route
            path="/group-discussion"
            element={
              <Protected>
                <GroupDiscussion />
              </Protected>
            }
          />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}
