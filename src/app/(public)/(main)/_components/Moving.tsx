'use client';
import { motion } from 'framer-motion';

interface Stat {
    icon: string;
    value: string;
    label: string;
}

const stats: Stat[] = [
    {
        icon: "/icon/carretilla.webp",
        value: "$300M",
        label: "En carga transportada",
    },
    {
        icon: "/icon/hotel.webp",
        value: "100+",
        label: "Proyectos hoteleros atendidos",
    },
    {
        icon: "/icon/mano-paquete.webp",
        value: "10K+",
        label: "Envíos gestionados",
    },
    {
        icon: "/icon/caja.webp",
        value: "100M",
        label: "En carga transportada en los últimos 5 años",
    },
    {
        icon: "/icon/barco-frontal.webp",
        value: "2000",
        label: "Por vía marítima en los últimos 5 años",
    },
    {
        icon: "/icon/avion-2.webp",
        value: "1000",
        label: "Por vía aérea en los últimos 5 años",
    },
];

export default function Moving() {
    return (
        <section className="bg-white py-20 px-4 overflow-hidden">
            <div className="max-w-6xl mx-auto">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Moving What Matters
                    </h2>
                    <p className="text-xl text-gray-500 font-medium">
                        Unimos mercados y transportamos soluciones
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-[#F8F8F8] rounded-2xl p-8 flex flex-col items-end justify-between min-h-50 relative shadow-sm hover:shadow-md transition-shadow group"
                        >
                            <div className="absolute top-6 left-6 bg-white rounded-full w-20 h-20 flex items-center justify-center shadow-lg shadow-black/5 group-hover:scale-110 transition-transform duration-300">
                                <img
                                    src={stat.icon}
                                    alt={stat.label}
                                    className="w-12 h-12 object-contain"
                                />
                            </div>

                            <div className="text-right mt-12 w-full">
                                <motion.span
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    transition={{ delay: 0.5 + index * 0.1 }}
                                    className="block text-4xl font-bold text-primary mb-1"
                                >
                                    {stat.value}
                                </motion.span>
                                <p className="text-[15px] font-semibold text-gray-600 leading-tight max-w-50 ml-auto">
                                    {stat.label}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}