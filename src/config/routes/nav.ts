export type AppRouteNode = {
    label: string;
    href?: string;
    children?: AppRouteNode[];
};

export const nav: AppRouteNode[] = [
    { label: "Soluciones logísticas", href: "/soluciones-logisticas" },
    { label: "Conectividad", href: "#" },
    { label: "Experiencia", href: "#" },
    { label: "Contacto", href: "#" },
];