'use client';

import Button from "@/components/ui/Button";

export default function HeroSolucionesLogisticas() {
    return (
        <section className="flex flex-col items-center">
            <section className="bg-[url('/img/hero-soluciones-logisticas.webp')] bg-cover bg-center py-30 relative w-full">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="container flex flex-col gap-4 justify-center text-white relative z-10">
                    <h1 className="font-bold text-primary xl:text-6xl">
                        Donde la logística <br className="hidden xl:block" />
                        hotelera <span className="text-white">cobra vida</span>
                    </h1>
                    <p className="xl:text-xl mt-5">
                        Movemos más que carga, transportamos la tranquilidad de tu operación. <br className="hidden xl:block" />
                        Con alcance en México, Centroamérica y el Caribe, somos el socio que <br className="hidden xl:block" />
                        entiende cada detalle de tu proyecto.
                    </p>
                    <div className="flex gap-4 mt-5">
                        <Button title="Cotizar proyecto" className="bg-secondary" />
                    </div>
                </div>
            </section>
        </section>
    );
}