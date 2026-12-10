import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import logoWhite from "@/assets/sp-logo-white.png";

export const IntroLoader = ({ onDone }) => {
    const reduce = useReducedMotion();

    useEffect(() => {
        const t = setTimeout(onDone, reduce ? 800 : 2400);
        return () => clearTimeout(t);
    }, [onDone, reduce]);

    return (
        <motion.div
            data-testid="intro-loader"
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-base grain"
            exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
        >
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(600px 340px at 50% 42%, rgb(var(--accent) / 0.14), transparent 70%)",
                }}
            />
            <motion.img
                src={logoWhite}
                alt="SP Creative Studio"
                className="relative w-56 sm:w-72"
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.82, filter: "blur(10px)" }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.p
                className="relative mt-6 font-mono text-[11px] uppercase tracking-[0.55em] text-mutd"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.7 }}
            >
                Creative Studio
            </motion.p>
            <motion.p
                className="relative mt-2 font-mono text-xs tracking-[0.4em] text-acc"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.85, duration: 0.7 }}
            >
                5 5 5 5
            </motion.p>
            <motion.div
                className="absolute bottom-0 left-0 h-[2px] bg-acc"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: reduce ? 0.6 : 2.1, ease: "easeInOut" }}
            />
        </motion.div>
    );
};
