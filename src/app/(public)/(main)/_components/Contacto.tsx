'use client';

import FormularioContacto from './FormularioContacto';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contacto() {
    return (
        <section className="relative w-full py-20 bg-[#F8F9FA] overflow-hidden">
            {/* Background Pattern - Light dots */}
            <div
                className="absolute inset-0 pointer-events-none opacity-40 mix-blend-multiply"
                style={{
                    backgroundImage: 'radial-gradient(#d1d5db 2px, transparent 2px)',
                    backgroundSize: '24px 24px',
                }}
            />

            {/* Background decorative house lines */}
            <div className="absolute right-0 top-0 bottom-0 w-[50%] pointer-events-none hidden lg:block opacity-60">
                <img src="/svg/lineas-flecha.svg" alt="Lineas" className='absolute right-0'/>
            </div>

            <div className="container relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4 tracking-tight">Mueve tu proyecto</h2>
                    <p className="text-gray-700 text-lg md:text-xl font-medium">Soluciones logísticas personalizadas para ti</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 w-full">
                    {/* Left Column - Form */}
                    <div className="w-full lg:w-3/5">
                        <FormularioContacto />
                    </div>

                    {/* Right Column - Contact Info */}
                    <div className="w-full lg:w-2/5 flex flex-col gap-10 pt-2 lg:pt-4">
                        <div className="flex flex-col gap-1 items-start">
                            <Mail className="text-primary w-6 h-6 mb-1" strokeWidth={2.5} />
                            <h3 className="font-bold text-xl text-secondary">Correo</h3>
                            <a href="mailto:customers@soluzn.com" className="text-secondary/80 text-lg hover:text-primary transition-colors">
                                customers@soluzn.com
                            </a>
                        </div>

                        <div className="flex flex-col gap-1 items-start">
                            <Phone className="text-primary w-6 h-6 mb-1" strokeWidth={2.5} />
                            <h3 className="font-bold text-xl text-secondary">Teléfono y WhatsApp</h3>
                            <a href="tel:+529988480219" className="text-secondary/80 text-lg hover:text-primary transition-colors">
                                +52 (998) 848 0219
                            </a>
                        </div>

                        <div className="flex flex-col gap-1 items-start">
                            <MapPin className="text-primary w-6 h-6 mb-1" strokeWidth={2.5} />
                            <h3 className="font-bold text-xl text-secondary">Oficina Cancún</h3>
                            <p className="text-secondary/80 text-lg leading-relaxed">
                                Calle Monte Líbano Supermanzana 301<br />
                                Manzana 54 Lote 54 Bodega 14, 77560<br />
                                Cancún, Q.R.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}