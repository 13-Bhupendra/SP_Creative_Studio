import { useEffect, useState } from "react";
import { PageSkeleton } from "@/components/Skeletons";

/* Shows a matched skeleton for a beat on every page mount, then swaps in
   real content — no permanent loading states, no layout jumps. */
export const PageShell = ({ variant = "cards", children }) => {
    const [ready, setReady] = useState(false);
    useEffect(() => {
        const t = setTimeout(() => setReady(true), 650);
        return () => clearTimeout(t);
    }, []);
    if (!ready) return <PageSkeleton variant={variant} />;
    return <>{children}</>;
};
