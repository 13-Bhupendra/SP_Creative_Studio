import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, Mail, Instagram, MessageCircle } from "lucide-react";
import { LogoMark } from "@/components/LogoMark";
import { NAV_LINKS, CONTACT } from "@/data/site";
import { cn } from "@/lib/utils";

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => setOpen(false), [location.pathname]);

    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    return (
        <>
            <header
                data-testid="navbar"
                className={cn(
                    "fixed inset-x-0 top-0 z-[80] transition-all duration-500",
                    scrolled ? "glass-nav border-b hairline py-3" : "py-5"
                )}
            >
                <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
                    <Link to="/" aria-label="SP Creative Studio — Home" className="shrink-0">
                        <LogoMark className="h-10 w-auto sm:h-11" />
                    </Link>

                    <nav className="hidden items-center gap-7 xl:flex">
                        {NAV_LINKS.map((l) => (
                            <NavLink
                                key={l.id}
                                to={l.to}
                                data-testid={`nav-link-${l.id}`}
                                className={({ isActive }) =>
                                    cn(
                                        "relative text-[13px] font-medium tracking-wide transition-colors duration-300",
                                        isActive ? "text-acc" : "text-body/70 hover:text-body"
                                    )
                                }
                            >
                                {({ isActive }) => (
                                    <>
                                        {l.label}
                                        {isActive && (
                                            <motion.span
                                                layoutId="nav-dot"
                                                className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-acc"
                                            />
                                        )}
                                    </>
                                )}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="flex items-center gap-3">
                        <Link
                            to="/contact"
                            data-testid="nav-cta-talk-btn"
                            className="hidden rounded-full bg-acc px-5 py-2.5 text-[13px] font-semibold text-base transition-all duration-300 hover:shadow-[0_0_28px_rgb(var(--accent)/0.45)] hover:brightness-110 sm:block"
                        >
                            Let's Talk
                        </Link>
                        <button
                            data-testid="mobile-menu-btn"
                            onClick={() => setOpen(true)}
                            aria-label="Open menu"
                            className="grid h-10 w-10 place-items-center rounded-full border hairline bg-elev/60 text-body xl:hidden"
                        >
                            <Menu size={18} />
                        </button>
                    </div>
                </div>
            </header>

            <AnimatePresence>
                {open && (
                    <motion.div className="fixed inset-0 z-[90] xl:hidden">
                        <motion.div
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setOpen(false)}
                        />
                        <motion.aside
                            data-testid="mobile-sidebar"
                            className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col border-l hairline bg-elev px-8 pb-10 pt-6"
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 30, stiffness: 260 }}
                        >
                            <div className="flex items-center justify-between">
                                <LogoMark className="h-9 w-auto" />
                                <button
                                    data-testid="mobile-menu-close-btn"
                                    onClick={() => setOpen(false)}
                                    aria-label="Close menu"
                                    className="grid h-10 w-10 place-items-center rounded-full border hairline text-body"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            <nav className="mt-12 flex flex-col gap-1">
                                {NAV_LINKS.map((l, i) => (
                                    <motion.div
                                        key={l.id}
                                        initial={{ opacity: 0, x: 40 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.08 + i * 0.055, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                                    >
                                        <NavLink
                                            to={l.to}
                                            data-testid={`mobile-nav-link-${l.id}`}
                                            className={({ isActive }) =>
                                                cn(
                                                    "group flex items-center justify-between border-b hairline py-4 font-display text-3xl font-light transition-colors",
                                                    isActive ? "text-acc" : "text-body hover:text-acc"
                                                )
                                            }
                                        >
                                            <span>{l.label}</span>
                                            <span className="font-mono text-[10px] tracking-[0.3em] text-mutd">
                                                0{i + 1}
                                            </span>
                                        </NavLink>
                                    </motion.div>
                                ))}
                            </nav>

                            <motion.div
                                className="mt-auto flex flex-col gap-4"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.55, duration: 0.5 }}
                            >
                                <Link
                                    to="/contact"
                                    data-testid="nav-cta-talk-btn"
                                    className="rounded-full bg-acc py-3.5 text-center text-sm font-semibold text-base"
                                >
                                    Let's Talk
                                </Link>
                                {(CONTACT.phoneRaw || CONTACT.whatsapp || CONTACT.email || CONTACT.instagram) && (
                                    <div className="flex items-center justify-center gap-3 text-mutd">
                                        {CONTACT.phoneRaw && <a href={`tel:${CONTACT.phoneRaw}`} data-testid="mobile-phone-link" aria-label="Call us" className="grid h-10 w-10 place-items-center rounded-full border hairline hover:text-acc"><Phone size={16} /></a>}
                                        {CONTACT.whatsapp && <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" data-testid="mobile-whatsapp-link" aria-label="WhatsApp us" className="grid h-10 w-10 place-items-center rounded-full border hairline hover:text-acc"><MessageCircle size={16} /></a>}
                                        {CONTACT.email && <a href={`mailto:${CONTACT.email}`} data-testid="mobile-email-link" aria-label="Email us" className="grid h-10 w-10 place-items-center rounded-full border hairline hover:text-acc"><Mail size={16} /></a>}
                                        {CONTACT.instagram && <a href={CONTACT.instagram} target="_blank" rel="noreferrer" data-testid="mobile-instagram-link" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border hairline hover:text-acc"><Instagram size={16} /></a>}
                                    </div>
                                )}
                            </motion.div>
                        </motion.aside>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
