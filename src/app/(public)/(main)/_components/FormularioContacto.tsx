'use client';

export default function FormularioContacto() {
    return (
        <form className="flex flex-col gap-4 w-full" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col">
                <input
                    type="text"
                    placeholder="Nombre completo*"
                    className="w-full bg-white text-secondary placeholder:text-secondary/70 placeholder:italic px-6 py-3.5 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-primary border border-gray-100"
                />
            </div>
            <div className="flex flex-col">
                <input
                    type="tel"
                    placeholder="Teléfono*"
                    className="w-full bg-white text-secondary placeholder:text-secondary/70 placeholder:italic px-6 py-3.5 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-primary border border-gray-100"
                />
            </div>
            <div className="flex flex-col">
                <input
                    type="email"
                    placeholder="Correo Electrónico*"
                    className="w-full bg-white text-secondary placeholder:text-secondary/70 placeholder:italic px-6 py-3.5 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-primary border border-gray-100"
                />
            </div>
            <div className="flex flex-col">
                <input
                    type="text"
                    placeholder="Tipo de envío:"
                    className="w-full bg-white text-secondary placeholder:text-secondary/70 placeholder:italic px-6 py-3.5 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-primary border border-gray-100"
                />
            </div>
            <div className="flex flex-col">
                <input
                    type="text"
                    placeholder="Ciudad Destino*"
                    className="w-full bg-white text-secondary placeholder:text-secondary/70 placeholder:italic px-6 py-3.5 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-primary border border-gray-100"
                />
            </div>
            <div className="flex flex-col">
                <input
                    type="text"
                    placeholder="Ciudad Origen*"
                    className="w-full bg-white text-secondary placeholder:text-secondary/70 placeholder:italic px-6 py-3.5 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-primary border border-gray-100"
                />
            </div>
            <div className="flex flex-col">
                <textarea
                    placeholder="Comentarios"
                    rows={4}
                    className="w-full bg-white text-secondary placeholder:text-secondary/70 placeholder:italic px-6 py-4 rounded-3xl shadow-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary border border-gray-100"
                ></textarea>
            </div>
            <div className="mt-2 text-left">
                <button
                    type="submit"
                    className="bg-primary text-white font-bold text-lg py-3 px-12 rounded-full hover:bg-primary/90 transition-colors shadow-md"
                >
                    Cotizar
                </button>
            </div>
        </form>
    );
}
