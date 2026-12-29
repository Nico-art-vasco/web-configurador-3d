import React from 'react'

export default function CotizadorPanel({
  marca,
  producto,
  personalizacion,
  cuerina,
  herraje,
  tache,
  onCuerina,
  onHerraje,
  onTache,
}) {
  const total =
    producto.precio_base + (cuerina.extra || 0) + (herraje.extra || 0) + (tache.extra || 0)

  const mensaje = encodeURIComponent(
    `Hola ${marca.nombre}, quiero cotizar/pedir:\n` +
      `• Modelo: ${producto.nombre} (${producto.medidas})\n` +
      `• Cuerina: ${cuerina.nombre}\n` +
      `• Herrajes: ${herraje.nombre}\n` +
      `• Taches: ${tache.nombre}\n` +
      `• Total estimado: $${total.toLocaleString('es-CO')}`
  )

  const whatsappUrl = `https://wa.me/${marca.whatsapp}?text=${mensaje}`

  return (
    <aside className="w-full lg:w-80 shrink-0 border-t lg:border-t-0 lg:border-l border-stone-200 bg-white p-5 flex flex-col justify-between gap-6">
      <div className="flex flex-col gap-5">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Personalización</p>
          <h2 className="text-lg font-bold text-stone-900 mt-1">{producto.nombre}</h2>
        </div>

        {/* Cuerina */}
        <div>
          <label className="text-xs font-semibold text-stone-700 uppercase tracking-wider">
            Cuerina
          </label>
          <div className="grid grid-cols-1 gap-2 mt-2">
            {personalizacion.cuerinas.map((item) => {
              const active = item.id === cuerina.id
              return (
                <button
                  key={item.id}
                  onClick={() => onCuerina(item)}
                  className={`flex items-center justify-between p-2.5 rounded-lg border text-sm cursor-pointer transition ${
                    active ? 'border-stone-900 bg-stone-50 font-semibold' : 'border-stone-200 hover:border-stone-400'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className="w-5 h-5 rounded-full border border-stone-300"
                      style={{ backgroundColor: item.hex }}
                    />
                    {item.nombre}
                  </span>
                  <span className="text-xs text-stone-500">
                    {item.extra ? `+$${item.extra.toLocaleString('es-CO')}` : 'Incluido'}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Herrajes */}
        <div>
          <label className="text-xs font-semibold text-stone-700 uppercase tracking-wider">
            Herrajes
          </label>
          <div className="grid grid-cols-1 gap-2 mt-2">
            {personalizacion.herrajes.map((item) => {
              const active = item.id === herraje.id
              return (
                <button
                  key={item.id}
                  onClick={() => onHerraje(item)}
                  className={`flex items-center justify-between p-2.5 rounded-lg border text-sm cursor-pointer transition ${
                    active ? 'border-stone-900 bg-stone-50 font-semibold' : 'border-stone-200 hover:border-stone-400'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className="w-5 h-5 rounded-full border border-stone-300"
                      style={{ backgroundColor: item.hex }}
                    />
                    {item.nombre}
                  </span>
                  <span className="text-xs text-stone-500">
                    {item.extra ? `+$${item.extra.toLocaleString('es-CO')}` : 'Incluido'}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Taches */}
        <div>
          <label className="text-xs font-semibold text-stone-700 uppercase tracking-wider">
            Taches
          </label>
          <div className="grid grid-cols-1 gap-2 mt-2">
            {personalizacion.taches.map((item) => {
              const active = item.id === tache.id
              return (
                <button
                  key={item.id}
                  onClick={() => onTache(item)}
                  className={`flex items-center justify-between p-2.5 rounded-lg border text-sm cursor-pointer transition ${
                    active ? 'border-stone-900 bg-stone-50 font-semibold' : 'border-stone-200 hover:border-stone-400'
                  }`}
                >
                  <span>{item.nombre}</span>
                  <span className="text-xs text-stone-500">
                    {item.extra ? `+$${item.extra.toLocaleString('es-CO')}` : 'Incluido'}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Total y WhatsApp */}
      <div className="border-t border-stone-200 pt-4 flex flex-col gap-3">
        <div className="flex items-baseline justify-between">
          <span className="text-sm text-stone-500">Total estimado</span>
          <span className="text-2xl font-bold text-stone-900">
            ${total.toLocaleString('es-CO')}
          </span>
        </div>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-center text-sm transition shadow-sm"
        >
          Pedir por WhatsApp
        </a>
      </div>
    </aside>
  )
}