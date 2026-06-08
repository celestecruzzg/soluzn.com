'use client';

import Button from "@/components/ui/Button";
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="flex flex-col items-center">
            <section className="bg-[url('/img/bg-hero-main.webp')] bg-cover bg-center pt-30 pb-40 relative w-full">
                <div className="absolute inset-0 bg-black/30"></div>
                <div className="container flex flex-col gap-4 items-center justify-center text-white text-center relative z-10">
                    <h1 className="font-bold text-primary xl:text-6xl">
                        Soluciones Logísticas <br className="hidden xl:block" />
                        <span className="text-white">para Hotelería</span>
                    </h1>
                    <p className="font-medium xl:text-xl mt-5">
                        En México, Centroamérica y el Caribe
                    </p>
                    <div className="flex gap-4 mt-5">
                        <Button title="Cotizar proyecto" className="bg-secondary" />
                        <Button title="Nuestras soluciones" className="bg-primary" />
                    </div>
                </div>
            </section>
            <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="container text-center p-20 rounded-4xl backdrop-blur-[10px] bg-white/20 border border-white -mt-18 shadow-lg">
                <h2 className="font-bold text-5xl text-primary">
                    All-in-One Hospitality Solution
                </h2>
                <p className="xl:text-xl mt-5 max-w-3xl mx-auto">
                    Hacemos que la logística de tu hotel fluya con absoluta precisión. De la planificación a la entrega, conectamos tu operación con el mundo. Te ofrecemos soluciones personalizadas, eficientes y fiables
                </p>
            </motion.section>
        </section>
    );
}