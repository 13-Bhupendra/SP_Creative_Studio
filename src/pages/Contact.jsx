import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck, Phone, Mail, MapPin, Instagram, MessageCircle, Send, X } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { CONTACT, SERVICES, BUDGET_OPTIONS, IMAGES } from "@/data/site";

const WEB3FORMS_ACCESS_KEY = "0a1a5a5b-86ef-4112-b5e2-ed522b4f1b68";

const INFO = [
    { icon: Phone, label: "Phone", value: CONTACT.phoneDisplay || "Not configured", href: CONTACT.phoneRaw ? `tel:${CONTACT.phoneRaw}` : undefined, testid: "contact-info-phone" },
    { icon: Mail, label: "Email", value: CONTACT.email || "Use the enquiry form", href: CONTACT.email ? `mailto:${CONTACT.email}` : undefined, testid: "contact-info-email" },
    { icon: MapPin, label: "Location", value: CONTACT.location, testid: "contact-info-location" },
    { icon: Instagram, label: "Instagram", value: CONTACT.instagramHandle || "Not configured", href: CONTACT.instagram || undefined, testid: "contact-info-instagram" },
];

const inputCls =
    "mt-3 w-full rounded-xl border hairline bg-base/50 px-5 py-3.5 text-sm outline-none transition-colors placeholder:text-mutd/60 focus:border-acc/60";
const labelCls = "font-mono text-[10px] uppercase tracking-[0.25em] text-mutd";
const successMessage = "Your message has been submitted successfully! We will get back to you within 24 hours.";

export default function Contact() {
    const [params] = useSearchParams();
    const preselect = params.get("service") || "";
    const [form, setForm] = useState({ name: "", email: "", phone: "", service: preselect, budget: "", message: "" });
    const [submitting, setSubmitting] = useState(false);
    const [submissionError, setSubmissionError] = useState("");
    const [showSuccess, setShowSuccess] = useState(false);
    const set = (k) => (e) => setForm((current) => ({ ...current, [k]: e.target.value }));

    useEffect(() => {
        if (!showSuccess) return undefined;
        const closeOnEscape = (event) => {
            if (event.key === "Escape") setShowSuccess(false);
        };
        window.addEventListener("keydown", closeOnEscape);
        return () => window.removeEventListener("keydown", closeOnEscape);
    }, [showSuccess]);

    const submitForm = async (event) => {
        event.preventDefault();
        setSubmitting(true);
        setSubmissionError("");

        try {
            const response = await fetch(event.currentTarget.action, {
                method: "POST",
                body: new FormData(event.currentTarget),
                headers: { Accept: "application/json" },
            });
            const result = await response.json();

            if (!response.ok || result.success !== true) {
                throw new Error(result.message || "Your message could not be submitted. Please try again.");
            }

            setForm({ name: "", email: "", phone: "", service: preselect, budget: "", message: "" });
            setShowSuccess(true);
        } catch (error) {
            setSubmissionError(
                error instanceof Error ? error.message : "Your message could not be submitted. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <>
            <PageHeader
                eyebrow="Contact Us"
                lines={["Let's create", <>something <em className="font-display-italic text-acc">together</em></>]}
                description="Tell us about your project — films, AI videos, design, web or marketing. We reply fast and plan honestly."
                image={IMAGES.hero}
            />

            <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-5" data-testid="contact-section">
                {/* Info cards */}
                <div className="min-w-0 space-y-4 lg:col-span-2">
                    {INFO.map((item, i) => {
                        const Icon = item.icon;
                        const inner = (
                            <div className="group flex items-center gap-5 rounded-2xl border hairline bg-elev/50 p-6 transition-all duration-500 hover:border-acc/45" data-testid={item.testid}>
                                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border hairline bg-base/60 text-acc transition-all duration-500 group-hover:border-acc/50 group-hover:shadow-[0_0_18px_rgb(var(--accent)/0.35)]">
                                    <Icon size={19} />
                                </span>
                                <div className="min-w-0">
                                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mutd">{item.label}</p>
                                    <p className="mt-1 truncate text-sm font-medium">{item.value}</p>
                                </div>
                            </div>
                        );
                        return (
                            <Reveal key={item.label} variant="left" delay={i * 0.07}>
                                {item.href ? <a href={item.href} target={item.label === "Instagram" ? "_blank" : undefined} rel="noreferrer" className="block">{inner}</a> : inner}
                            </Reveal>
                        );
                    })}

                    {CONTACT.whatsapp && (
                        <Reveal variant="left" delay={0.3}>
                            <a
                                href={CONTACT.whatsapp}
                                target="_blank"
                                rel="noreferrer"
                                data-testid="contact-whatsapp-card"
                                className="group flex items-center justify-between gap-4 rounded-2xl bg-[#25D366] p-6 text-base transition-all duration-300 hover:brightness-110"
                            >
                                <div>
                                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-base/80">Fastest reply</p>
                                    <p className="mt-1 text-sm font-bold">WhatsApp us directly</p>
                                </div>
                                <span className="grid h-12 w-12 place-items-center rounded-xl bg-base/15">
                                    <MessageCircle size={20} />
                                </span>
                            </a>
                        </Reveal>
                    )}
                </div>

                {/* Enquiry form */}
                <Reveal variant="right" className="min-w-0 lg:col-span-3">
                    <div className="rounded-3xl border hairline bg-elev/50 p-8 sm:p-10" data-testid="contact-form-card">
                        <form
                            action="https://api.web3forms.com/submit"
                            method="POST"
                            onSubmit={submitForm}
                            data-testid="contact-form"
                        >
                                <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
                                <h2 className="font-display text-3xl font-light">Project enquiry</h2>
                                <p className="mt-2 text-sm text-mutd">A few details and we'll take it from there.</p>

                                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                                    <div>
                                        <label className={labelCls} htmlFor="c-name">Name *</label>
                                        <input id="c-name" data-testid="contact-input-name" name="name" required value={form.name} onChange={set("name")} placeholder="Your full name" className={inputCls} />
                                    </div>
                                    <div>
                                        <label className={labelCls} htmlFor="c-email">Email *</label>
                                        <input id="c-email" data-testid="contact-input-email" type="email" name="email" required value={form.email} onChange={set("email")} placeholder="you@example.com" className={inputCls} />
                                    </div>
                                    <div>
                                        <label className={labelCls} htmlFor="c-phone">Phone</label>
                                        <input id="c-phone" data-testid="contact-input-phone" type="tel" name="phone" value={form.phone} onChange={set("phone")} placeholder="Your phone number" className={inputCls} />
                                    </div>
                                    <div>
                                        <label className={labelCls} htmlFor="c-service">Service</label>
                                        <select id="c-service" data-testid="contact-select-service" name="service" value={form.service} onChange={set("service")} className={inputCls}>
                                            <option value="">Select a service</option>
                                            {SERVICES.map((s) => (
                                                <option key={s.id} value={s.title}>{s.title}</option>
                                            ))}
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                    <div className="sm:col-span-2">
                                        <label className={labelCls} htmlFor="c-budget">Budget</label>
                                        <select id="c-budget" data-testid="contact-select-budget" name="budget" value={form.budget} onChange={set("budget")} className={inputCls}>
                                            <option value="">Select a budget range</option>
                                            {BUDGET_OPTIONS.map((b) => (
                                                <option key={b} value={b}>{b}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="sm:col-span-2">
                                        <label className={labelCls} htmlFor="c-message">Project Details *</label>
                                        <textarea id="c-message" data-testid="contact-input-details" rows={5} name="message" required value={form.message} onChange={set("message")} placeholder="Tell us about your project — goals, timeline, references…" className={`${inputCls} resize-none`} />
                                    </div>
                                </div>

                                {submissionError && (
                                    <p className="mt-6 rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-500" role="alert">
                                        {submissionError}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    data-testid="contact-submit-btn"
                                    disabled={submitting}
                                    aria-busy={submitting}
                                    className="mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full bg-acc py-4 text-sm font-semibold text-base transition-all duration-300 hover:shadow-[0_0_36px_rgb(var(--accent)/0.5)] hover:brightness-110 disabled:opacity-60 sm:px-14"
                                >
                                    <Send size={15} /> {submitting ? "Sending..." : "Send Enquiry"}
                                </button>
                            </form>
                    </div>
                </Reveal>
            </section>

            <AnimatePresence>
                {showSuccess && (
                    <motion.div
                        className="fixed inset-0 z-[110] grid place-items-center bg-base/75 p-5 backdrop-blur-md"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={(event) => {
                            if (event.target === event.currentTarget) setShowSuccess(false);
                        }}
                    >
                        <motion.div
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="contact-success-title"
                            aria-describedby="contact-success-message"
                            className="relative w-full max-w-md rounded-3xl border hairline bg-elev p-8 text-center shadow-2xl sm:p-10"
                            initial={{ opacity: 0, y: 20, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 12, scale: 0.98 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <button
                                type="button"
                                onClick={() => setShowSuccess(false)}
                                aria-label="Close success message"
                                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-mutd transition-colors hover:bg-base hover:text-body"
                            >
                                <X size={17} />
                            </button>
                            <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-500/10 text-emerald-500 ring-1 ring-emerald-500/20">
                                <CircleCheck size={42} strokeWidth={1.7} />
                            </span>
                            <h2 id="contact-success-title" className="mt-6 font-display text-3xl font-light">
                                Message received
                            </h2>
                            <p id="contact-success-message" className="mt-3 text-sm leading-relaxed text-mutd">
                                {successMessage}
                            </p>
                            <button
                                type="button"
                                onClick={() => setShowSuccess(false)}
                                className="mt-8 rounded-full bg-acc px-8 py-3 text-sm font-semibold text-base transition-all hover:brightness-110"
                            >
                                Done
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
