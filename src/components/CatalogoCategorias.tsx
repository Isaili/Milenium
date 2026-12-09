import { useState } from "react";

type Categoria = {
  titulo: string;
  productos: {
    nombre: string;
    presentacion: string;
    imagen?: string;
  }[];
};

export default function CatalogoCategorias({
  categorias,
}: {
  categorias: Categoria[];
}) {
  const [seleccion, setSeleccion] = useState<string | null>(null);
  const activa = categorias.find(({ titulo }) => titulo === seleccion);

  return (
    <section
      id="catalogo"
      aria-labelledby="titulo-catalogo"
      className="bg-[#1d202a] text-[#f5eee4]"
    >
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <h2 id="titulo-catalogo" className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Explora por categoría
        </h2>

        <div role="group" aria-label="Categorías de productos" className="mt-5 flex flex-wrap gap-2">
          {categorias.map(({ titulo }) => (
            <button
              key={titulo}
              type="button"
              aria-pressed={seleccion === titulo}
              aria-controls="productos-categoria"
              onClick={() => setSeleccion(titulo)}
              className="min-h-11 rounded-full border border-[#16483b]/30 px-4 py-2
                         text-sm font-semibold text-[#a8d7be] transition-colors
                         hover:bg-[#28604d]/35 focus-visible:outline-2
                         focus-visible:outline-offset-2
                         aria-pressed:bg-[#16483b] aria-pressed:text-white
                         aria-pressed:hover:bg-[#16483b]"
            >
              {titulo}
            </button>
          ))}
        </div>

        <div id="productos-categoria">
          {activa && (
            <ul
              aria-label={`Productos de ${activa.titulo}`}
              className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
            >
              {activa.productos.map(({ nombre, presentacion, imagen }) => (
                <li
                  key={`${nombre}-${presentacion}`}
                  className="min-w-0 overflow-hidden rounded-xl border border-white/10 bg-[#232630]"
                >
                  {imagen && (
                    <div className="isolate grid aspect-[4/3] place-items-center bg-[#e7ece8] p-3">
                      <img
                        src={imagen}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain mix-blend-multiply"
                      />
                    </div>
                  )}
                  <div className="p-3 sm:p-4">
                    <h3 className="text-sm font-semibold">{nombre}</h3>
                    <p className="mt-1 text-xs text-[#f5eee4]/55">{presentacion}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}