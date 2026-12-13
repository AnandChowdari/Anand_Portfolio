import React, { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { ReactLenis, useLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import Navbar from "./components/Navbar";
import { BriefProvider } from "./components/cinema/brief";
import { BookingProvider, LightboxProvider } from "./components/cinema/primitives";
import { siteConfig } from "./config/site";
import Index from "./pages/Index";
import For from "./pages/For";
import Mentorship from "./pages/Mentorship";
import Resume from "./pages/Resume";
import Work from "./pages/Work";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();
  useEffect(() => {
    if (!lenis) return;
    if (!hash) {
      lenis.scrollTo(0, { immediate: true, force: true });
      return;
    }
    // Arriving at a homepage section from another page: wait for it to mount.
    let tries = 0;
    let raf = 0;
    const seek = () => {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        lenis.resize();
        lenis.scrollTo(el, { immediate: true, force: true });
      } else if (tries++ < 60) raf = requestAnimationFrame(seek);
    };
    raf = requestAnimationFrame(seek);
    return () => cancelAnimationFrame(raf);
  }, [pathname, hash, lenis]);
  return null;
};

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Index />} />
        <Route path="/work" element={<Work />} />
        <Route path="/for/:slug" element={<For />} />
        <Route path="/mentorship" element={<Mentorship />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/portfolio" element={<Navigate to="/work" replace />} />
        <Route path="/contact" element={<Navigate to="/#contact" replace />} />
        <Route path="/testimonials" element={<Navigate to="/#voices" replace />} />
        <Route path="/services" element={<Navigate to="/#services" replace />} />
        <Route path="/about" element={<Navigate to="/#results" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <ReactLenis
        root
        options={{
          lerp: 0.085,
          smoothWheel: true,
          anchors: { offset: 0, duration: 1.6 },
          wheelMultiplier: 1.0,
          touchMultiplier: 1.2,
        }}
      >
        <BrowserRouter>
          <LightboxProvider>
            <BriefProvider>
              <BookingProvider links={siteConfig.calendly}>
                <ScrollToTop />
                <Navbar />
                <AnimatedRoutes />
              </BookingProvider>
            </BriefProvider>
          </LightboxProvider>
        </BrowserRouter>
      </ReactLenis>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

