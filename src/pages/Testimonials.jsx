import { PageHeader } from "@/components/PageHeader";
import { TestimonialCard } from "@/components/TestimonialCard";
import { CTASection } from "@/components/CTASection";
import { TESTIMONIALS, IMAGES } from "@/data/site";

export default function Testimonials() {
    return (
        <>
            <PageHeader
                eyebrow="Testimonials"
                lines={["Kind words from", <>the <em className="font-display-italic text-acc">studio</em></>]}
                description="A few sample reviews showing the kind of experience SP Creative Studio aims to deliver."
                image={IMAGES.about}
            />

            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8" data-testid="testimonials-grid">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {TESTIMONIALS.map((t, i) => (
                        <TestimonialCard key={t.id} t={t} index={i} />
                    ))}
                </div>
                <p className="mt-10 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-mutd" data-testid="testimonials-sample-note">
                    Sample reviews for preview only
                </p>
            </section>

            <CTASection title="Ready to be our next happy client?" />
        </>
    );
}
