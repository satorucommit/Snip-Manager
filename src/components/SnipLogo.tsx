import React from 'react';

interface SnipLogoProps {
    size?: number;
    className?: string;
    animated?: boolean;
}

export const SnipLogo: React.FC<SnipLogoProps> = ({ size = 32, className = '', animated = false }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <defs>
            <linearGradient id="snip-grad-a" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
            <linearGradient id="snip-grad-b" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
        </defs>

        {/* Rounded background tile */}
        <rect width="48" height="48" rx="12" fill="url(#snip-grad-a)" />

        {/* Code brackets < > */}
        <path
            d="M13 24l6-7M13 24l6 7"
            stroke="white"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.9"
        />
        <path
            d="M35 24l-6-7M35 24l-6 7"
            stroke="white"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.9"
        />

        {/* Scissors blades — top blade */}
        <circle cx="24" cy="19" r="2.8" fill="url(#snip-grad-b)" stroke="white" strokeWidth="1.5" />
        {/* Scissors blades — bottom blade */}
        <circle cx="24" cy="29" r="2.8" fill="url(#snip-grad-b)" stroke="white" strokeWidth="1.5" />
        {/* Scissors pivot */}
        <circle cx="24" cy="24" r="1.4" fill="white" opacity="0.95" />
        {/* Scissors handle lines */}
        <line x1="24" y1="21.2" x2="24" y2="22.6" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="24" y1="25.4" x2="24" y2="26.8" stroke="white" strokeWidth="1.5" strokeLinecap="round" />

        {/* Snip cut line (dashed) */}
        <line x1="17" y1="24" x2="20.5" y2="24" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="1.5 2" opacity="0.6" />
        <line x1="27.5" y1="24" x2="31" y2="24" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="1.5 2" opacity="0.6" />

        {animated ? (
            <animateTransform
                attributeName="transform"
                type="rotate"
                from="0 24 24"
                to="360 24 24"
                dur="2s"
                repeatCount="indefinite"
            />
        ) : null}
    </svg>
);

export default SnipLogo;
