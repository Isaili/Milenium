const servicios = [
  {
    titulo: "Recoge en sucursal",
    detalle: "Indica tu nombre al recoger tu pedido.",
    icono: "M4 8h16v12H4z M8 8V6a4 4 0 0 1 8 0v2",
  },
  {
    titulo: "Consulta existencias",
    detalle: "Confirma la disponibilidad antes de venir.",
    icono: "M21 11.5a8 8 0 0 1-8 8H5l-2 2v-6a8 8 0 1 1 18-4Z M8 11h8 M8 14h5",
  },
  {
    titulo: "Pago en sucursal",
    detalle: "Aceptamos efectivo y tarjeta.",
    icono: "M3 6h18v12H3z M3 10h18 M7 14h3",
  },
  {
    titulo: "Horario de atención",
    detalle: "Dom a jue · 20:00 a 23:00 · Vie · 8:00 a 17:00 · Sáb · 19:00 a 23:00",
    icono: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z M12 7v5l3 2",
  },
];

export default function ServiciosFarmacia() {
  return (
    <section
      aria-label="Servicios de la farmacia"
      className="border-b border-[#14151e]/10 bg-[#fffdf9] text-[#14151e] py-15"
    >
      <ul className="mx-auto grid max-w-5xl gap-x-7 gap-y-6 px-5 py-7
                     sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:py-8">
        {servicios.map(({ titulo, detalle, icono }) => (
          <li key={titulo} className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center
                             rounded-full bg-[#e6eee9] text-[#28604d]">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d={icono} />
              </svg>
            </span>

            <div>
              <h2 className="text-sm font-semibold leading-5">{titulo}</h2>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">
                {detalle}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}