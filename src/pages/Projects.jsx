import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { ProjectCard, ProjectLightbox } from "@/components/ProjectCard";
import { CTASection } from "@/components/CTASection";
import { PROJECTS, PROJECT_CATEGORIES, IMAGES } from "@/data/site";
import { cn } from "@/lib/utils";

export default function Projects() {
    const [filter, setFilter] = useState("film");
    const [active, setActive] = useState(null);

    const filtered = useMemo(
        () => (filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
        [filter]
    );

    const countFor = (id) => (id === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.category === id).length);

    return (
        <>
            <PageHeader
                eyebrow="Projects"
                lines={["Selected", <><em className="font-display-italic text-acc">work</em></>]}
                description="A selection of films and website concepts from the studio. Every film loops continuously and can be opened full screen."
                image={IMAGES.cta}
            />

            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8" data-testid="projects-section">
                {/* Filters */}
                <div className="flex flex-wrap gap-3" data-testid="project-filters">
                    {PROJECT_CATEGORIES.map((c) => {
                        const isActive = filter === c.id;
                        const testid = `project-filter-${c.id === "web" ? "website" : c.id}`;
                        return (
                            <button
                                key={c.id}
                                data-testid={testid}
                                onClick={() => setFilter(c.id)}
                                className={cn(
                                    "relative rounded-full border px-6 py-3 text-[13px] font-medium transition-all duration-300",
                                    isActive
                                        ? "border-acc bg-acc text-base"
                                        : "hairline text-body/75 hover:border-acc/50 hover:text-acc"
                                )}
                            >
                                {c.label}
                                <span className={cn("ml-2 font-mono text-[10px]", isActive ? "text-base/80" : "text-mutd")}>
                                    {String(countFor(c.id)).padStart(2, "0")}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3" data-testid="projects-grid">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((p, i) => (
                            <ProjectCard key={p.id} project={p} index={i} onOpen={setActive} />
                        ))}
                    </AnimatePresence>
                </motion.div>

                <p className="mt-14 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-mutd" data-testid="projects-demo-note">
                    Watch the films or open a website project using its Live Preview link
                </p>
            </section>

            <ProjectLightbox project={active} onClose={() => setActive(null)} />

            <CTASection title="Want your project featured next?" />
        </>
    );
}
