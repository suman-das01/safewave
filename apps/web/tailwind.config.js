var config = {
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    theme: {
        extend: {
            colors: {
                bg: 'hsl(var(--color-bg) / <alpha-value>)',
                surface: 'hsl(var(--color-surface) / <alpha-value>)',
                surfaceMuted: 'hsl(var(--color-surface-muted) / <alpha-value>)',
                surfaceStrong: 'hsl(var(--color-surface-strong) / <alpha-value>)',
                elevated: 'hsl(var(--color-elevated) / <alpha-value>)',
                border: 'hsl(var(--color-border) / <alpha-value>)',
                text: 'hsl(var(--color-text) / <alpha-value>)',
                muted: 'hsl(var(--color-muted) / <alpha-value>)',
                primary: 'hsl(var(--color-primary) / <alpha-value>)',
                primaryForeground: 'hsl(var(--color-primary-foreground) / <alpha-value>)',
                accent: 'hsl(var(--color-accent) / <alpha-value>)',
                info: 'hsl(var(--color-info) / <alpha-value>)',
                success: 'hsl(var(--color-success) / <alpha-value>)',
                warning: 'hsl(var(--color-warning) / <alpha-value>)',
                danger: 'hsl(var(--color-danger) / <alpha-value>)',
                calm: 'hsl(var(--color-calm) / <alpha-value>)',
            },
            spacing: {
                18: '4.5rem',
                22: '5.5rem',
            },
            borderRadius: {
                xl: '1rem',
                '2xl': '1.5rem',
                '3xl': '2rem',
            },
            boxShadow: {
                calm: '0 18px 60px rgba(15, 23, 42, 0.08)',
                float: '0 24px 80px rgba(15, 23, 42, 0.12)',
            },
            screens: {
                xs: '390px',
            },
            fontFamily: {
                sans: ['var(--font-sans)'],
                display: ['var(--font-display)'],
            },
            keyframes: {
                'fade-in': {
                    from: { opacity: '0' },
                    to: { opacity: '1' },
                },
                'slide-up': {
                    from: { opacity: '0', transform: 'translateY(12px)' },
                    to: { opacity: '1', transform: 'translateY(0)' },
                },
                'fade-scale-in': {
                    from: { opacity: '0', transform: 'scale(0.98) translateY(8px)' },
                    to: { opacity: '1', transform: 'scale(1) translateY(0)' },
                },
                'pulse-soft': {
                    '0%, 100%': { opacity: '0.82' },
                    '50%': { opacity: '1' },
                },
            },
            animation: {
                'fade-in': 'fade-in 220ms ease-out',
                'slide-up': 'slide-up 280ms ease-out',
                'fade-scale-in': 'fade-scale-in 240ms ease-out',
                'pulse-soft': 'pulse-soft 2.8s ease-in-out infinite',
            },
        },
    },
    plugins: [],
};
export default config;
