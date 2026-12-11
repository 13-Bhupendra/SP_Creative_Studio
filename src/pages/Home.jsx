import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { Reveal, MaskedLines } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { ProjectCard } from "@/components/ProjectCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { CTASection } from "@/components/CTASection";
import { FadeImage } from "@/components/FadeImage";
import { IMAGES, SERVICES, PROJECTS, TESTIMONIALS, WHY_US } from "@/data/site";
import { cn } from "@/lib/utils";

const featuredFilms = PROJECTS.filter((project) => project.category === "film").slice(0, 3);
const featuredWebsites = PROJECTS.filter((project) =>
    ["daksh-tours-and-travels", "akayra-lux", "bhupendra-portfolio"].includes(project.id)
);

const Hero = () => {
    const reduce = useReducedMotion();
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "22%"]);

    const line = (node, i) => (
        <span className="line-mask">
            <motion.span
                className="block will-change-transform"
                initial={reduce ? { opacity: 0 } : { y: "112%" }}
                animate={reduce ? { opacity: 1 } : { y: "0%" }}
                transition={{ duration: 1.05, delay: 0.15 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
                {node}
            </motion.span>
        </span>
    );

    return (
        <section ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden" data-testid="hero">
            <motion.div className="absolute inset-0 -top-12" style={{ y: bgY }} aria-hidden="true">
                <img
                    src={IMAGES.hero}
                    alt=""
                    className="h-full w-full scale-105 object-cover opacity-60 animate-kenburns"
                />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-b from-base/65 via-base/35 to-base" aria-hidden="true" />
            <div
                className="absolute inset-0"
                style={{ background: "radial-gradient(760px 420px at 78% 22%, rgb(var(--accent) / 0.2), transparent 68%)" }}
                aria-hidden="true"
            />

            <motion.div className="relative mx-auto w-full max-w-7xl px-5 pt-28 sm:px-8">
                <motion.p
                    className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.4em] text-acc sm:text-[11px]"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05, duration: 0.7 }}
                >
                    <span className="h-px w-10 bg-acc" /> SP Creative Studio — Chinchwad, Pune
                </motion.p>

                <h1
                    data-testid="hero-headline"
                    className="mt-7 font-display text-[clamp(2.35rem,7.2vw,5.3rem)] font-light leading-[1.05] tracking-tight"
                >
                    {line("We Turn Creative Ideas", 0)}
                    {line(
                        <>
                            Into <em className="font-display-italic text-acc">Digital Experiences</em>
                        </>,
                        1
                    )}
                </h1>

                <motion.p
                    className="mt-7 max-w-xl text-sm leading-relaxed sm:text-base"
                    style={{ color: "#EAE4F2" }}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                >
                    Video editing, AI model videos, web development, design and marketing — one studio with a
                    film-maker's eye, turning bold ideas into work people remember.
                </motion.p>

                <motion.div
                    className="mt-10 flex flex-wrap items-center gap-4"
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.75, duration: 0.8 }}
                >
                    <Link
                        to="/projects"
                        data-testid="hero-explore-projects-btn"
                        className="group inline-flex items-center gap-2 rounded-full bg-acc px-8 py-4 text-sm font-semibold text-base transition-all duration-300 hover:shadow-[0_0_36px_rgb(var(--accent)/0.5)] hover:brightness-110"
                    >
                        Explore Projects
                        <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                    <Link
                        to="/contact"
                        data-testid="hero-contact-btn"
                        className="rounded-full border hairline bg-base/40 px-8 py-4 text-sm font-medium text-body backdrop-blur-sm transition-all duration-300 hover:border-acc/60 hover:text-acc"
                    >
                        Let's Talk
                    </Link>
                </motion.div>
            </motion.div>

            <motion.div
                className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.8 }}
                aria-hidden="true"
            >
                <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-mutd">Scroll</span>
                <motion.span
                    className="h-10 w-px bg-gradient-to-b from-acc to-transparent"
                    animate={reduce ? {} : { scaleY: [1, 0.4, 1], opacity: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
            </motion.div>
        </section>
    );
};

const ServicePreview = ({ s, i }) => {
    const Icon = s.icon;
    return (
        <Reveal variant={i % 3 === 0 ? "left" : i % 3 === 1 ? "up" : "right"} delay={(i % 3) * 0.07} className="h-full">
            <Link
                to="/services"
                data-testid={`service-preview-${s.id}`}
                className="group block h-full overflow-hidden rounded-3xl border hairline bg-elev/50 transition-all duration-500 hover:-translate-y-1.5 hover:border-acc/45 hover:shadow-[0_24px_60px_-28px_rgb(var(--accent)/0.35)]"
            >
                <div className="relative h-44 overflow-hidden">
                    <FadeImage
                        src={s.image}
                        alt={s.title}
                        className="h-full w-full object-cover transition-transform duration-[time:1.1s] ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-elev via-elev/25 to-transparent" aria-hidden="true" />
                    <span className="absolute bottom-4 left-5 grid h-10 w-10 place-items-center rounded-xl bg-acc text-base shadow-[0_8px_24px_rgb(var(--accent)/0.4)]">
                        <Icon size={18} />
                    </span>
                </div>
                <div className="p-6">
                    <h3 className="font-display text-2xl font-light">{s.title}</h3>
                    <p className="mt-1 text-xs text-mutd">{s.tagline}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-acc">
                        Explore
                        <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                </div>
            </Link>
        </Reveal>
    );
};

const WhyItem = ({ w, i, className }) => (
    <Reveal variant={i % 2 ? "right" : "left"} delay={(i % 2) * 0.08} className={cn("h-full", className)}>
        <div className="group relative h-full overflow-hidden rounded-3xl border hairline bg-elev/50 p-8 transition-all duration-500 hover:border-acc/45 sm:p-10">
            <span className="font-mono text-xs tracking-[0.3em] text-acc/60">0{i + 1}</span>
            <h3 className="mt-6 font-display text-3xl font-light">{w.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-mutd">{w.description}</p>
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-acc/10 blur-2xl transition-all duration-700 group-hover:bg-acc/25" aria-hidden="true" />
        </div>
    </Reveal>
);

export default function Home() {
    return (
        <>
            <Hero />

            <div className="border-y hairline py-7">
                <Marquee />
            </div>

            {/* Agency introduction */}
            <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32" data-testid="home-intro">
                <Reveal variant="left">
                    <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.35em] text-acc">
                        <span className="h-px w-10 bg-acc" /> The Studio
                    </p>
                    <h2 className="mt-5 font-display text-4xl font-light leading-[1.08] sm:text-5xl">
                        A film-maker's eye.
                        <br />
                        A <em className="font-display-italic text-acc">designer's</em> discipline.
                    </h2>
                    <p className="mt-6 max-w-lg text-base leading-relaxed text-mutd">
                        SP Creative Studio is a creative agency from Chinchwad, Pune, built around one belief —
                        great work should feel cinematic. We cut films like stories, design like brand
                        custodians, build websites like products and run campaigns like growth partners.
                    </p>
                    <p className="mt-4 max-w-lg text-base leading-relaxed text-mutd">
                        From reels and AI model videos to full brand identities and web experiences, everything
                        passes through the same bar: the <span className="font-mono text-acc">5555</span> standard
                        of finish — patient craft, colour, motion and detail you can feel.
                    </p>
                    <div className="mt-9 flex flex-wrap gap-4">
                        <Link
                            to="/about"
                            data-testid="home-more-about-btn"
                            className="group inline-flex items-center gap-2 rounded-full border hairline px-7 py-3.5 text-sm font-medium transition-all duration-300 hover:border-acc/60 hover:text-acc"
                        >
                            More About Us
                            <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                        <Link to="/services" data-testid="home-services-link" className="inline-flex items-center gap-2 px-2 py-3.5 text-sm font-semibold text-acc transition-colors hover:text-body">
                            Explore Services <ArrowUpRight size={15} />
                        </Link>
                    </div>
                </Reveal>
                <Reveal variant="right">
                    <div className="relative">
                        <div className="grain overflow-hidden rounded-[2rem] border hairline">
                            <FadeImage src={IMAGES.about} alt="SP Creative Studio workspace" className="h-[420px] w-full object-cover sm:h-[500px]" />
                        </div>
                        <div className="absolute -bottom-6 -left-4 flex items-center gap-4 rounded-2xl border hairline bg-elev/90 px-6 py-4 backdrop-blur-xl sm:left-8" data-testid="home-intro-chip">
                            <span className="font-mono text-2xl tracking-[0.2em] text-acc">5555</span>
                            <span className="h-8 w-px bg-acc/30" />
                            <span className="text-xs leading-snug text-mutd">
                                The SP standard of
                                <br />
                                finish · Chinchwad, Pune
                            </span>
                        </div>
                    </div>
                </Reveal>
            </section>

            {/* Services preview */}
            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8" data-testid="home-services-preview">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <SectionHeading
                        eyebrow="What We Do"
                        title={<>Six crafts. One studio.</>}
                        description="Everything your brand needs to look premium and perform — under one roof."
                    />
                    <Reveal variant="right">
                        <Link to="/services" data-testid="home-all-services-btn" className="group inline-flex items-center gap-2 rounded-full border hairline px-7 py-3.5 text-sm font-medium transition-all duration-300 hover:border-acc/60 hover:text-acc">
                            All Services <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </Reveal>
                </div>
                <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {SERVICES.map((s, i) => (
                        <ServicePreview key={s.id} s={s} i={i} />
                    ))}
                </div>
            </section>

            {/* Featured projects */}
            <section className="border-y hairline bg-elev/25 py-24 lg:py-32" data-testid="home-featured-projects">
                <div className="mx-auto max-w-7xl px-5 sm:px-8">
                    <div className="flex flex-wrap items-end justify-between gap-6">
                        <SectionHeading
                            eyebrow="Selected Work"
                            title={<>Featured projects</>}
                            description="A look across cinematic films, AI model videos and website demos from the studio."
                        />
                        <Reveal variant="right">
                            <Link to="/projects" data-testid="home-all-projects-btn" className="group inline-flex items-center gap-2 rounded-full border hairline px-7 py-3.5 text-sm font-medium transition-all duration-300 hover:border-acc/60 hover:text-acc">
                                Explore All Projects <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                            </Link>
                        </Reveal>
                    </div>
                    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {featuredFilms.map((project, index) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                index={index}
                                onOpen={() => {}}
                                showPlayIcon={false}
                            />
                        ))}
                    </div>
                    <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {featuredWebsites.map((project, index) => (
                            <ProjectCard key={project.id} project={project} index={index} onOpen={() => {}} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Why choose us */}
            <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32" data-testid="home-why-us">
                <SectionHeading
                    eyebrow="Why Choose Us"
                    title={<>Premium work, without the premium-agency friction.</>}
                    description="A small studio with a big-studio bar: cinematic standards, honest timelines and one team across video, design, AI and web."
                    align="center"
                />
                <div className="mt-14 grid gap-6 lg:grid-cols-12">
                    <WhyItem w={WHY_US[0]} i={0} className="lg:col-span-7" />
                    <WhyItem w={WHY_US[1]} i={1} className="lg:col-span-5" />
                    <WhyItem w={WHY_US[2]} i={2} className="lg:col-span-5" />
                    <WhyItem w={WHY_US[3]} i={3} className="lg:col-span-7" />
                </div>
            </section>

            {/* Testimonials preview */}
            <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:pb-32" data-testid="home-testimonials-preview">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <SectionHeading
                        eyebrow="Kind Words"
                        title={<>What clients say</>}
                        description="Reviews from brands and creators we've crafted for."
                    />
                    <Reveal variant="right">
                        <Link to="/testimonials" data-testid="home-all-testimonials-btn" className="group inline-flex items-center gap-2 rounded-full border hairline px-7 py-3.5 text-sm font-medium transition-all duration-300 hover:border-acc/60 hover:text-acc">
                            Read All Reviews <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </Reveal>
                </div>
                <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {TESTIMONIALS.slice(0, 3).map((t, i) => (
                        <TestimonialCard key={t.id} t={t} index={i} />
                    ))}
                </div>
            </section>

            <CTASection />
        </>
    );
}
