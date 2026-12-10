import { useState } from "react";

export const FadeImage = ({ src, alt = "", className = "", eager = false, ...rest }) => {
    const [loaded, setLoaded] = useState(false);
    return (
        <img
            src={src}
            alt={alt}
            loading={eager ? "eager" : "lazy"}
            onLoad={() => setLoaded(true)}
            className={`${className} transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
            {...rest}
        />
    );
};
