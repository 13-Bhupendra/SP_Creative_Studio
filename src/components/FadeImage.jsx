import { useState } from "react";

export const FadeImage = ({ src, alt = "", className = "", eager = false, showLoader = false, visible = true, ...rest }) => {
    const [loadedSrc, setLoadedSrc] = useState(null);
    const loaded = loadedSrc === src;
    return (
        <>
            {showLoader && visible && (
                <span
                    className={`pointer-events-none absolute inset-0 bg-base transition-opacity duration-500 ${loaded ? "opacity-0" : "opacity-100"}`}
                    aria-hidden="true"
                >
                    <span className="absolute inset-0 animate-pulse bg-gradient-to-r from-white/[0.02] via-white/[0.08] to-white/[0.02]" />
                </span>
            )}
            <img
                src={src}
                alt={alt}
                loading={eager ? "eager" : "lazy"}
                onLoad={() => setLoadedSrc(src)}
                className={`${className} transition-opacity duration-700 ${loaded && visible ? "opacity-100" : "opacity-0"}`}
                {...rest}
            />
        </>
    );
};
