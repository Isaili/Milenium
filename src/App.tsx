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


function App() {
  const telefono = "55 0000 0000"; // Reemplaza con el número de tu sucursal

  return (
    <>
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
            href={`tel:+52${telefono.replace(/\s/g, "")}`}
            className="w-fit font-semibold hover:underline focus-visible:underline"
          >
            ¿Necesitas ayuda? {telefono}
          </a>
        </div>
      </aside>

      <div className="relative bg-[#14151e]">
        <header className="relative z-10 px-5 py-4
             bg-[linear-gradient(to_bottom,#14151e80_0%,#14151e80_50%,#14151e00_100%)]
             xl:absolute xl:inset-x-0 xl:top-0">
          <div className="mx-auto flex max-w-5xl items-center gap-6
               motion-safe:animate-[menu-entrada_450ms_ease-out_both]">
            <div
              aria-hidden="true"
              className="hidden h-px flex-1 bg-[linear-gradient(to_right,transparent,#e7d5b859)] xl:block"
            />

            <ul
              aria-label="Menú principal"
              className="mx-auto flex flex-wrap items-center justify-center gap-x-5 gap-y-2
                 text-xs font-medium text-[#f5eee4] sm:gap-x-8 sm:text-sm"
            >
              <li className="font-semibold">Inicio</li>
              <li>Productos</li>
              <li>Servicios</li>
              <li>Ubicación</li>
              <li className="border-l border-white/20 pl-4 font-semibold text-emerald-200">
                WhatsApp
              </li>
            </ul>

            <div
              aria-hidden="true"
              className="hidden h-px flex-1 bg-[linear-gradient(to_left,transparent,#e7d5b859)] xl:block"
            />
          </div>
        </header>

        <img
          src="./portada3.png"
          alt="Fachada de Farmacia Milenum"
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
            Conoce nuestros productos, servicios y la ubicación de la sucursal.
          </p>
        </section>
      </div>


    <ServiciosFarmacia />
      <ProductosDestacados />
      <CatalogoCategorias categorias={categorias} />
      <Sucursales />

      

    </>
  );
}

export default App;