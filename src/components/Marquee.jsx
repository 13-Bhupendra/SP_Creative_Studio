import { MARQUEE_ITEMS } from "@/data/site";

export const Marquee = ({ items = MARQUEE_ITEMS, className = "" }) => (
    <div className={`relative overflow-hidden marquee-mask ${className}`} data-testid="marquee">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
            {[0, 1].map((copy) => (
                <div key={copy} aria-hidden={copy === 1} className="flex items-center">
                    {items.map((item, i) => (
                        <span key={i} className="flex items-center">
                            <span className="whitespace-nowrap px-8 font-display text-2xl font-light text-body/70 sm:text-4xl">
                                {item}
                            </span>
                            <span className="h-1.5 w-1.5 rounded-full bg-acc" />
                        </span>
                    ))}
                </div>
            ))}
        </div>
    </div>
);
