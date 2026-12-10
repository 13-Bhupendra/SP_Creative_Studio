import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { CTASection } from "@/components/CTASection";
import { SERVICES, IMAGES } from "@/data/site";

export default function Services() {
    return (
        <>
            <PageHeader
                eyebrow="Services"
                lines={["Six crafts.", <>One <em className="font-display-italic text-acc">studio</em>.</>]}
                description="From cinematic films to AI model videos, full brand identities to fast modern websites — every craft your brand needs, held to one standard of finish."
                image={IMAGES.hero}
            />

            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24" data-testid="services-grid">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {SERVICES.map((s, i) => (
                        <ServiceCard key={s.id} service={s} index={i} />
                    ))}
                </div>
            </section>

            {/* Process teaser */}
            <section className="border-y hairline bg-elev/25 py-20" data-testid="services-process-teaser">
                <div className="mx-auto max-w-7xl px-5 sm:px-8">
                    <SectionHeading
                        eyebrow="How It Works"
                        title={<>A calm, clear process.</>}
                        align="center"
                    />
                    <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {["Discussion", "Planning", "Creative Production", "Final Delivery"].map((step, i) => (
                            <Reveal key={step} variant="up" delay={i * 0.09} className="h-full">
                                <Link
                                    to="/process"
                                    data-testid={`services-process-step-${i + 1}`}
                                    className="group flex h-full items-center justify-between gap-4 rounded-2xl border hairline bg-base/40 px-7 py-6 transition-all duration-500 hover:border-acc/50"
                                >
                                    <div>
                                        <span className="font-mono text-[10px] tracking-[0.3em] text-acc/70">0{i + 1}</span>
                                        <p className="mt-2 font-display text-xl font-light">{step}</p>
                                    </div>
                                    <ArrowRight size={16} className="shrink-0 text-mutd transition-all duration-300 group-hover:translate-x-1 group-hover:text-acc" />
                                </Link>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <CTASection title="Know what you need? Let's scope it." />
        </>
    );
}
