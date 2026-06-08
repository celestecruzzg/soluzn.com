'use client';

import { useState } from "react";
import { motion } from "framer-motion";

const transportesItems = [
    { label: <>Envíos <br className="hidden xl:block" /> marítimos</>, className: "top-1/2 left-24" },
    { label: <>Envíos <br className="hidden xl:block" /> aéreos</>, className: "top-80 left-64" },
    { label: "Depot", className: "top-90 left-96" },
    { label: <>Transporte <br className="hidden xl:block" /> Terrestre</>, className: "top-100 left-152" },
    { label: "Entrega", className: "top-115 left-205" },
];

export default function Transportes() {
    const [activeIndex, setActiveIndex] = useState<number | null>(0);

    return (
        <section className="flex flex-col container items-center relative mt-10 pb-10">
            <img src="/img/transportes.webp" alt="Transportes" />
            <div className="">
                {transportesItems.map((item, index) => {
                    const isActive = activeIndex === index;
                    return (
                        <motion.span
                            key={index}
                            initial={{ opacity: 0, y: -20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`absolute font-medium cursor-pointer transition-all ease-in-out duration-300 ${item.className} ${isActive ? "text-primary" : "text-black"}`}
                            onMouseEnter={() => setActiveIndex(index)}
                            onMouseLeave={() => setActiveIndex(0)}
                        >
                            <img
                                src={isActive ? "/icon/point-orange.svg" : "/icon/point-black.svg"}
                                alt="Icono Transportes"
                                className="mb-2"
                            />
                            {item.label}
                        </motion.span>
                    );
                })}
            </div>
        </section>
    );
}
