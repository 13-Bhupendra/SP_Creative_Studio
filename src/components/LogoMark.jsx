import logoWhite from "@/assets/sp-logo-white.png";

export const LogoMark = ({ className = "h-9 w-auto", alt = "SP Creative Studio" }) => {
    return (
        <img
            src={logoWhite}
            alt={alt}
            className={className}
            draggable={false}
            data-testid="sp-logo"
        />
    );
};
