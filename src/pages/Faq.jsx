import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, MessageCircle } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CTASection } from "@/components/CTASection";
import { FAQS, CONTACT, IMAGES } from "@/data/site";
import { cn } from "@/lib/utils";

const FaqItem = ({ faq, i, open, onToggle }) => (
    <div
        className={cn(
            "overflow-hidden rounded-2xl border transition-colors duration-500",
            open ? "border-acc/45 bg-elev/70" : "hairline bg-elev/40"
        )}
        data-testid={`faq-item-${i}`}
    >
        <button
            data-testid={`faq-question-${i}`}
            onClick={onToggle}
            aria-expanded={open}
            className="flex w-full items-center justify-between gap-6 px-7 py-6 text-left"
        >
            <span className={cn("font-display text-xl font-light transition-colors duration-300 sm:text-2xl", open && "text-acc")}>
                {faq.q}
            </span>
            <motion.span
                animate={{ rotate: open ? 45 : 0 }}
                transition={{ duration: 0.3 }}
                className={cn(
                    "grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors duration-300",
                    open ? "border-acc bg-acc text-base" : "hairline text-acc"
                )}
            >
                <Plus size={16} />
            </motion.span>
        </button>
        <AnimatePresence initial={false}>
            {open && (
                <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                    data-testid={`faq-answer-${i}`}
                >
                    <p className="px-7 pb-7 text-sm leading-relaxed text-mutd sm:text-[15px]">{faq.a}</p>
                </motion.div>
            )}
        </AnimatePresence>
    </div>
);

export default function Faq() {
    const [openIndex, setOpenIndex] = useState(0);
    return (
        <>
            <PageHeader
                eyebrow="FAQ"
                lines={["Questions,", <>answered <em className="font-display-italic text-acc">honestly</em></>]}
                description="Everything clients usually ask before starting — timelines, pricing, revisions, AI production and more."
                image={IMAGES.cta}
            />

            <section className="mx-auto max-w-3xl px-5 py-20 sm:px-8" data-testid="faq-list">
                <div className="space-y-4">
                    {FAQS.map((f, i) => (
                        <FaqItem key={i} faq={f} i={i} open={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? -1 : i)} />
                    ))}
                </div>

                <div className="mt-14 rounded-3xl border hairline bg-elev/50 p-10 text-center" data-testid="faq-contact-card">
                    <h3 className="font-display text-3xl font-light">Still have a question?</h3>
                    <p className="mt-3 text-sm text-mutd">Ask us directly — we usually reply within minutes.</p>
                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                        <a
                            href={CONTACT.whatsapp}
                            target="_blank"
                            rel="noreferrer"
                            data-testid="faq-whatsapp-btn"
                            className="inline-flex items-center gap-2 rounded-full bg-acc px-8 py-3.5 text-sm font-semibold text-base transition-all duration-300 hover:brightness-110"
                        >
                            <MessageCircle size={16} /> WhatsApp Us
                        </a>
                        <a
                            href={`tel:${CONTACT.phoneRaw}`}
                            data-testid="faq-phone-btn"
                            className="rounded-full border hairline px-8 py-3.5 text-sm font-medium transition-all duration-300 hover:border-acc/60 hover:text-acc"
                        >
                            Call {CONTACT.phoneDisplay}
                        </a>
                    </div>
                </div>
            </section>

            <CTASection title="Answered? Then let's begin." />
        </>
    );
}
