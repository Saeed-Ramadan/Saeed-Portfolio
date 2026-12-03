import { useEffect, useState, lazy, Suspense } from "react";
import { useTranslation } from "react-i18next";
import { AnimatePresence } from "framer-motion";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Loader from "./components/Loader";
import Home from "./pages/Home";

// Code splitting: Lazy load project detail pages for optimization
const ProjectDetails = lazy(() => import("./pages/ProjectDetails"));
const HopeDetails = lazy(() => import("./pages/HopeDetails"));
const BynonaDetails = lazy(() => import("./pages/BynonaDetails"));
const PropixDetails = lazy(() => import("./pages/PropixDetails"));
const CiHostDetails = lazy(() => import("./pages/CiHostDetails"));
const NotFound = lazy(() => import("./pages/NotFound"));

// RATIONALE: The intro loader is a first-impression moment, not a gate. Recruiters who deep-link to a
// project, come back in the same session, or prefer reduced motion go straight to the content.
const LOADER_SEEN_KEY = "sr-loader-seen";
// Set to true to bring the cinematic intro back. Off by default: recruiters should land on content instantly.
const ENABLE_INTRO_LOADER = false;

const shouldShowIntroLoader = (): boolean => {
  if (!ENABLE_INTRO_LOADER) return false;
  if (typeof window === "undefined") return false;
  if (window.location.pathname !== "/") return false;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return sessionStorage.getItem(LOADER_SEEN_KEY) !== "1";
  } catch {
    return true;
  }
};

function App() {
  const { i18n } = useTranslation();
  const [isLoading, setIsLoading] = useState<boolean>(shouldShowIntroLoader);

  const handleLoaderComplete = () => {
    try {
      sessionStorage.setItem(LOADER_SEEN_KEY, "1");
    } catch {
      /* storage unavailable: loader simply shows again next visit */
    }
    setIsLoading(false);
  };

  useEffect(() => {
    document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <Router>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <Loader key="loader" onComplete={handleLoaderComplete} />
        ) : (
          <div
            key="main-app"
            className={`bg-body text-text min-h-screen selection:bg-indigo-500/20 selection:text-indigo-400 transition-colors duration-300 relative ${
              i18n.language === "ar" ? "font-arabic" : ""
            }`}
          >
            <Suspense fallback={null}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/project/hope" element={<HopeDetails />} />
                <Route path="/project/bymona" element={<BynonaDetails />} />
                <Route path="/project/propix8" element={<PropixDetails />} />
                <Route path="/project/cihost" element={<CiHostDetails />} />
                <Route path="/project/:id" element={<ProjectDetails />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </div>
        )}
      </AnimatePresence>
      <Analytics />
    </Router>
  );
}

export default App;
