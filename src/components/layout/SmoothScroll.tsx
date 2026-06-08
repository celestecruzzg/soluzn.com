"use client";

import { ReactLenis } from "lenis/react";
import { ReactNode } from "react";

export default function SmoothScroll({ children }: { children: ReactNode }) {
    // Opcional: Si necesitas el hook useLenis, úsalo aquí dentro.
    // const lenis = useLenis((lenis) => {
    //   console.log(lenis);
    // });

    return (
        <ReactLenis root options={{ lerp: 0.1, duration: 1, smoothWheel: true }}>
            {children}
        </ReactLenis>
    );
}