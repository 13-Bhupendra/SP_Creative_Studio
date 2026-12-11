import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { IMAGES, CONTACT } from "@/data/site";

export const CTASection = ({ title = "Have an idea? Let's make it unforgettable.", subtitle = "Tell us about your project — we reply fast, plan honestly and deliver work you'll be proud to show." }) => (
    <section className="mx-auto my-20 max-w-7xl px-5 sm:my-28 sm:px-8" data-testid="cta-section">
        <Reveal variant="zoom" amount={0.25}>
            <div className="grain relative overflow-hidden rounded-[2rem] border hairline">
                <img src={IMAGES.cta} alt="" className="absolute inset-0 h-full w-full object-cover" aria-hidden="true" />
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "linear-gradient(180deg, rgb(21 18 27 / 0) 0%, rgb(21 18 27 / 0.52) 20%, rgb(21 18 27 / 0.65) 52%, rgb(21 18 27 / 0.52) 82%, rgb(21 18 27 / 0) 100%)",
                    }}
                    aria-hidden="true"
                />
                <div
                    className="absolute inset-0"
                    style={{ background: "radial-gradient(640px 320px at 50% 110%, rgb(var(--accent) / 0.28), transparent 70%)" }}
                    aria-hidden="true"
                />
                <div className="relative flex flex-col items-center px-6 py-20 text-center sm:px-12 sm:py-24">
                    <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-acc">Ready when you are</p>
                    <h2 className="mt-6 max-w-3xl font-display text-4xl font-light leading-[1.08] sm:text-5xl lg:text-6xl">
                        {title}
                    </h2>
                    <p className="mt-5 max-w-xl text-sm leading-relaxed sm:text-base" style={{ color: "#EAE4F2" }}>{subtitle}</p>
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                        <Link
                            to="/contact"
                            data-testid="cta-talk-btn"
                            className="group inline-flex items-center gap-2 rounded-full bg-acc px-8 py-4 text-sm font-semibold text-base transition-all duration-300 hover:shadow-[0_0_36px_rgb(var(--accent)/0.5)] hover:brightness-110"
                        >
                            Let's Talk
                            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                        {CONTACT.whatsapp && (
                            <a
                                href={CONTACT.whatsapp}
                                target="_blank"
                                rel="noreferrer"
                                data-testid="cta-whatsapp-btn"
                                className="inline-flex items-center gap-2 rounded-full border hairline px-8 py-4 text-sm font-medium text-body transition-all duration-300 hover:border-acc/60 hover:text-acc"
                            >
                                <MessageCircle size={16} /> WhatsApp Us
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </Reveal>
    </section>
);
