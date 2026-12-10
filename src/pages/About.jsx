import { Reveal } from "@/components/Reveal";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { FadeImage } from "@/components/FadeImage";
import { IMAGES } from "@/data/site";

const APPROACH = [
    {
        n: "01",
        title: "Story First",
        description: "Every video, post and page starts with the story it must tell — hooks, pacing and emotion before effects.",
    },
    {
        n: "02",
        title: "Craft Everything",
        description: "Colour grades, kerning, load-speed, export quality — the small things that make work feel expensive are never skipped.",
    },
    {
        n: "03",
        title: "Future-Facing",
        description: "AI model videos, modern web stacks and fresh formats — we adopt what's next early, so your brand leads instead of follows.",
    },
];

export default function About() {
    return (
        <>
            <PageHeader
                eyebrow="About Us"
                lines={["The studio behind", <>the <em className="font-display-italic text-acc">craft</em></>]}
                description="SP Creative Studio — a Chinchwad, Pune creative agency built on a film-maker's eye and a designer's discipline."
                image={IMAGES.about}
            />

            {/* Agency story */}
            <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:py-28" data-testid="about-story">
                <Reveal variant="left" className="lg:col-span-5">
                    <div className="grain relative overflow-hidden rounded-[2rem] border hairline">
                        <FadeImage src={IMAGES.about} alt="Inside SP Creative Studio" className="h-[440px] w-full object-cover sm:h-[540px]" />
                    </div>
                    <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.3em] text-mutd">
                        The studio · Chinchwad, Pune
                    </p>
                </Reveal>
                <div className="lg:col-span-7">
                    <SectionHeading
                        eyebrow="Our Story"
                        title={<>Built on an obsession with finish.</>}
                    />
                    <Reveal delay={0.1}>
                        <p className="mt-6 text-base leading-relaxed text-mutd">
                            SP Creative Studio began with a simple frustration — brands around us were doing
                            everything, and feeling like nothing. Feeds were cluttered, videos were
                            forgettable, websites were templates. We believed a small, focused studio could
                            change that for the businesses around Chinchwad, Pune: one brand at a time, one
                            frame at a time.
                        </p>
                    </Reveal>
                    <Reveal delay={0.16}>
                        <p className="mt-4 text-base leading-relaxed text-mutd">
                            Today we're a full creative practice — editing cinematic films and reels, shooting
                            products onto AI fashion models, designing identities, building fast modern
                            websites and running the campaigns that carry them. The intertwined{" "}
                            <span className="font-mono text-acc">SP</span> monogram and the{" "}
                            <span className="font-mono text-acc">5555</span> signature stand for the standard we
                            hold every project to: nothing leaves the studio until every detail holds.
                        </p>
                    </Reveal>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="mx-auto grid max-w-7xl gap-6 px-5 pb-24 sm:px-8 lg:grid-cols-2" data-testid="about-mission-vision">
                <Reveal variant="left">
                    <div className="group relative h-full overflow-hidden rounded-3xl border hairline bg-elev/50 p-10 transition-all duration-500 hover:border-acc/45 sm:p-12" data-testid="about-mission">
                        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-acc">Mission</p>
                        <h3 className="mt-6 font-display text-3xl font-light leading-snug sm:text-4xl">
                            To give every brand — however big or small — cinematic-grade creative work.
                        </h3>
                        <p className="mt-5 text-sm leading-relaxed text-mutd">
                            Video, design, AI and web that looks expensive because it's crafted, not because
                            it's costly. Clear process, honest timelines, work you're proud to publish.
                        </p>
                        <div className="absolute -bottom-12 -right-12 h-40 w-40 rounded-full bg-acc/10 blur-3xl transition-all duration-700 group-hover:bg-acc/25" aria-hidden="true" />
                    </div>
                </Reveal>
                <Reveal variant="right">
                    <div className="group relative h-full overflow-hidden rounded-3xl border hairline bg-elev/50 p-10 transition-all duration-500 hover:border-acc/45 sm:p-12" data-testid="about-vision">
                        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-acc">Vision</p>
                        <h3 className="mt-6 font-display text-3xl font-light leading-snug sm:text-4xl">
                            To be the creative partner ambitious brands trust before anyone else.
                        </h3>
                        <p className="mt-5 text-sm leading-relaxed text-mutd">
                            A studio that blends classic film craft with what's next — AI production, modern
                            web and campaign thinking — leading the creative scene in Pune and beyond.
                        </p>
                        <div className="absolute -bottom-12 -right-12 h-40 w-40 rounded-full bg-acc/10 blur-3xl transition-all duration-700 group-hover:bg-acc/25" aria-hidden="true" />
                    </div>
                </Reveal>
            </section>

            {/* Creative approach */}
            <section className="border-y hairline bg-elev/25 py-24 lg:py-28" data-testid="about-approach">
                <div className="mx-auto max-w-7xl px-5 sm:px-8">
                    <SectionHeading
                        eyebrow="Creative Approach"
                        title={<>How we think, make and ship.</>}
                        align="center"
                    />
                    <div className="mt-16 grid gap-6 lg:grid-cols-3">
                        {APPROACH.map((a, i) => (
                            <Reveal key={a.n} variant="up" delay={i * 0.1} className="h-full">
                                <div className="group h-full rounded-3xl border hairline bg-base/40 p-9 transition-all duration-500 hover:-translate-y-1 hover:border-acc/45">
                                    <span className="font-display text-5xl font-light text-outline">{a.n}</span>
                                    <h3 className="mt-6 font-display text-2xl font-light">{a.title}</h3>
                                    <p className="mt-3 text-sm leading-relaxed text-mutd">{a.description}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5555 statement */}
            <section className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8" data-testid="about-statement">
                <Reveal variant="zoom">
                    <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-acc">The 5555 Standard</p>
                    <blockquote className="mt-8 font-display text-3xl font-light italic leading-snug sm:text-4xl">
                        “Every project carries the same signature — patient craft, cinematic polish and finish
                        you can feel.”
                    </blockquote>
                    <p className="mt-8 font-mono text-xs tracking-[0.3em] text-mutd">
                        — SP CREATIVE STUDIO · 5555
                    </p>
                </Reveal>
            </section>

            <CTASection />
        </>
    );
}
