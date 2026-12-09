import { useState } from "react";

type Sucursal = {
  id: string;
  nombre: string;
  direccion: string;
  horario: string;
  telefono?: string;
  // Opcional: pega aquí el src del iframe de Google Maps (Compartir > Incorporar un mapa)
  // para que el pin quede exacto. Si lo dejas vacío, se busca por la dirección.
  mapaSrc?: string;
};

const sucursales: Sucursal[] = [
  {
    id: "copainala",
    nombre: "Farmacia Milenium",
    direccion: "Primera Pte. Nte. 475, Trinidad, 29620 Copainalá, Chis.",
    horario: "Dom a jue · 8:00–23:00 · Vie · 8:00–17:00 · Sáb · 19:00–23:00",
    telefono: "961 107 7541",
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
      className="bg-[#14151e] text-[#f5eee4]"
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
            <p className="mt-4 text-base leading-relaxed text-[#f5eee4]/65 sm:text-lg">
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
                                    : "bg-white/[0.07] text-[#f5eee4] hover:bg-white/[0.12]"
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
          <div className="h-[24rem] overflow-hidden rounded-3xl border border-white/10 bg-[#232630] sm:h-[32rem]">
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
            className="mt-3 rounded-3xl border border-[#a8d7be]/20 bg-[#20232f] p-5 text-[#f5eee4] sm:absolute sm:bottom-6 sm:left-6
                       sm:mt-0 sm:w-80 sm:p-6"
          >
            <h3 className="text-xl font-semibold tracking-tight">{activa.nombre}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#f5eee4]/70">
              {activa.direccion}
            </p>
            <p className="mt-1 text-[15px] text-[#f5eee4]/65">{activa.horario}</p>
            {activa.telefono && (
              <a
                href={`tel:${activa.telefono.replace(/\D/g, "")}`}
                className="mt-1 inline-block text-[15px] font-medium underline-offset-4 hover:underline
                           focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
                           focus-visible:outline-[#2f9e74]"
              >
                {activa.telefono}
              </a>
            )}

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