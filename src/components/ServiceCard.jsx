import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { FadeImage } from "@/components/FadeImage";
import { cn } from "@/lib/utils";

export const ServiceCard = ({ service, index = 0 }) => {
    const Icon = service.icon;
    const variants = ["up", "left", "right"];
    return (
        <Reveal variant={variants[index % 3]} delay={(index % 3) * 0.08} className="h-full" data-testid={`service-card-${service.id}`}>
            <article className="group flex h-full flex-col overflow-hidden rounded-3xl border hairline bg-elev/50 transition-all duration-500 hover:-translate-y-1.5 hover:border-acc/45 hover:shadow-[0_24px_60px_-24px_rgb(var(--accent)/0.35)]">
                <div className="relative h-48 overflow-hidden sm:h-52">
                    <FadeImage
                        src={service.image}
                        alt={service.title}
                        className="h-full w-full object-cover transition-all duration-[time:1.2s] ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-elev via-elev/20 to-transparent" aria-hidden="true" />
                    <div
                        className="absolute inset-0 bg-acc/20 opacity-0 mix-blend-overlay transition-opacity duration-700 group-hover:opacity-100"
                        aria-hidden="true"
                    />
                    <span className="absolute left-5 top-5 font-mono text-[10px] tracking-[0.3em] text-body/90">
                        0{index + 1}
                    </span>
                </div>

                <div className="flex flex-1 flex-col p-7 sm:p-8">
                    <div className="flex items-center gap-4">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border hairline bg-base/60 text-acc transition-all duration-500 group-hover:border-acc/50 group-hover:shadow-[0_0_18px_rgb(var(--accent)/0.35)]">
                            <Icon size={19} />
                        </span>
                        <div>
                            <h3 className="font-display text-2xl font-light leading-tight">{service.title}</h3>
                            <p className="mt-0.5 text-xs text-mutd">{service.tagline}</p>
                        </div>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-mutd">{service.description}</p>

                    <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {service.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2 text-[13px] text-body/80">
                                <Check size={14} className="mt-0.5 shrink-0 text-acc" /> {b}
                            </li>
                        ))}
                    </ul>

                    <Link
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                        data-testid={`service-enquiry-${service.id}`}
                        className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-acc transition-colors duration-300 hover:text-body"
                    >
                        Enquire Now
                        <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                </div>
            </article>
        </Reveal>
    );
};
