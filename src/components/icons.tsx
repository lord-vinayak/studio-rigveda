import type { SVGProps } from "react";

export const MandalaIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="1.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        {...props}
    >
        <path d="M12 2a10 10 0 1 0 10 10" />
        <path d="M12 12a5 5 0 1 0 5-5" />
        <path d="M2 12h5" />
        <path d="M17 12h5" />
        <path d="M12 2v5" />
        <path d="M12 17v5" />
        <path d="M4.93 4.93l3.53 3.53" />
        <path d="M15.54 15.54l3.53 3.53" />
        <path d="M4.93 19.07l3.53-3.53" />
        <path d="M15.54 8.46l3.53-3.53" />
    </svg>
);
