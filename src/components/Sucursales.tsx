import { useState } from "react";

type Sucursal = {
  id: string;
  nombre: string;
  direccion: string;
  horario: string;
  telefono: string;
  // Opcional: pega aquí el src del iframe de Google Maps (Compartir > Incorporar un mapa)
  // para que el pin quede exacto. Si lo dejas vacío, se busca por la dirección.
  mapaSrc?: string;
};

// Cambia estos datos por los reales de cada sucursal
const sucursales: Sucursal[] = [
  {
    id: "centro",
    nombre: "Sucursal Centro",
    direccion: "Av. Principal 123, Colonia Centro",
    horario: "Lun a sáb · 9:00 a 20:00",
    telefono: "55 0000 0000",
  },
  {
    id: "norte",
    nombre: "Sucursal Norte",
    direccion: "Calle Secundaria 456, Colonia Norte",
    horario: "Lun a sáb · 9:00 a 20:00",
    telefono: "55 0000 0001",
  },
];

const mapaDe = (s: Sucursal) =>
  s.mapaSrc ??
  `https://www.google.com/maps?q=${encodeURIComponent(
    `${s.nombre} ${s.direccion}`
  )}&z=16&output=embed`;

const rutaDe = (s: Sucursal) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    s.direccion
  )}`;

export default function Ubicacion() {
  const [activaId, setActivaId] = useState(sucursales[0].id);
  const activa = sucursales.find((s) => s.id === activaId) ?? sucursales[0];

  return (
    <section
      id="ubicacion"
      aria-labelledby="titulo-ubicacion"
      className="bg-[#fcfaf6] text-[#14151e]"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        {/* Título + selector de sucursal */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2
              id="titulo-ubicacion"
              className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            >
              Encuentra tu sucursal
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#14151e]/70 sm:text-lg">
              Visítanos, estamos cerca de ti.
            </p>
          </div>

          {sucursales.length > 1 && (
            <div
              role="group"
              aria-label="Elegir sucursal"
              className="flex flex-wrap gap-2"
            >
              {sucursales.map((s) => {
                const activo = s.id === activa.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={activo}
                    onClick={() => setActivaId(s.id)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors
                                focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
                                focus-visible:outline-[#2f9e74]
                                ${
                                  activo
                                    ? "bg-[#14151e] text-white"
                                    : "bg-[#14151e]/[0.06] hover:bg-[#14151e]/[0.12]"
                                }`}
                  >
                    {s.nombre}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Mapa grande con tarjeta de datos encima */}
        <div className="relative mt-8">
          <div className="h-[24rem] overflow-hidden rounded-3xl bg-[#e3ede7] sm:h-[32rem]">
            <iframe
              key={activa.id}
              title={`Mapa de ${activa.nombre}`}
              src={mapaDe(activa)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>

          <div
            className="mt-3 rounded-3xl bg-[#e3ede7] p-5 sm:absolute sm:bottom-6 sm:left-6
                       sm:mt-0 sm:w-80 sm:p-6"
          >
            <h3 className="text-xl font-semibold tracking-tight">{activa.nombre}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#14151e]/75">
              {activa.direccion}
            </p>
            <p className="mt-1 text-[15px] text-[#14151e]/75">{activa.horario}</p>
            <a
              href={`tel:${activa.telefono.replace(/\D/g, "")}`}
              className="mt-1 inline-block text-[15px] font-medium underline-offset-4 hover:underline
                         focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
                         focus-visible:outline-[#2f9e74]"
            >
              {activa.telefono}
            </a>

            <a
              href={rutaDe(activa)}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex items-center justify-center rounded-full bg-[#14151e] px-5 py-2.5
                         text-sm font-medium text-white transition-colors hover:bg-[#2a2c3d]
                         focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
                         focus-visible:outline-[#2f9e74]"
            >
              Cómo llegar
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}