import { Star, Quote } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

export const TestimonialCard = ({ t, index = 0 }) => (
    <Reveal variant="up" delay={(index % 3) * 0.08} className="h-full min-w-0" data-testid={`testimonial-card-${t.id}`}>
        <figure className="flex h-full flex-col rounded-3xl border hairline bg-elev/50 p-8 transition-all duration-500 hover:-translate-y-1 hover:border-acc/40">
            <div className="flex items-center justify-between">
                <div className="flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                            key={i}
                            size={15}
                            className={cn(i < t.rating ? "fill-acc text-acc" : "text-mutd/40")}
                        />
                    ))}
                </div>
                <Quote size={22} className="text-acc/30" />
            </div>
            <blockquote className="mt-6 flex-1 font-display text-lg font-light italic leading-relaxed text-body/90 sm:text-xl">
                “{t.text}”
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4 border-t hairline pt-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border hairline bg-acc/15 font-display text-lg text-acc">
                    {t.name?.[0] || "S"}
                </span>
                <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{t.name}</p>
                    <p className="truncate text-xs text-mutd">
                        {t.location ? `${t.location} · ` : ""}{t.service}
                    </p>
                </div>
                {t.sample && (
                    <span className="ml-auto rounded-full border hairline px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-mutd">
                        Sample
                    </span>
                )}
            </figcaption>
        </figure>
    </Reveal>
);
