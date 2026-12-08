// Brand logos of the technologies, drawn as inline SVG (no extra requests).

export const ReactLogo = (props) => (
    <svg viewBox="-11.5 -10.23 23 20.46" {...props}>
        <circle r="2.05" fill="#61DAFB" />
        <g stroke="#61DAFB" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
    </svg>
)

export const NextLogo = (props) => (
    <svg viewBox="0 0 180 180" fill="none" {...props}>
        <mask id="next-logo-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180" style={{ maskType: 'alpha' }}>
            <circle cx="90" cy="90" r="90" fill="black" />
        </mask>
        <g mask="url(#next-logo-mask)">
            <circle cx="90" cy="90" r="87" fill="black" stroke="white" strokeOpacity="0.25" strokeWidth="6" />
            <path d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z" fill="url(#next-logo-g0)" />
            <rect x="115" y="54" width="12" height="72" fill="url(#next-logo-g1)" />
        </g>
        <defs>
            <linearGradient id="next-logo-g0" x1="109" y1="116.5" x2="144.5" y2="160.5" gradientUnits="userSpaceOnUse">
                <stop stopColor="white" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="next-logo-g1" x1="121" y1="54" x2="120.799" y2="106.875" gradientUnits="userSpaceOnUse">
                <stop stopColor="white" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
            </linearGradient>
        </defs>
    </svg>
)

export const TailwindLogo = (props) => (
    <svg viewBox="0 0 24 24" fill="#38BDF8" {...props}>
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
    </svg>
)

export const JavaScriptLogo = (props) => (
    <svg viewBox="0 0 24 24" {...props}>
        <rect width="24" height="24" rx="3" fill="#F7DF1E" />
        <path fill="#000" d="M6.68 19.06l1.84-1.11c.35.63.68 1.16 1.45 1.16.73 0 1.2-.29 1.2-1.4V10.2h2.26v7.54c0 2.29-1.34 3.33-3.3 3.33-1.77 0-2.8-.92-3.32-2.01m7.98-.24l1.84-1.06c.49.79 1.12 1.37 2.24 1.37.94 0 1.54-.47 1.54-1.12 0-.78-.62-1.06-1.66-1.51l-.57-.24c-1.64-.7-2.73-1.58-2.73-3.43 0-1.71 1.3-3.01 3.33-3.01 1.45 0 2.49.5 3.24 1.82l-1.77 1.14c-.39-.7-.81-.97-1.47-.97-.66 0-1.09.42-1.09.97 0 .68.42.96 1.4 1.38l.57.24c1.93.83 3.02 1.67 3.02 3.57 0 2.04-1.6 3.16-3.76 3.16-2.11 0-3.47-1.01-4.13-2.32" />
    </svg>
)

export const HtmlLogo = (props) => (
    <svg viewBox="0 0 24 24" fill="#E34F26" {...props}>
        <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z" />
    </svg>
)

export const CssLogo = (props) => (
    <svg viewBox="0 0 24 24" fill="#1572B6" {...props}>
        <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z" />
    </svg>
)
