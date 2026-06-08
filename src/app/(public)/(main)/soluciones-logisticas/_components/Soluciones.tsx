'use client';

import { BookMarked, ClipboardList, Coins, FileText, MessageSquareText, Package, Plane, Ship, TriangleAlert, Truck } from "lucide-react";
import CarruselServicios from "@/components/CarruselServicios";

const servicios = [
    {
        icon: Plane,
        slide: "/img/servicio-avion.webp",
        img: "/icon/avion.webp",
        title: "Transporte Aéreo",
    },
    {
        icon: Ship,
        slide: "/img/servicio-maritimo.webp",
        img: "/icon/barco.webp",
        title: "Transporte Marítimo",
    },
    {
        icon: Truck,
        slide: "/img/servicio-terrestre.webp",
        img: "/icon/camion.webp",
        title: "Transporte Terrestre",
    }
]

export default function Soluciones() {
    return (
        <section className="bg-[#f5f5f5] flex flex-col items-center justify-center gap-8 py-16 relative">
            <h2 className="text-center text-5xl font-bold">
                Soluciones <span className="text-primary">sin límites</span>
            </h2>
            <p className="text-xl">Unimos mercados y transportamos soluciones</p>

            <CarruselServicios servicios={servicios} />
        </section>
    );
}