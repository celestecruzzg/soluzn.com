"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        if (!cursor) return;

        gsap.set(cursor, { xPercent: -50, yPercent: -50 });

        const xTo = gsap.quickTo(cursor, "x", { duration: 0.7, ease: "power3" });
        const yTo = gsap.quickTo(cursor, "y", { duration: 0.7, ease: "power3" });

        // Seteadores para la deformación líquida
        const rotateTo = gsap.quickTo(cursor, "rotate", { duration: 0.7, ease: "power3" });
        const scaleXTo = gsap.quickTo(cursor, "scaleX", { duration: 0.7, ease: "power3" });
        const scaleYTo = gsap.quickTo(cursor, "scaleY", { duration: 0.7, ease: "power3" });

        let mousePos = { x: 0, y: 0 };

        const updateCursor = (e: MouseEvent) => {
            const { clientX, clientY } = e;

            const dx = clientX - mousePos.x;
            const dy = clientY - mousePos.y;
            const velocity = Math.sqrt(dx * dx + dy * dy);

            // Calculamos el ángulo del movimiento para rotar el estiramiento
            const angle = Math.atan2(dy, dx) * (180 / Math.PI);

            // Valores de deformación (ajusta el 0.005 para más o menos "liquidez")
            const stretch = Math.min(velocity * 0.005, 0.8);

            xTo(clientX);
            yTo(clientY);
            rotateTo(angle);
            scaleXTo(1 + stretch);
            scaleYTo(1 - stretch);

            mousePos = { x: clientX, y: clientY };
        };

        window.addEventListener("mousemove", updateCursor);
        return () => window.removeEventListener("mousemove", updateCursor);
    }, []);

    return (
        <div
            ref={cursorRef}
            className="fixed top-0 left-0 w-4 h-4 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference shadow-sm"
            style={{ position: 'fixed', willChange: 'transform' }}
        />
    );
}