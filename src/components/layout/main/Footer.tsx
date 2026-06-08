'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail, ChevronsRight, Linkedin, Facebook, Instagram, MessageCircle } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="w-full font-montserrat">
            {/* Main Dark Footer */}
            <div className="bg-secondary text-white pt-16 pb-6 px-4 md:px-8">
                <div className="container max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
                        {/* Logo Column */}
                        <div className="flex flex-col items-start pt-1">
                            <img src="/svg/logotipo-soluzn.svg" alt="Soluzn Logistics" className="w-[85%] max-w-55" />
                        </div>

                        {/* Contact Column */}
                        <div className="flex flex-col gap-6">
                            <h3 className="text-[1.10rem] font-bold mb-1">Contáctanos</h3>
                            <div className="flex items-start gap-3">
                                <MapPin className="text-primary w-5 h-5 shrink-0 mt-0.5" strokeWidth={2.5} />
                                <p className="text-gray-100 leading-relaxed text-[0.95rem]">
                                    Calle Monte Líbano Supermanzana<br />
                                    301 Manzana 54 Lote 54 Bodega 14,<br />
                                    77560 Cancún, Q.R.
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="text-primary w-5 h-5 shrink-0" strokeWidth={2.5} />
                                <a href="tel:+529988480219" className="text-gray-100 hover:text-primary transition-colors text-[0.95rem]">
                                    +52 (998) 848 0219
                                </a>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="text-primary w-5 h-5 shrink-0" strokeWidth={2.5} />
                                <a href="mailto:customers@soluzn.com" className="text-gray-100 hover:text-primary transition-colors text-[0.95rem]">
                                    customers@soluzn.com
                                </a>
                            </div>
                        </div>

                        {/* Pages Column */}
                        <div className="flex flex-col gap-4 lg:pl-10">
                            <h3 className="text-[1.10rem] font-bold mb-2">Páginas</h3>
                            <ul className="flex flex-col gap-4">
                                {[
                                    { label: 'Inicio', href: '/' },
                                    { label: 'Soluciones Logísticas', href: '/#soluciones' },
                                    { label: 'Conectividad', href: '/#conectividad' },
                                    { label: 'Experiencia', href: '/#experiencia' },
                                    { label: 'Contacto', href: '/contacto' },
                                ].map((item, index) => (
                                    <li key={index}>
                                        <Link href={item.href} className="group flex items-center gap-2 text-white hover:text-primary transition-colors">
                                            <ChevronsRight className="text-primary group-hover:translate-x-1 transition-all" strokeWidth={3} />
                                            <span className="underline underline-offset-[5px] decoration-white/70 group-hover:decoration-primary transition-all text-[0.95rem]">{item.label}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Social Links Column */}
                        <div className="flex flex-col gap-6 lg:pl-8">
                            <h3 className="text-[1.10rem] font-bold mb-1">Síguenos</h3>
                            <div className="flex items-center gap-4">
                                <a href="#" target="_blank" rel="noopener noreferrer" className="bg-primary p-2 rounded-full text-secondary hover:bg-white hover:text-primary transition-colors flex items-center justify-center">
                                    <Linkedin className="w-5 h-5 fill-current stroke-none" />
                                </a>
                                <a href="#" target="_blank" rel="noopener noreferrer" className="bg-primary p-2 rounded-full text-secondary hover:bg-white hover:text-primary transition-colors flex items-center justify-center">
                                    <Facebook className="w-5 h-5 fill-current stroke-none" />
                                </a>
                                <a href="#" target="_blank" rel="noopener noreferrer" className="bg-primary p-2 rounded-full text-secondary hover:bg-white hover:text-primary transition-colors flex items-center justify-center">
                                    <MessageCircle className="w-5 h-5 shrink-0" strokeWidth={2} />
                                </a>
                                <a href="#" target="_blank" rel="noopener noreferrer" className="bg-primary p-2 rounded-full text-secondary hover:bg-white hover:text-primary transition-colors flex items-center justify-center">
                                    <Instagram className="w-5 h-5 shrink-0" strokeWidth={2} />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Divider and Copyright */}
                    <div className="border-t border-primary/50 pt-8 pb-4 text-center text-sm text-gray-200">
                        <p>© 2025 SOLUZN. Todos los derechos reservados.</p>
                    </div>
                </div>
            </div>

            {/* Bottom White Bar */}
            <div className="bg-white py-4 text-center text-[0.95rem] text-secondary font-bold">
                <p>
                    Diseño y desarrollo web realizado por <a href="https://efectodigital.agency" target="_blank" rel="noopener noreferrer" className="underline underline-offset-[5px] decoration-secondary/80 hover:text-primary hover:decoration-primary transition-colors">Agencia Efecto Digital</a>
                </p>
            </div>
        </footer>
    );
}