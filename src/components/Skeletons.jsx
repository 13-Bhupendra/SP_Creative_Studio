import { cn } from "@/lib/utils";

export const Skeleton = ({ className }) => <div className={cn("skel", className)} />;

const HeaderLines = () => (
    <div className="mx-auto max-w-7xl px-5 pt-40 sm:px-8">
        <Skeleton className="h-3 w-28" />
        <Skeleton className="mt-6 h-14 w-3/4 max-w-xl" />
        <Skeleton className="mt-3 h-14 w-2/3 max-w-md" />
        <Skeleton className="mt-6 h-4 w-2/3 max-w-lg" />
    </div>
);

const CardGrid = ({ cols = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3", count = 6, aspect = "h-64" }) => (
    <div className="mx-auto mt-14 grid max-w-7xl gap-6 px-5 sm:px-8">
        <div className={cn("grid gap-6", cols)}>
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="overflow-hidden rounded-2xl border hairline bg-elev/40">
                    <Skeleton className={cn("w-full rounded-none", aspect)} />
                    <div className="space-y-3 p-6">
                        <Skeleton className="h-5 w-2/3" />
                        <Skeleton className="h-3 w-full" />
                        <Skeleton className="h-3 w-4/5" />
                    </div>
                </div>
            ))}
        </div>
    </div>
);

export const PageSkeleton = ({ variant = "cards" }) => {
    if (variant === "home") {
        return (
            <div data-testid="skeleton-home" className="min-h-screen">
                <div className="skel h-[100svh] w-full rounded-none" />
                <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
                    <Skeleton className="h-4 w-40" />
                    <Skeleton className="mt-6 h-12 w-2/3 max-w-2xl" />
                    <div className="mt-14 grid gap-6 md:grid-cols-3">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <Skeleton key={i} className="h-72" />
                        ))}
                    </div>
                </div>
            </div>
        );
    }
    if (variant === "grid") {
        return (
            <div data-testid="skeleton-grid" className="min-h-screen">
                <HeaderLines />
                <div className="mx-auto mt-10 flex max-w-7xl gap-3 px-5 sm:px-8">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <Skeleton key={i} className="h-10 w-32 rounded-full" />
                    ))}
                </div>
                <CardGrid count={6} aspect="aspect-[4/3] h-auto" />
            </div>
        );
    }
    if (variant === "list") {
        return (
            <div data-testid="skeleton-list" className="min-h-screen">
                <HeaderLines />
                <div className="mx-auto mt-14 max-w-3xl space-y-4 px-5 sm:px-8">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <Skeleton key={i} className="h-20 w-full" />
                    ))}
                </div>
            </div>
        );
    }
    if (variant === "form") {
        return (
            <div data-testid="skeleton-form" className="min-h-screen">
                <HeaderLines />
                <div className="mx-auto mt-14 grid max-w-7xl gap-10 px-5 pb-24 sm:px-8 lg:grid-cols-5">
                    <div className="space-y-4 lg:col-span-2">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <Skeleton key={i} className="h-20 w-full" />
                        ))}
                    </div>
                    <Skeleton className="h-[560px] lg:col-span-3" />
                </div>
            </div>
        );
    }
    return (
        <div data-testid="skeleton-cards" className="min-h-screen">
            <HeaderLines />
            <CardGrid count={6} />
        </div>
    );
};
