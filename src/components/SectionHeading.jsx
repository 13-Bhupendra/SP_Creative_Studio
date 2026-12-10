import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

export const SectionHeading = ({ eyebrow, title, description, align = "left", className }) => (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
        <Reveal variant="fade">
            <p className={cn("flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.35em] text-acc", align === "center" && "justify-center")}>
                {align !== "center" && <span className="h-px w-10 bg-acc" />} {eyebrow}
                {align === "center" && <span className="h-px w-10 bg-acc" />}
            </p>
        </Reveal>
        <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-4xl font-light leading-[1.08] sm:text-5xl">{title}</h2>
        </Reveal>
        {description && (
            <Reveal delay={0.16}>
                <p className="mt-5 text-base leading-relaxed text-mutd">{description}</p>
            </Reveal>
        )}
    </div>
);
