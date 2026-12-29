import React from 'react'

export default function CatalogoCanva({ marca, productos, productoActivo, onSelect }) {
  return (
    <aside className="w-full lg:w-72 shrink-0 border-b lg:border-b-0 lg:border-r border-stone-200 bg-white/80 p-5 flex flex-col gap-5">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Catálogo</p>
        <h1 className="text-2xl font-bold text-stone-900 mt-1">{marca.nombre}</h1>
        <p className="text-xs text-stone-500 mt-1">
          Elige una pieza y personalízala en 3D antes de pedirla por WhatsApp.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {productos.map((prod) => {
          const activo = prod.id === productoActivo.id
          return (
            <button
              key={prod.id}
              onClick={() => onSelect(prod)}
              className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                activo
                  ? 'border-stone-900 bg-stone-900 text-white shadow-sm'
                  : 'border-stone-200 bg-white hover:border-stone-400 text-stone-800'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-sm">{prod.nombre}</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                    prod.disponible
                      ? activo
                        ? 'bg-emerald-400/20 text-emerald-200'
                        : 'bg-emerald-50 text-emerald-700'
                      : activo
                        ? 'bg-amber-400/20 text-amber-200'
                        : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {prod.disponible ? 'Disponible' : 'Bajo pedido'}
                </span>
              </div>
              <p className={`text-xs mt-1 ${activo ? 'text-stone-300' : 'text-stone-500'}`}>
                {prod.medidas}
              </p>
              <p className="text-sm font-bold mt-2">
                ${prod.precio_base.toLocaleString('es-CO')}
              </p>
            </button>
          )
        })}
      </div>
    </aside>
  )
}