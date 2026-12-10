import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { CTASection } from "@/components/CTASection";
import { PROCESS_STEPS, IMAGES } from "@/data/site";
import { cn } from "@/lib/utils";

export default function Process() {
    return (
        <>
            <PageHeader
                eyebrow="Our Process"
                lines={["From idea to", <>final <em className="font-display-italic text-acc">delivery</em></>]}
                description="Four calm, clear stages — so you always know what's happening, what's next and when it lands."
                image={IMAGES.hero}
            />

            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28" data-testid="process-timeline">
                <div className="relative">
                    <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-acc/30 to-transparent lg:block" aria-hidden="true" />
                    <div className="space-y-16 lg:space-y-28">
                        {PROCESS_STEPS.map((s, i) => {
                            const left = i % 2 === 0;
                            return (
                                <div key={s.step} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-24">
                                    <Reveal variant={left ? "left" : "right"} className={cn(!left && "lg:order-2")}>
                                        <div className="group relative overflow-hidden rounded-3xl border hairline bg-elev/50 p-9 transition-all duration-500 hover:border-acc/45 sm:p-12" data-testid={`process-step-${i + 1}`}>
                                            <span className="font-display text-6xl font-light text-outline sm:text-7xl">{s.step}</span>
                                            <h3 className="mt-6 font-display text-3xl font-light">{s.title}</h3>
                                            <p className="mt-4 text-sm leading-relaxed text-mutd">{s.description}</p>
                                            <div className="mt-6 flex flex-wrap gap-2">
                                                {s.points.map((pt) => (
                                                    <span key={pt} className="rounded-full border hairline px-3.5 py-1.5 text-[11px] text-body/80">
                                                        {pt}
                                                    </span>
                                                ))}
                                            </div>
                                            <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-acc/10 blur-3xl transition-all duration-700 group-hover:bg-acc/25" aria-hidden="true" />
                                        </div>
                                    </Reveal>
                                    <div className={cn("hidden lg:block", !left && "lg:order-1")} aria-hidden="true">
                                        <div className="flex items-center gap-4">
                                            <span className="h-px flex-1 bg-acc/20" />
                                            <span className="h-3 w-3 rounded-full border-2 border-acc bg-base" />
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <CTASection title="Stage one is a conversation. Start it today." />
        </>
    );
}
