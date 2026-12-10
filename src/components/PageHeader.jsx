import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MaskedLines } from "@/components/Reveal";

/* Shared inner-page hero: parallax image backdrop + masked headline reveal. */
export const PageHeader = ({ eyebrow, lines, description, image, children }) => {
    const ref = useRef(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "22%"]);

    return (
        <section ref={ref} className="relative flex min-h-[72svh] items-end overflow-hidden pb-20 pt-44 sm:pb-24" data-testid="page-header">
            <motion.div className="absolute inset-0 -top-10" style={{ y }} aria-hidden="true">
                <img src={image} alt="" className="h-full w-full scale-110 object-cover opacity-45" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-b from-base/80 via-base/60 to-base" aria-hidden="true" />
            <div
                className="absolute inset-0"
                style={{ background: "radial-gradient(720px 360px at 25% 30%, rgb(var(--accent) / 0.16), transparent 70%)" }}
                aria-hidden="true"
            />
            <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
                <motion.p
                    className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.35em] text-acc"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    <span className="h-px w-10 bg-acc" /> {eyebrow}
                </motion.p>
                <h1 className="mt-6 font-display text-5xl font-light leading-[1.04] sm:text-6xl lg:text-7xl" data-testid="page-header-title">
                    <MaskedLines lines={lines} onLoad delay={0.15} />
                </h1>
                {description && (
                    <motion.p
                        className="mt-7 max-w-xl text-base leading-relaxed text-mutd"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.55, duration: 0.8 }}
                    >
                        {description}
                    </motion.p>
                )}
                {children}
            </div>
        </section>
    );
};
