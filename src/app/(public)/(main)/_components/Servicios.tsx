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
    },
    {
        icon: FileText,
        slide: "/img/servicio-aduanal.webp",
        img: "/icon/doc.webp",
        title: "Trámites aduanales",
    },
    {
        icon: Coins,
        slide: "/img/servicio-comercial.webp",
        img: "/icon/monedas.webp",
        title: "Comercializadora",
    },
    {
        icon: BookMarked,
        slide: "/img/servicio-noms.webp",
        img: "/icon/libro.webp",
        title: "NOM's",
    },
    {
        icon: ClipboardList,
        slide: "/img/servicio-logistica.webp",
        img: "/icon/check-list.webp",
        title: "Logística y Distribución",
    },
    {
        icon: TriangleAlert,
        slide: "/img/servicio-carga-peligrosa.webp",
        img: "/icon/aviso.webp",
        title: "Carga peligrosa",
    },
    {
        icon: Package,
        slide: "/img/servicio-paqueteria.webp",
        img: "/icon/paquete.webp",
        title: "Servicio de paquetería",
    },
    {
        icon: MessageSquareText,
        slide: "/img/servicio-consultoria.webp",
        img: "/icon/dialogo.webp",
        title: "Consultoría",
    }
]

export default function Servicios() {
    return (
        <section className="bg-[#f5f5f5] flex flex-col items-center justify-center gap-8 py-16 relative">
            <h2 className="text-center text-5xl font-bold">
                Servicios Globales. <br />
                <span className="text-primary">Logística sin Límites.</span>
            </h2>

            <CarruselServicios servicios={servicios} />
        </section>
    );
}