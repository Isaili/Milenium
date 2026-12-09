import { useEffect, useState } from "react";
import CatalogoCategorias from "./components/CatalogoCategorias";
import ProductosDestacados from "./components/ProductosDestacados";
import ServiciosFarmacia from "./components/ServiciosFarmacia";
import Sucursales from "./components/Sucursales";

const farmatodo = "https://gruporfp.vtexassets.com/arquivos/ids";
const therbal = "https://cdn.shopify.com/s/files/1/0504/5210/3324";

function producto(nombre: string, presentacion: string, imagen: string) {
  return { nombre, presentacion, imagen };
}

export const categorias = [
  {
    titulo: "Medicamentos de patente",
    productos: [
      producto("Panadol", "20 tabletas", "https://www.farmaciaemcasa.pt/cdn/shop/products/PANADOL_500MG_X20_COMP__30644.jpg?v=1678193854&width=1024"),
      producto("Advil Fast-Gel", "10 cápsulas", "https://www.soriana.com/dw/image/v2/BGBD_PRD/on/demandware.static/-/Sites-soriana-grocery-master-catalog/default/dw2e3d8d8c/images/product/7501108763475_A.JPG?sh=1000&sm=fit&sw=1000"),
      producto("Aspirina", "40 tabletas", `${farmatodo}/7005573/7501008491966_01.jpg`),
      producto("Flanax", "12 tabletas", `${farmatodo}/7005755/7501008497340_01.jpg`),
      producto("Alka-Seltzer", "12 tabletas efervescentes", `${farmatodo}/7005147/7501008443033_01.jpg`),
      producto("Tempra", "10 tabletas", `${farmatodo}/7005597/7501095452116_01.jpg`),
      producto("Buscapina Compositum", "20 tabletas", `${farmatodo}/7005261/7501165011632_01.jpg`),
      producto("Pepto-Bismol", "Suspensión · 236 mL", `${farmatodo}/7008009/020800753050_01.jpg`),
      producto("Melox Plus Menta", "30 tabletas", `${farmatodo}/7013933/7891317048846_01.jpg`),
      producto("Tabcin Efervescente", "12 tabletas", `${farmatodo}/7005856/7501008485408_01.jpg`),
    ],
  },
  {
    titulo: "Naturistas",
    productos: [
      producto("Manzanilla", "Infusión Therbal", `${therbal}/files/Manzanilla-Der.png?v=1721156379&width=400`),
      producto("Manzanilla con anís", "Infusión Therbal", `${therbal}/products/ManzanillaAnis-Der-600x600.png?v=1716580733&width=400`),
      producto("Manzana y canela", "Infusión Therbal", `${therbal}/products/ManzanaCanela-Der-600x600.png?v=1608449746&width=400`),
      producto("Surtido de infusiones", "20 sobres", `${therbal}/files/Surtido20s-Der_4e6e2878-09ba-49f3-bc82-d441dc77bb91.png?v=1787596333&width=400`),
      producto("Jengibre", "Infusión Therbal", `${therbal}/files/Jengibre-Der_e112e642-564e-4909-81ce-125b956152e2.png?v=1786486948&width=400`),
      producto("Hierbabuena", "Infusión Therbal", `${therbal}/files/Hierbabuena-Der_ac103fe9-e3d0-4a17-92a3-b834fa2d493f.png?v=1716571165&width=400`),
      producto("Limón", "Infusión Therbal", `${therbal}/products/Limon-Der-600x600.png?v=1716570375&width=400`),
      producto("Toronjil", "Infusión Therbal", `${therbal}/products/Toronjil-Der-600x600.png?v=1717109016&width=400`),
      producto("Cúrcuma y jengibre", "Infusión Therbal", `${therbal}/files/CurcumaJengibre-Der-ss.png?v=1786486777&width=400`),
      producto("Canela", "Infusión Therbal", `${therbal}/files/Canela20s.png?v=1717021496&width=400`),
    ],
  },
  {
    titulo: "Limpieza",
    productos: [
      { nombre: "Limpiador multiusos", presentacion: "Botella · 1 L" },
      { nombre: "Jabón líquido para manos", presentacion: "Dispensador · 500 mL" },
      { nombre: "Detergente para trastes", presentacion: "Botella · 750 mL" },
      { nombre: "Limpiador para vidrios", presentacion: "Atomizador · 500 mL" },
      { nombre: "Limpiador para baño", presentacion: "Atomizador · 500 mL" },
      { nombre: "Desinfectante para superficies", presentacion: "Botella · 1 L" },
      { nombre: "Toallitas de limpieza", presentacion: "Paquete · 40 piezas" },
      { nombre: "Paños de microfibra", presentacion: "Paquete · 3 piezas" },
      { nombre: "Esponjas para cocina", presentacion: "Paquete · 4 piezas" },
      { nombre: "Guantes de limpieza", presentacion: "1 par · Talla mediana" },
    ],
  },
];


function estaAbiertaHoy() {
  const ahora = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Mexico_City" }));
  const dia = ahora.getDay();
  const minutos = ahora.getHours() * 60 + ahora.getMinutes();

  if (dia === 5) return minutos >= 8 * 60 && minutos < 17 * 60;
  if (dia === 6) return minutos >= 19 * 60 && minutos < 23 * 60;
  return minutos >= 8 * 60 && minutos < 23 * 60;
}

type Tema = "claro" | "oscuro";
const CLAVE_TEMA = "farmacia-milenium-tema";

function temaAutomatico(): Tema {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Mexico_City",
    hour: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const hora = Number(partes.find((parte) => parte.type === "hour")?.value ?? 0);
  return hora >= 18 ? "oscuro" : "claro";
}

function leerTemaGuardado(): Tema | null {
  const guardado = localStorage.getItem(CLAVE_TEMA);
  if (guardado === "claro" || guardado === "oscuro") return guardado;
  if (guardado === "light") return "claro";
  if (guardado === "dark") return "oscuro";
  return null;
}

function App() {
  const abierta = estaAbiertaHoy();
  const [tema, setTema] = useState<Tema>(() => {
    return leerTemaGuardado() ?? temaAutomatico();
  });

  useEffect(() => {
    document.documentElement.dataset.theme = tema;
    const metaThemeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    metaThemeColor?.setAttribute("content", tema === "claro" ? "#fffdf9" : "#14151e");
  }, [tema]);

  useEffect(() => {
    const intervalo = window.setInterval(() => {
      if (!leerTemaGuardado()) {
        setTema(temaAutomatico());
      }
    }, 60_000);
    return () => window.clearInterval(intervalo);
  }, []);

  const alternarTema = () => {
    setTema((temaActual) => {
      const siguiente = temaActual === "claro" ? "oscuro" : "claro";
      localStorage.setItem(CLAVE_TEMA, siguiente);
      document.documentElement.dataset.theme = siguiente;
      return siguiente;
    });
  };

  const restablecerAutomatico = () => {
    localStorage.removeItem(CLAVE_TEMA);
    setTema(temaAutomatico());
  };

  return (
    <div className="theme-app">
      <aside
        aria-label="Pedidos y ayuda"
        className="bg-[#14151e] text-sm text-white"
      >
        <div className="flex flex-col gap-1 px-4 py-2 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-[4%] sm:py-3">
          <p className="flex items-center gap-3">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
              className="h-5 w-5 shrink-0"
            >
              <path d="M2 5h12v11H2zM14 9h4l4 4v3h-8" />
              <circle cx="6" cy="17" r="2" />
              <circle cx="18" cy="17" r="2" />
            </svg>
            Haz tu pedido por WhatsApp y recoge en tu sucursal
          </p>

          <a
            href="https://wa.me/529611077541?text=Hola%2C%20quiero%20consultar%20disponibilidad%20de%20un%20producto."
            target="_blank"
            rel="noreferrer"
            className="w-fit font-semibold hover:underline focus-visible:underline"
          >
            WhatsApp · 961 107 7541
          </a>
        </div>
      </aside>

      <div id="inicio" className="relative bg-[#14151e]">
        <header className="relative z-10 px-5 py-4
             bg-[linear-gradient(to_bottom,#14151e80_0%,#14151e80_50%,#14151e00_100%)]
             xl:absolute xl:inset-x-0 xl:top-0">
          <div className="mx-auto flex max-w-5xl items-center gap-6
               motion-safe:animate-[menu-entrada_450ms_ease-out_both]">
            <a href="#inicio" aria-label="Ir al inicio" className="shrink-0">
              <img
                src="/logo-farmacia-milenium.svg"
                alt="Farmacia Milenium"
                className="h-11 w-auto rounded-md object-contain sm:h-14"
              />
            </a>

            <ul
              aria-label="Menú principal"
              className="mx-auto flex flex-wrap items-center justify-center gap-x-5 gap-y-2
                 text-xs font-medium text-[#f5eee4] sm:gap-x-8 sm:text-sm"
            >
              <li><a href="#inicio" className="font-semibold hover:text-emerald-200">Inicio</a></li>
              <li><a href="#productos" className="hover:text-emerald-200">Productos</a></li>
              <li><a href="#servicios" className="hover:text-emerald-200">Servicios</a></li>
              <li><a href="#ubicacion" className="hover:text-emerald-200">Ubicación</a></li>
              <li className="border-l border-white/20 pl-4 font-semibold text-emerald-200">
                <a href="https://wa.me/529611077541" target="_blank" rel="noreferrer">WhatsApp</a>
              </li>
            </ul>

            <span
              className={`hidden shrink-0 rounded-full border px-3 py-2 text-xs font-semibold xl:block ${
                abierta
                  ? "border-emerald-300/50 bg-emerald-300/10 text-emerald-100"
                  : "border-white/20 bg-black/20 text-white/80"
              }`}
            >
              {abierta ? "Abierta ahora" : "Cerrada ahora"}
            </span>
          </div>
        </header>

        <img
          src="./portada3.png"
          alt="Fachada de Farmacia Milenium"
          className="block h-auto w-full"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_55%_50%,transparent_38%,#14151e99_72%,#14151e_100%)]"
        /> 

        <section
          aria-labelledby="titulo-portada"
          className="relative z-10 bg-[#14151e] px-5 py-6 text-center text-[#f5eee4]
             2xl:absolute 2xl:inset-x-0 2xl:bottom-0 2xl:bg-transparent
             2xl:bg-[linear-gradient(to_top,#14151e_0%,#14151ed9_42%,transparent_100%)]
             2xl:pb-5 2xl:pt-8"
        >
          <h1
            id="titulo-portada"
            className="mx-auto max-w-3xl text-balance text-3xl font-semibold
               leading-tight tracking-tight sm:text-4xl 2xl:text-5xl"
          >
            Tu farmacia para el <span className="text-emerald-200">día a día</span>
          </h1>

          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-200 sm:text-base">
            Atención cercana en Copainalá, Chiapas. Encuentra medicamentos, productos naturales y artículos de cuidado diario.
          </p>
        </section>
      </div>


      <ServiciosFarmacia />

      <section id="servicios" aria-labelledby="titulo-servicios" className="bg-[#1d202a] text-[#f5eee4]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#a8d7be]">Atención para tu día</p>
            <h2 id="titulo-servicios" className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Lo que necesitas, con un trato cercano
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Consulta antes de venir", "Confirma disponibilidad y solicita orientación sobre los productos que necesitas."],
              ["Aparta por WhatsApp", "Escribe el producto que buscas y acuerda su recogida directamente en la sucursal."],
              ["Cuidado familiar", "Medicamentos, higiene, bienestar natural y artículos de uso cotidiano."],
              ["Pago en sucursal", "Realiza tu pago en efectivo o tarjeta al recoger tu pedido."],
              ["Consulta el horario", "Revisa la atención especial de domingo a sábado antes de salir."],
              ["Ubicación clara", "Llega a Primera Pte. Nte. 475 con indicaciones directas de Google Maps."],
            ].map(([titulo, detalle]) => (
              <article key={titulo} className="border-t border-[#a8d7be]/25 pt-5">
                <h3 className="text-lg font-semibold">{titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#f5eee4]/65">{detalle}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProductosDestacados />
      <CatalogoCategorias categorias={categorias} />

      <section aria-label="Visita la farmacia" className="border-y border-[#a8d7be]/15 bg-[#28604d] text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold text-emerald-100">Farmacia Milenium</p>
            <h2 className="mt-2 max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Estamos en el corazón de Copainalá
            </h2>
            <p className="mt-3 text-sm text-white/75">Primera Pte. Nte. 475, Trinidad, 29620 Copainalá, Chiapas.</p>
          </div>
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=Primera%20Pte.%20Nte.%20475%2C%20Trinidad%2C%2029620%20Copainal%C3%A1%2C%20Chis."
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#28604d] transition-colors hover:bg-[#f1f5f2]"
          >
            Abrir indicaciones
          </a>
        </div>
      </section>

      <Sucursales />

      <section aria-labelledby="titulo-preguntas" className="bg-[#1d202a] text-[#f5eee4]">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold text-[#a8d7be]">Dudas frecuentes</p>
            <h2 id="titulo-preguntas" className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Antes de venir
            </h2>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {[
              ["¿Cómo confirmo si hay existencias?", "Escribe al 961 107 7541 por WhatsApp con el nombre del producto y la presentación que necesitas."],
              ["¿Puedo apartar un producto?", "Sí puedes consultar disponibilidad y acordar una recogida en sucursal por WhatsApp."],
              ["¿Qué métodos de pago aceptan?", "Aceptamos efectivo y tarjeta. Confirma el método al hacer tu consulta."],
              ["¿Dónde están ubicados?", "En Primera Pte. Nte. 475, Trinidad, 29620 Copainalá, Chiapas."],
            ].map(([pregunta, respuesta]) => (
              <details key={pregunta} className="group py-1">
                <summary className="cursor-pointer list-none py-5 pr-8 text-base font-semibold marker:hidden">
                  {pregunta}
                  <span className="float-right text-xl leading-5 group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="max-w-2xl pb-5 pr-8 text-sm leading-relaxed text-[#f5eee4]/60">{respuesta}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#a8d7be]/15 bg-[#14151e] text-[#f5eee4]">
        <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
          <p className="text-sm leading-relaxed">
            <strong>Uso responsable:</strong> los medicamentos deben utilizarse conforme a su etiqueta o indicación profesional. Consulta a tu médico o farmacéutico ante dudas, reacciones o enfermedades persistentes.
          </p>
        </div>
      </section>

      <footer className="bg-[#14151e] text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <img src="/logo-farmacia-milenium.svg" alt="Farmacia Milenium" className="h-14 w-auto rounded-md" />
            <p className="mt-4 text-sm text-white/65">Primera Pte. Nte. 475, Trinidad, Copainalá, Chiapas.</p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm font-semibold">
            <a href="tel:9611077541" className="border-b border-white/30 pb-1">Llamar</a>
            <a href="https://wa.me/529611077541" target="_blank" rel="noreferrer" className="border-b border-white/30 pb-1">WhatsApp</a>
            <a href="#ubicacion" className="border-b border-white/30 pb-1">Cómo llegar</a>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-1 px-5 py-4 text-center text-xs text-white/60 sm:flex-row sm:gap-2 sm:px-8">
            <span>Desarrollado por</span>
            <a
              href="https://isaili.github.io/CODEX_SOFTVA/"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[#c4a7ff] underline decoration-[#c4a7ff]/50 underline-offset-4 hover:text-[#d8c8ff]"
            >
              Softvana
            </a>
          </div>
        </div>
      </footer>

      <button
        type="button"
        onClick={alternarTema}
        onDoubleClick={restablecerAutomatico}
        aria-label={tema === "claro" ? "Activar modo oscuro" : "Activar modo claro"}
        aria-pressed={tema === "claro"}
        title={tema === "claro" ? "Modo oscuro · doble clic para automático" : "Modo claro · doble clic para automático"}
        className="theme-toggle fixed bottom-20 right-4 z-50 grid h-12 w-12 place-items-center rounded-full border transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        {tema === "claro" ? (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z" />
          </svg>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
          </svg>
        )}
      </button>

      <a
        href="https://wa.me/529611077541?text=Hola%2C%20quiero%20consultar%20disponibilidad%20de%20un%20producto."
        target="_blank"
        rel="noreferrer"
        aria-label="Consultar por WhatsApp"
        className="fixed bottom-4 right-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#28604d] text-white shadow-[0_8px_24px_rgba(20,21,30,0.28)] transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#28604d]"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.44L3 21l2.06-5.4A8.5 8.5 0 1 1 21 11.5Z" />
          <path d="M8.5 8.5c.5 3 2.5 5 5.5 6l1.5-1.5" />
        </svg>
      </a>

    </div>
  );
}

export default App;