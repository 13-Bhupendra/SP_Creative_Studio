import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Toaster } from "sonner";
import Lenis from "lenis";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { IntroLoader } from "@/components/IntroLoader";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { ScrollToTop } from "@/components/ScrollToTop";
import { PageShell } from "@/components/PageShell";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Projects from "@/pages/Projects";
import Testimonials from "@/pages/Testimonials";
import Process from "@/pages/Process";
import Faq from "@/pages/Faq";
import Contact from "@/pages/Contact";

const ROUTES = [
    { path: "/", variant: "home", el: <Home /> },
    { path: "/about", variant: "cards", el: <About /> },
    { path: "/services", variant: "cards", el: <Services /> },
    { path: "/projects", variant: "grid", el: <Projects /> },
    { path: "/testimonials", variant: "cards", el: <Testimonials /> },
    { path: "/process", variant: "list", el: <Process /> },
    { path: "/faq", variant: "list", el: <Faq /> },
    { path: "/contact", variant: "form", el: <Contact /> },
];

const PageWrapper = ({ children }) => (
    <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
        {children}
    </motion.div>
);

const AnimatedRoutes = () => {
    const location = useLocation();
    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                {ROUTES.map((r) => (
                    <Route
                        key={r.path}
                        path={r.path}
                        element={
                            <PageWrapper>
                                <PageShell variant={r.variant}>{r.el}</PageShell>
                            </PageWrapper>
                        }
                    />
                ))}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </AnimatePresence>
    );
};

const useLenis = () => {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
        let raf;
        const loop = (t) => {
            lenis.raf(t);
            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(raf);
            lenis.destroy();
        };
    }, []);
};

const Inner = () => {
    const [introDone, setIntroDone] = useState(() => {
        try {
            return sessionStorage.getItem("sp-intro") === "1";
        } catch {
            return false;
        }
    });
    useLenis();

    useEffect(() => {
        document.body.style.overflow = introDone ? "" : "hidden";
    }, [introDone]);

    const finishIntro = () => {
        try {
            sessionStorage.setItem("sp-intro", "1");
        } catch {}
        setIntroDone(true);
    };

    return (
        <>
            <AnimatePresence>{!introDone && <IntroLoader onDone={finishIntro} />}</AnimatePresence>
            <ScrollToTop />
            <div className="grain pointer-events-none fixed inset-0 z-[75]" aria-hidden="true" />
            <Navbar />
            <main className="relative min-h-screen">
                <AnimatedRoutes />
            </main>
            <Footer />
            <WhatsAppFloat />
            <Toaster position="bottom-left" theme="dark" />
        </>
    );
};

export default function App() {
    return (
        <ErrorBoundary>
            <BrowserRouter>
                <Inner />
            </BrowserRouter>
        </ErrorBoundary>
    );
}
