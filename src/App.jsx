import { useEffect, useState, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import AOS from "aos";

import { Loader } from "./components/Loader";
import { HeartsCanvas } from "./components/HeartsCanvas";
import { Footer } from "./components/Footer";
import { AudioProvider } from "./contexts/AudioContext";

import { HomePage } from "./pages/HomePage";
import { MothersPage } from "./pages/MothersPage";
import { RekhaPage } from "./pages/RekhaPage";
import { UshaPage } from "./pages/UshaPage";
import { DikshaPage } from "./pages/DikshaPage";
import { AarchiPage } from "./pages/AarchiPage";
import { SarikaPage } from "./pages/SarikaPage";
import { KantaPage } from "./pages/KantaPage";
import { SaloniPage } from "./pages/SaloniPage";

function AppContent() {
  const [theme, setTheme] = useState(() => localStorage.getItem("md-theme") || "light");
  const [loading, setLoading] = useState(true);

  const blob1Ref = useRef(null);
  const blob2Ref = useRef(null);
  const location = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("md-theme", theme);
  }, [theme]);

  useEffect(() => {
    const t = window.setTimeout(() => {
      setLoading(false);
      requestAnimationFrame(() => {
        AOS.refresh();
      });
    }, 2200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <Loader visible={loading} />

      {!loading && (
        <>
          {location.pathname === "/" && <HeartsCanvas />}
          <main>
            <Routes>
              <Route path="/" element={<HomePage blob1Ref={blob1Ref} blob2Ref={blob2Ref} />} />
              <Route path="/mothers" element={<MothersPage />} />
              <Route path="/rekha" element={<RekhaPage />} />
              <Route path="/usha" element={<UshaPage />} />
              <Route path="/diksha" element={<DikshaPage />} />
              <Route path="/aarchi" element={<AarchiPage />} />
              <Route path="/sarika" element={<SarikaPage />} />
              <Route path="/kanta" element={<KantaPage />} />
              <Route path="/saloni" element={<SaloniPage />} />
            </Routes>
          </main>
          <Footer />
        </>
      )}
    </>
  );
}

export default function App() {
  return (
    <AudioProvider>
      <AppContent />
    </AudioProvider>
  );
}
