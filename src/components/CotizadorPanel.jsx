import React from 'react'
import { PERSONALIZACION_3D, buildWhatsAppUrl, formatCOP } from '../data/catalogoAdapter'

export default function CotizadorPanel({
  modelo3D,
  cuerina,
  setCuerina,
  herraje,
  setHerraje,
  tache,
  setTache,
}) {
  const permiteCuerina = modelo3D?.permite_color_cuerina !== false
  const permitePeluche = modelo3D?.permite_peluche !== false && modelo3D?.id !== 'bolso-onyx'
  const extraCuerina = permiteCuerina ? cuerina?.extra || 0 : 0
  const extraTache = permitePeluche ? tache?.extra || 0 : 0
  const extraTotal = extraCuerina + (herraje?.extra || 0) + extraTache
  const totalEstimado = (modelo3D?.precio_base || 140000) + extraTotal

  const itemCotizacion = {
    id: modelo3D?.id || 'bolso-onyx',
    nombre: modelo3D?.nombre || 'BOLSO ONYX',
    precio: modelo3D?.precio_base || 140000,
    talla: modelo3D?.medidas || 'Estándar',
  }

  return (
    <aside className="bg-black text-white rounded-[24px] p-5 border border-white/15 flex flex-col justify-between gap-5">
      <div className="space-y-5">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-400">
            Configurador 3D · Solo Bolsos
          </p>
          <h3 className="font-cataro font-extrabold italic text-2xl uppercase mt-1">
            {modelo3D?.nombre || 'BOLSO ONYX'}
          </h3>
          <p className="text-xs text-neutral-300 mt-1">{modelo3D?.nota}</p>
        </div>

        {/* Cuerina (oculto en Sobre Cow) */}
        {permiteCuerina ? (
          <div>
            <p className="text-xs uppercase tracking-wider text-neutral-300 mb-2">Color / Cuerina</p>
            <div className="grid grid-cols-2 gap-2">
              {PERSONALIZACION_3D.cuerinas.map((op) => (
                <button
                  key={op.id}
                  type="button"
                  onClick={() => setCuerina(op)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs transition ${
                    cuerina?.id === op.id
                      ? 'bg-white text-black border-white font-bold'
                      : 'bg-[#141414] text-white border-white/15 hover:border-white/40'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/30 shrink-0"
                    style={{ backgroundColor: op.hex }}
                  />
                  <span className="truncate">{op.nombre}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-[11px] text-neutral-400 border border-white/10 rounded-xl px-3 py-2">
            Acabado fijo en 100% pelo de vaca natural (sin cambio de color).
          </p>
        )}

        {/* Herrajes */}
        <div>
          <p className="text-xs uppercase tracking-wider text-neutral-300 mb-2">Herrajes</p>
          <div className="grid grid-cols-2 gap-2">
            {PERSONALIZACION_3D.herrajes.map((op) => (
              <button
                key={op.id}
                type="button"
                onClick={() => setHerraje(op)}
                className={`px-3 py-2 rounded-xl border text-xs transition ${
                  herraje?.id === op.id
                    ? 'bg-white text-black border-white font-bold'
                    : 'bg-[#141414] text-white border-white/15 hover:border-white/40'
                }`}
              >
                {op.nombre} {op.extra > 0 ? `(+${formatCOP(op.extra)})` : ''}
              </button>
            ))}
          </div>
        </div>

        {/* Extra / Correa con peluche (NO disponible en Onyx) */}
        {permitePeluche ? (
          <div>
            <p className="text-xs uppercase tracking-wider text-neutral-300 mb-2">
              Correa / Acabado Extra
            </p>
            <div className="grid grid-cols-2 gap-2">
              {PERSONALIZACION_3D.taches.map((op) => (
                <button
                  key={op.id}
                  type="button"
                  onClick={() => setTache(op)}
                  className={`px-3 py-2 rounded-xl border text-xs transition ${
                    tache?.id === op.id
                      ? 'bg-white text-black border-white font-bold'
                      : 'bg-[#141414] text-white border-white/15 hover:border-white/40'
                  }`}
                >
                  {op.nombre}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-[11px] text-neutral-400 border border-white/10 rounded-xl px-3 py-2">
            Correa con peluche no disponible para Bolso Onyx.
          </p>
        )}
      </div>

      <div className="pt-4 border-t border-white/15 space-y-3">
        <div className="flex items-baseline justify-between">
          <span className="text-xs uppercase tracking-wider text-neutral-400">Total estimado</span>
          <span className="font-cataro font-extrabold italic text-2xl">
            {formatCOP(totalEstimado)}
          </span>
        </div>

        <a
          href={buildWhatsAppUrl(itemCotizacion, {
            cuerina: permiteCuerina ? cuerina?.nombre : 'Pelo de vaca natural',
            herraje: herraje?.nombre,
            tache: permitePeluche ? tache?.nombre : 'Sin peluche',
            extraTotal,
          })}
          target="_blank"
          rel="noreferrer"
          className="block w-full text-center py-3 rounded-full bg-white text-black text-xs font-extrabold uppercase tracking-widest hover:bg-neutral-200 transition"
        >
          Pedir por WhatsApp
        </a>
      </div>
    </aside>
  )
}