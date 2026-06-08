'use client';
import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const swiperModules = [Navigation, Pagination, Autoplay];

interface SlideData {
    id: number;
    content: React.ReactNode;
}

interface CarruselProps {
    slides: SlideData[];
    cantidadSlides: number;
    className?: string;
    classNameButtons?: string;
    prevButton?: React.ReactNode;
    nextButton?: React.ReactNode;
    nav?: boolean;
    pagination?: boolean;
    gap?: number;
}

const Carrusel: React.FC<CarruselProps> = ({
    gap = 35,
    slides,
    cantidadSlides,
    className,
    classNameButtons,
    prevButton,
    nextButton,
    nav = true,
    pagination = true
}) => {
    const [prevEl, setPrevEl] = useState<HTMLButtonElement | null>(null);
    const [nextEl, setNextEl] = useState<HTMLButtonElement | null>(null);

    return (
        <div className="w-full mx-auto relative px-2 xl:px-0">
            <Swiper
                modules={swiperModules}
                spaceBetween={gap}

                slidesPerView={1}
                breakpoints={{
                    640: {
                        slidesPerView: 2,
                    },
                    1024: {
                        slidesPerView: cantidadSlides,
                    },
                }}

                className={className}

                navigation={nav ? {
                    prevEl: prevEl,
                    nextEl: nextEl,
                    disabledClass: 'opacity-30',
                } : false}

                pagination={pagination ? { clickable: true } : false}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                loop={true}
            >
                {slides.map((slide) => (
                    <SwiperSlide key={slide.id} className="h-auto! flex">
                        <div className="w-full h-full flex items-stretch">
                            {slide.content}
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {nav && (
                <>
                    <button
                        ref={(node) => setPrevEl(node)}
                        className={`${classNameButtons} absolute z-1 top-[40%] -left-6 xl:-left-8 transform -translate-y-1/2 cursor-pointer transition-colors` || " bg-secondary/60 text-white p-2 rounded-full shadow-md hover:bg-secondary"}
                        aria-label="Previous slide"
                    >
                        {prevButton || <ChevronLeft />}
                    </button>

                    <button
                        ref={(node) => setNextEl(node)}
                        className={`${classNameButtons} absolute z-10 top-[40%] -right-6 xl:-right-8 transform -translate-y-1/2 cursor-pointer transition-colors` || " bg-secondary/60 text-white p-2 rounded-full shadow-md hover:bg-secondary/80"}
                        aria-label="Next slide"
                    >
                        {nextButton || <ChevronRight />}
                    </button>
                </>
            )}
        </div>
    );
};

export default Carrusel;