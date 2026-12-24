import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";
import BackToTop from "./components/BackToTop";
import { HERO_IMAGE } from "./components/Hero";
import "./lib/gsap";
import Home from "./pages/Home";
// split heavier pages (MapLibre map etc.) out of the first download
const Favorites = lazy(() => import("./pages/Favorites"));
const DestinationPage = lazy(() => import("./pages/DestinationPage"));
const Universities = lazy(() => import("./pages/Universities"));
const PlacePage = lazy(() => import("./pages/PlacePage"));

const PageFallback = () => <div className="min-h-screen bg-brown" />;
import NotFound from "./pages/NotFound";

/**
 * Scroll to top on page change, or to #section when the link has a hash.
 * Same page → smooth scroll. Coming from another page → jump, then re-align a couple of times
 * while images/API content settle (ScrollTrigger refreshes would interrupt a smooth scroll).
 */
function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const prevPath = useRef(null);

  useEffect(() => { history.scrollRestoration = "manual"; }, []);

  useLayoutEffect(() => {
    // decide once per navigation (StrictMode runs this effect twice in development)
    if (prevPath.current?.key !== key) prevPath.current = { key, samePage: prevPath.current?.path === pathname, path: pathname };
    const { samePage } = prevPath.current;

    if (!hash) {
      if (!samePage) window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const target = () => document.getElementById(hash.slice(1));
    if (samePage) {
      target()?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    const align = () => {
      const top = target()?.getBoundingClientRect().top;
      if (top !== undefined && Math.abs(top) > 40) target().scrollIntoView({ behavior: "instant" });
    };
    const timers = [60, 500, 1200].map((ms) => setTimeout(align, ms));
    return () => timers.forEach(clearTimeout);
  }, [pathname, hash, key]);

  return null;
}

export default function App() {
  // the loader only plays on the very first visit of the session, and only on the home page
  const showLoader = useRef(!sessionStorage.getItem("seen-loader") && window.location.pathname === "/").current;
  useEffect(() => sessionStorage.setItem("seen-loader", "1"), []);

  return (
    <>
      {showLoader && <LoadingScreen heroImage={HERO_IMAGE} />}
      <ScrollManager />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<Home introDelay={showLoader ? 0.75 : 0.1} />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/universities" element={<Universities />} />
          <Route path="/place" element={<PlacePage />} />
          <Route path="/destination/:id" element={<DestinationPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
