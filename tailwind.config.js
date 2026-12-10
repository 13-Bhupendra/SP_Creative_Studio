/** @tailwind.config.js — SP Creative Studio design system */
module.exports = {
    // `overline` is a Tailwind utility; without this an app's own eyebrow-label class draws a line above the text.
    blocklist: ["overline"],
    darkMode: ["class", "html.light"],
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
        "./public/index.html"
    ],
    theme: {
        extend: {
            fontFamily: {
                display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
                sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
                mono: ['"JetBrains Mono"', 'monospace'],
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)'
            },
            colors: {
                base: 'rgb(var(--sp-bg) / <alpha-value>)',
                elev: 'rgb(var(--sp-bg2) / <alpha-value>)',
                acc: 'rgb(var(--sp-accent) / <alpha-value>)',
                body: 'rgb(var(--sp-text) / <alpha-value>)',
                mutd: 'rgb(var(--sp-muted) / <alpha-value>)',
                background: 'hsl(var(--background))',
                foreground: 'hsl(var(--foreground))',
                card: {
                    DEFAULT: 'hsl(var(--card))',
                    foreground: 'hsl(var(--card-foreground))'
                },
                popover: {
                    DEFAULT: 'hsl(var(--popover))',
                    foreground: 'hsl(var(--popover-foreground))'
                },
                primary: {
                    DEFAULT: 'hsl(var(--primary))',
                    foreground: 'hsl(var(--primary-foreground))'
                },
                secondary: {
                    DEFAULT: 'hsl(var(--secondary))',
                    foreground: 'hsl(var(--secondary-foreground))'
                },
                muted: {
                    DEFAULT: 'hsl(var(--muted))',
                    foreground: 'hsl(var(--muted-foreground))'
                },
                accent: {
                    DEFAULT: 'hsl(var(--accent))',
                    foreground: 'hsl(var(--accent-foreground))'
                },
                destructive: {
                    DEFAULT: 'hsl(var(--destructive))',
                    foreground: 'hsl(var(--destructive-foreground))'
                },
                border: 'hsl(var(--border))',
                input: 'hsl(var(--input))',
                ring: 'hsl(var(--ring))',
            },
            keyframes: {
                'marquee-x': {
                    from: { transform: 'translateX(0)' },
                    to: { transform: 'translateX(-50%)' }
                },
                shimmer: {
                    from: { transform: 'translateX(-100%)' },
                    to: { transform: 'translateX(100%)' }
                },
                kenburns: {
                    from: { transform: 'scale(1.02)' },
                    to: { transform: 'scale(1.14)' }
                },
                'pulse-ring': {
                    '0%': { transform: 'scale(1)', opacity: '.7' },
                    '100%': { transform: 'scale(1.9)', opacity: '0' }
                },
                float: {
                    '0%,100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' }
                },
                'spin-slow': {
                    from: { transform: 'rotate(0deg)' },
                    to: { transform: 'rotate(360deg)' }
                }
            },
            animation: {
                'marquee': 'marquee-x 46s linear infinite',
                'marquee-fast': 'marquee-x 22s linear infinite',
                'kenburns': 'kenburns 18s ease-in-out infinite alternate',
                'pulse-ring': 'pulse-ring 2.4s cubic-bezier(.4,0,.2,1) infinite',
                'float': 'float 7s ease-in-out infinite',
                'spin-slow': 'spin-slow 14s linear infinite',
            }
        }
    },
    plugins: [require("tailwindcss-animate")],
};
