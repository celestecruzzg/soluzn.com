import Hero from "./_components/Hero";
import Transportes from "./_components/Transportes";
import Servicios from "./_components/Servicios";
import Moving from "./_components/Moving";
import Logistica from "./_components/Logistica";
import Flotilla from "./_components/Flotilla";
import Contacto from "./_components/Contacto";

export default function Home() {
  return (
    <main>
      <Hero />
      <Transportes />
      <Servicios />
      <Moving />
      <Logistica />
      <Flotilla />
      <Contacto />
    </main>
  );
}
