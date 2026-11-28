import { useCallback, useEffect, useRef, useState } from "react";

const farmatodo = "https://gruporfp.vtexassets.com/arquivos/ids";
const therbal = "https://cdn.shopify.com/s/files/1/0504/5210/3324";

// Número real de la farmacia (código de país + número, sin + ni espacios)
const WHATSAPP = "520000000000";
const INTERVALO_MS = 5000;

type Producto = {
  nombre: string;
  presentacion: string;
  imagen: string;
  fondo: string;
};

const medicamento = "bg-[#e3ede7]";
const naturista = "bg-[#f3e9d6]";

// Los 6 más populares, en 3 diapositivas de 2 productos
const populares: Producto[] = [
  { nombre: "Panadol", presentacion: "20 tabletas", fondo: medicamento, imagen: "https://www.farmaciaemcasa.pt/cdn/shop/products/PANADOL_500MG_X20_COMP__30644.jpg?v=1678193854&width=1024" },
  { nombre: "Aspirina", presentacion: "40 tabletas", fondo: medicamento, imagen: `${farmatodo}/7005573/7501008491966_01.jpg` },
  { nombre: "Flanax", presentacion: "12 tabletas", fondo: medicamento, imagen: `${farmatodo}/7005755/7501008497340_01.jpg` },
  { nombre: "Alka-Seltzer", presentacion: "12 tabletas efervescentes", fondo: medicamento, imagen: `${farmatodo}/7005147/7501008443033_01.jpg` },
  { nombre: "Manzanilla", presentacion: "Infusión Therbal", fondo: naturista, imagen: `${therbal}/files/Manzanilla-Der.png?v=1721156379&width=400` },
  { nombre: "Jengibre", presentacion: "Infusión Therbal", fondo: naturista, imagen: `${therbal}/files/Jengibre-Der_e112e642-564e-4909-81ce-125b956152e2.png?v=1786486948&width=400` },
];

const POR_DIAPOSITIVA = 2;
const diapositivas: Producto[][] = Array.from(
  { length: Math.ceil(populares.length / POR_DIAPOSITIVA) },
  (_, i) => populares.slice(i * POR_DIAPOSITIVA, i * POR_DIAPOSITIVA + POR_DIAPOSITIVA)
);

const mensajeGeneral = encodeURIComponent(
  "Hola, quiero consultar si tienen un producto en existencia."
);

/* Si la imagen falla, muestra un ícono en vez del cuadro roto */
function Imagen({ src, nombre }: { src: string; nombre: string }) {
  const [fallo, setFallo] = useState(false);

  if (fallo || !src) {
    return (
      <svg
        viewBox="0 0 24 24"
        role="img"
        aria-label={`Sin imagen de ${nombre}`}
        className="h-12 w-12 text-[#14151e]/30"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 8 12 3 3 8v8l9 5 9-5V8Z" />
        <path d="m3 8 9 5 9-5M12 13v8" />
      </svg>
    );
  }

  return (
    <img
      src={src}
      alt={nombre}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFallo(true)}
      className="h-full w-full object-contain mix-blend-multiply"
    />
  );
}

function Flecha({ direccion }: { direccion: "izq" | "der" }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={direccion === "izq" ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
    </svg>
  );
}

function Carrusel() {
  const total = diapositivas.length;
  const [actual, setActual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [reducirMovimiento, setReducirMovimiento] = useState(false);
  const inicioX = useRef<number | null>(null);

  const ir = useCallback((i: number) => setActual((i + total) % total), [total]);

  // Respeta la preferencia "reducir movimiento" del sistema
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducirMovimiento(mq.matches);
    const alCambiar = (e: MediaQueryListEvent) => setReducirMovimiento(e.matches);
    mq.addEventListener("change", alCambiar);
    return () => mq.removeEventListener("change", alCambiar);
  }, []);

  // Cambio automático (se detiene al pasar el cursor o enfocar)
  useEffect(() => {
    if (pausado || reducirMovimiento) return;
    const id = window.setTimeout(() => ir(actual + 1), INTERVALO_MS);
    return () => window.clearTimeout(id);
  }, [actual, pausado, reducirMovimiento, ir]);

  const alTocar = (x: number) => {
    inicioX.current = x;
  };
  const alSoltar = (x: number) => {
    if (inicioX.current === null) return;
    const dif = x - inicioX.current;
    if (Math.abs(dif) > 40) ir(actual + (dif < 0 ? 1 : -1));
    inicioX.current = null;
  };

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label="Productos más populares"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
    >
      <div
        className="overflow-hidden rounded-3xl"
        onTouchStart={(e) => alTocar(e.touches[0].clientX)}
        onTouchEnd={(e) => alSoltar(e.changedTouches[0].clientX)}
      >
        <div
          className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${actual * 100}%)` }}
          aria-live={pausado ? "polite" : "off"}
        >
          {diapositivas.map((grupo, i) => (
            <ul
              key={i}
              role="group"
              aria-roledescription="diapositiva"
              aria-label={`${i + 1} de ${total}`}
              aria-hidden={i !== actual}
              className="grid w-full shrink-0 grid-cols-2 gap-3 sm:gap-4"
            >
              {grupo.map(({ nombre, presentacion, imagen, fondo }) => (
                <li
                  key={nombre}
                  className={`isolate flex min-w-0 flex-col overflow-hidden rounded-3xl ${fondo}`}
                >
                  <div className="flex aspect-[4/5] items-center justify-center p-6 sm:aspect-square sm:p-10">
                    <Imagen src={imagen} nombre={nombre} />
                  </div>
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                    <h3 className="text-lg font-semibold leading-tight tracking-tight sm:text-xl">
                      {nombre}
                    </h3>
                    <p className="mt-0.5 text-sm text-[#14151e]/65">{presentacion}</p>
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Controles */}
      <div className="mt-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {diapositivas.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => ir(i)}
              aria-label={`Ir a la diapositiva ${i + 1}`}
              aria-current={i === actual}
              className={`h-2.5 rounded-full transition-all focus-visible:outline focus-visible:outline-2
                          focus-visible:outline-offset-2 focus-visible:outline-[#2f9e74]
                          ${i === actual ? "w-8 bg-[#14151e]" : "w-2.5 bg-[#14151e]/25 hover:bg-[#14151e]/45"}`}
            />
          ))}
        </div>

        <div className="flex gap-2">
          {(["izq", "der"] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => ir(actual + (d === "izq" ? -1 : 1))}
              aria-label={d === "izq" ? "Anterior" : "Siguiente"}
              className="grid h-11 w-11 place-items-center rounded-full border border-[#14151e]/20
                         text-[#14151e] transition-colors hover:bg-[#14151e] hover:text-white
                         focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
                         focus-visible:outline-[#2f9e74]"
            >
              <Flecha direccion={d} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProductosDestacados() {
  return (
    <section
      id="productos"
      aria-labelledby="titulo-productos"
      className="bg-[#fcfaf6] text-[#14151e]"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        {/* Carrusel de populares */}
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16">
          <div>
            <h2
              id="titulo-productos"
              className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            >
              Lo que más se llevan nuestros vecinos
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#14151e]/70 sm:text-lg">
              Medicamentos de uso diario e infusiones naturales, siempre a la
              mano. Si no ves el que buscas, escríbenos y te confirmamos si lo
              tenemos.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP}?text=${mensajeGeneral}`}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center rounded-full bg-[#14151e] px-6 py-3
                         text-base font-medium text-white transition-colors hover:bg-[#2a2c3d]
                         focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
                         focus-visible:outline-[#2f9e74]"
            >
              Preguntar por WhatsApp
            </a>
          </div>

          <Carrusel />
        </div>

      </div>
    </section>
  );
}