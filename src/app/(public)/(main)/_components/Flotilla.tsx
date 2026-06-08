'use client';

import { useState, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';

import 'swiper/css';
import 'swiper/css/effect-fade';

const flotillas = [
    {
        nombre: 'Tractocamiones',
        img: '/img/tractocamiones.webp'
    },
    {
        nombre: '3.5 tn',
        img: '/img/35tn.webp'
    },
    {
        nombre: '5 tn',
        img: '/img/5tn.webp'
    },
    {
        nombre: 'Automóviles',
        img: '/img/automoviles.webp'
    },
    {
        nombre: 'Camionetas',
        img: '/img/camionetas.webp'
    }
];

export default function Flotilla() {
    const [activeIndex, setActiveIndex] = useState(0);
    const swiperRef = useRef<SwiperType | null>(null);

    return (
        <section className="container py-20 flex flex-col items-center gap-10">
            <h2 className="text-[35px] md:text-[45px] font-bold text-center text-secondary">
                Nuestra Flotilla
            </h2>

            <div className="flex flex-col-reverse lg:flex-row w-full justify-between items-center relative gap-10 lg:gap-0">
                {/* Tabs Container */}
                <div className="flex flex-row lg:flex-col flex-wrap justify-center w-full lg:w-[35%] lg:max-w-[320px] gap-4 lg:gap-6 z-10 lg:-mr-16 xl:-mr-20">
                    {flotillas.map((item, index) => {
                        const isActive = activeIndex === index;
                        return (
                            <button
                                key={index}
                                onClick={() => swiperRef.current?.slideTo(index)}
                                className={`flex items-center justify-between rounded-full transition-all duration-300 py-3 pl-6 pr-2 lg:py-2 lg:pl-8 lg:pr-2 relative backdrop-blur-[10px] bg-white/60 cursor-pointer
                                    ${isActive
                                        ? 'lg:translate-x-12 scale-105 shadow-[10px_5px_20px_rgba(0,0,0,0.12)] z-20'
                                        : 'lg:translate-x-4 hover:lg:translate-x-8 hover:bg-gray-50 shadow-[5px_5px_15px_rgba(0,0,0,0.08)] z-10'
                                    }
                                `}
                            >
                                <span className={`text-lg lg:text-xl font-bold transition-colors ${isActive ? 'text-primary' : 'text-secondary'}`}>
                                    {item.nombre}
                                </span>
                                {isActive && (
                                    <span className="hidden lg:block w-8 h-8 rounded-full bg-primary" />
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Image Container */}
                <div className="w-full lg:w-[75%] h-85 lg:h-120 relative z-0">
                    <Swiper
                        modules={[Autoplay, EffectFade]}
                        effect="fade"
                        autoplay={{ delay: 5000, disableOnInteraction: false }}
                        onSwiper={(swiper) => (swiperRef.current = swiper)}
                        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
                        className="w-full h-full rounded-4xl lg:rounded-[3rem] shadow-xl"
                    >
                        {flotillas.map((item, index) => (
                            <SwiperSlide key={index}>
                                <img
                                    src={item.img}
                                    alt={item.nombre}
                                    className="w-full h-full object-cover"
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
}