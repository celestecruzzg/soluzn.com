'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';
import { MapPin } from 'lucide-react';

const geoUrl = "https://raw.githubusercontent.com/lotusms/world-map-data/main/world.json";

interface Location {
  name: string;
  coordinates: [number, number];
  type: 'oficina' | 'proyecto' | 'proveeduria';
}

const locations: Location[] = [
  { name: "México", coordinates: [-100.5528, 20.6345], type: 'oficina' },
  { name: "Boston", coordinates: [-71.0589, 42.3601], type: 'oficina' },
  { name: "Miami", coordinates: [-80.1918, 25.7617], type: 'oficina' },
  { name: "Miami", coordinates: [-80.1918, 25.7617], type: 'proveeduria' },
  { name: "Los Cabos", coordinates: [-109.912, 22.8905], type: 'oficina' },
  { name: "Cancún", coordinates: [-86.842, 21.1619], type: 'oficina' },
  { name: "China", coordinates: [104.1954, 35.8617], type: 'proveeduria' },
  { name: "Alemania", coordinates: [10.4515, 51.1657], type: 'proveeduria' },
  { name: "Brasil", coordinates: [-51.9253, -14.235], type: 'proveeduria' },
  { name: "España", coordinates: [-3.7492, 40.4637], type: 'proveeduria' },
  { name: "Colombia", coordinates: [-74.0721, 4.711], type: 'proveeduria' },
  { name: "Canadá", coordinates: [-106.3468, 56.1304], type: 'proveeduria' },
  { name: "Estados Unidos", coordinates: [-95.7129, 37.0902], type: 'proveeduria' },
  { name: "Los Angeles", coordinates: [-118.2437, 34.0522], type: 'proveeduria' },
  { name: "Houston", coordinates: [-95.3698, 29.7604], type: 'proveeduria' },
  { name: "Inglaterra", coordinates: [-0.1278, 53.7558], type: 'proveeduria' },
  { name: "Francia", coordinates: [2.2137, 48.8566], type: 'proveeduria' },
  { name: "Marruecos", coordinates: [-7.5898, 33.5731], type: 'proveeduria' },
  { name: "Italia", coordinates: [12.4964, 41.8902], type: 'proveeduria' },
  { name: "Turquía", coordinates: [35.2433, 38.9637], type: 'proveeduria' },
  { name: "Dubai", coordinates: [55.2708, 25.2048], type: 'proveeduria' },
  { name: "India", coordinates: [78.9629, 20.5937], type: 'proveeduria' },
  { name: "Malasia", coordinates: [101.9758, 4.2105], type: 'proveeduria' },
  { name: "Qingdao", coordinates: [120.397, 36.0673], type: 'proveeduria' },
  { name: "Shangai", coordinates: [121.4737, 31.2304], type: 'proveeduria' },
  { name: "Ningbo", coordinates: [121.5651, 29.8683], type: 'proveeduria' },
  { name: "Shenzhen", coordinates: [114.0579, 22.5431], type: 'proveeduria' },
  { name: "Foshan", coordinates: [113.2644, 23.0258], type: 'proveeduria' },
  { name: "Indonesia", coordinates: [113.9213, -0.7893], type: 'proveeduria' },
  { name: "Belice", coordinates: [-88.4977, 17.1899], type: 'proyecto' },
  { name: "Costa Rica", coordinates: [-84.0907, 9.9281], type: 'proyecto' },
  { name: "Panamá", coordinates: [-79.5196, 8.9824], type: 'proyecto' },
  { name: "Jamaica", coordinates: [-76.7936, 18.0034], type: 'proyecto' },
  { name: "Nassau", coordinates: [-77.3554, 25.0343], type: 'proyecto' },
  { name: "República Dominicana", coordinates: [-70.1627, 18.4833], type: 'proyecto' },
  { name: "Aruba", coordinates: [-69.9683, 12.5211], type: 'proyecto' },
];

const countryColorMap: Record<string, string> = {
  Mexico: "#F36F21",
  "United States of America": "#F36F21",
  Belize: "#9ca3af",
  "Costa Rica": "#9ca3af",
  Panama: "#9ca3af",
  Jamaica: "#9ca3af",
  Bahamas: "#9ca3af",
  "Dominican Republic": "#9ca3af",
  China: "#1f2937",
  Germany: "#1f2937",
  Brazil: "#1f2937",
  Spain: "#1f2937",
  Colombia: "#1f2937",
  Canada: "#1f2937",
  "United Kingdom": "#1f2937",
  France: "#1f2937",
  Morocco: "#1f2937",
  Italy: "#1f2937",
  Turkey: "#1f2937",
  "United Arab Emirates": "#1f2937",
  India: "#1f2937",
  Malaysia: "#1f2937",
  Indonesia: "#1f2937",
};

export default function Logistica() {
  const [isMounted, setIsMounted] = useState(false);
  const [tooltip, setTooltip] = useState({ show: false, content: "", x: 0, y: 0 });

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section className="bg-white py-10 px-4 flex flex-col items-center">
      <div className="text-center mb-10">
        <h2 className="text-4xl md:text-5xl font-bold text-[#2D2D2D]">
          Logística sin fronteras, <br />
          <span className="text-[#F36F21]">soluciones sin límites</span>
        </h2>
        <p className="text-lg xl:text-xl mt-5">
          Nuestras oficinas y expansión
        </p>
      </div>

      <div className="w-full container mx-auto relative">

        {isMounted && (
          <ComposableMap projectionConfig={{ scale: 200 }}>
            <Geographies geography={geoUrl}>
              {({ geographies }: any) =>
                geographies.map((geo: any) => {
                  const countryName = geo.properties.name;
                  const mapColor = countryColorMap[countryName] || "#EAEAEE";

                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill={mapColor}
                      stroke="#FFF"
                      strokeWidth={0.5}
                      style={{
                        default: { outline: "none", transition: "all 0.3s" },
                        pressed: { outline: "none" },
                      }}
                    />
                  );
                })
              }
            </Geographies>

            {locations.map(({ name, coordinates, type }) => {
              const pinColor = type === 'oficina' ? "#F36F21" : type === 'proyecto' ? "#9ca3af" : "#1f2937";

              return (
                <Marker key={`${name}-${type}`} coordinates={coordinates}>
                  <g
                    className="cursor-pointer outline-none"
                    onMouseEnter={(e) => {
                      setTooltip({ show: true, content: `${name} (${type})`, x: e.clientX, y: e.clientY });
                    }}
                    onMouseMove={(e) => {
                      setTooltip((prev) => ({ ...prev, x: e.clientX, y: e.clientY }));
                    }}
                    onMouseLeave={() => {
                      setTooltip((prev) => ({ ...prev, show: false }));
                    }}
                  >
                    <g transform="translate(-12, -24)">
                      <MapPin
                        size={24}
                        fill={pinColor}
                        color="#fff"
                        strokeWidth={1.5}
                      />
                    </g>
                  </g>
                </Marker>
              );
            })}
          </ComposableMap>
        )}

        {tooltip.show && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 350, damping: 20 }}
            className="fixed z-50 pointer-events-none transform -translate-x-1/2 -translate-y-full"
            style={{ top: tooltip.y - 20, left: tooltip.x }}
          >
            <div className="bg-[#1c1c1c]/85 border border-white/10 px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-3">
              <span className="font-semibold text-white text-sm tracking-wide drop-shadow-md">
                {tooltip.content.split(' (')[0]}
              </span>
              {tooltip.content.includes('(') && (
                <span className="bg-white/15 text-gray-200 text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md font-medium border border-white/5 shadow-inner">
                  {tooltip.content.split(' (')[1].replace(')', '')}
                </span>
              )}
              <div className="absolute left-1/2 -bottom-1.5 transform -translate-x-1/2 w-0 h-0 border-l-[7px] border-r-[7px] border-t-[7px] border-l-transparent border-r-transparent border-t-[#1c1c1c]/85"></div>
            </div>
          </motion.div>
        )}

        <div className="flex flex-wrap justify-center gap-8 mt-8 border-t border-gray-100 pt-8">
          <LegendItem color="bg-[#F36F21]" label="Oficinas y expansión" />
          <LegendItem color="bg-gray-400" label="Proyectos" />
          <LegendItem color="bg-gray-800" label="Proveeduría" />
        </div>
      </div>
    </section>
  );
}

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`w-6 h-6 rounded-full ${color} opacity-80`} />
      <span className="text-sm font-bold text-gray-700">{label}</span>
    </div>
  );
}