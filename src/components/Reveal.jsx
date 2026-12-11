import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const VARIANTS = {
    up: { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } },
    left: { hidden: { opacity: 0, x: -56 }, show: { opacity: 1, x: 0 } },
    right: { hidden: { opacity: 0, x: 56 }, show: { opacity: 1, x: 0 } },
    zoom: { hidden: { opacity: 0, scale: 0.94 }, show: { opacity: 1, scale: 1 } },
    fade: { hidden: { opacity: 0 }, show: { opacity: 1 } },
};

export const Reveal = ({
    variant = "up",
    delay = 0,
    duration = 0.85,
    className,
    children,
    once = true,
    amount = 0.15,
    ...rest
}) => {
    const reduce = useReducedMotion();
    const [isMobile, setIsMobile] = useState(() =>
        typeof window !== "undefined" && window.matchMedia("(max-width: 639px)").matches
    );
    useEffect(() => {
        const mediaQuery = window.matchMedia("(max-width: 639px)");
        const update = () => setIsMobile(mediaQuery.matches);
        update();
        mediaQuery.addEventListener("change", update);
        return () => mediaQuery.removeEventListener("change", update);
    }, []);

    const mobileVariant = isMobile && (variant === "left" || variant === "right") ? "up" : variant;
    const v = reduce ? { hidden: { opacity: 0 }, show: { opacity: 1 } } : VARIANTS[mobileVariant] || VARIANTS.up;
    return (
        <motion.div
            className={className}
            variants={v}
            initial="hidden"
            whileInView="show"
            viewport={{ once, amount }}
            transition={{ duration: reduce ? 0.3 : duration, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
            {...rest}
        >
            {children}
        </motion.div>
    );
};

/* Masked line-by-line reveal for display type. */
export const MaskedLines = ({ lines, className, lineClassName, delay = 0, onLoad = false }) => {
    const reduce = useReducedMotion();
    const anim = onLoad
        ? { initial: "hidden", animate: "show" }
        : { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.4 } };
    return (
        <span className={className}>
            {lines.map((line, i) => (
                <span key={i} className="line-mask">
                    <motion.span
                        className={cn("block will-change-transform", lineClassName)}
                        variants={{
                            hidden: reduce ? { opacity: 0 } : { y: "112%" },
                            show: reduce ? { opacity: 1 } : { y: "0%" },
                        }}
                        transition={{ duration: reduce ? 0.4 : 1, delay: reduce ? 0 : delay + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
                        {...anim}
                    >
                        {line}
                    </motion.span>
                </span>
            ))}
        </span>
    );
};
