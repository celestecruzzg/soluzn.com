'use client';

import { useState } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import 'swiper/css/effect-fade';

interface Servicios {
    icon: React.ComponentType<{ size?: number }>;
    slide: string;
    img: string;
    title: string;
}

export default function Servicios({ servicios }: { servicios: Servicios[] }) {
    const [indexActivo, setIndexActivo] = useState(0);
    const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

    const buttonCarrusel = (index: number) => `
        p-3 rounded-full border-2 transition-all ease-in-out duration-300 cursor-pointer 
        ${indexActivo === index
            ? 'bg-primary border-primary text-white'
            : 'bg-transparent border-[#AAAAAA] text-[#AAAAAA] hover:text-primary hover:border-primary'}
    `;

    return (
        <section className="relative flex flex-col gap-8 w-full max-w-6xl px-4">
            <div className="flex gap-4 items-center justify-center flex-wrap">
                {servicios.map((servicio, index: number) => (
                    <button
                        key={index}
                        onClick={() => {
                            if (swiperInstance) {
                                swiperInstance.slideToLoop(index);
                            }
                        }}
                        className={buttonCarrusel(index)}
                    >
                        <servicio.icon size={24} />
                    </button>
                ))}
            </div>

            <div className="relative overflow-hidden rounded-xl shadow-lg h-auto">
                <Swiper
                    modules={[Autoplay, EffectFade]}
                    effect="fade"
                    loop={true}
                    autoplay={{
                        delay: 6000,
                        disableOnInteraction: false,
                    }}
                    onSwiper={setSwiperInstance}
                    onSlideChange={(swiper) => setIndexActivo(swiper.realIndex)}
                    className="w-full h-full"
                >
                    {servicios.map((servicio, index) => (
                        <SwiperSlide key={index}>
                            {({ isActive }) => (
                                <div className="relative w-full h-full">
                                    <img
                                        src={servicio.slide}
                                        alt={servicio.title}
                                        className="w-full"
                                    />

                                    {isActive && (
                                        <motion.div
                                            initial={{ opacity: 0, x: -50 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.5, delay: 0.2 }}
                                            className="absolute bottom-10 left-0 flex flex-col gap-2 justify-center bg-white/50 backdrop-blur-[5px] py-4 pl-8 pr-20 rounded-r-xl border border-[#f5f5f5]"
                                        >
                                            <img
                                                src={servicio.img}
                                                alt={servicio.title}
                                                className="w-8 h-8 object-contain"
                                            />
                                            <h3 className="font-bold text-xl lg:text-2xl text-gray-800">
                                                {servicio.title}
                                            </h3>
                                        </motion.div>
                                    )}
                                </div>
                            )}
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
}