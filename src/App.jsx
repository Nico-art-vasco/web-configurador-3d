import React, { useMemo, useState } from 'react'
import CatalogoCanva from './components/CatalogoCanva'
import Viewer3D from './components/Viewer3D'
import CotizadorPanel from './components/CotizadorPanel'
import {
  MODELOS_3D_BOLSOS,
  PERSONALIZACION_3D,
  getCatalogoNormalizado,
} from './data/catalogoAdapter'

const FOTO_FALLBACK_POR_MODELO = {
  'bolso-onyx': '/images/bolso-onyx-negro.jpg',
  'bolso-reptil-puas': '/images/bolso-reptil-plateado.jpg',
  'bolso-cow': '/images/bolso-cow-cuero-negro-pelo.jpg',
  'sobre-cow': '/images/sobre-cow-cuero-100.jpg',
}

export default function App() {
  const items = useMemo(() => getCatalogoNormalizado(), [])

  const [modelo3D, setModelo3D] = useState(MODELOS_3D_BOLSOS[0])
  const [cuerina, setCuerina] = useState(PERSONALIZACION_3D.cuerinas[0])
  const [herraje, setHerraje] = useState(PERSONALIZACION_3D.herrajes[0])
  const [tache, setTache] = useState(PERSONALIZACION_3D.taches[0])

  const seleccionarModelo3D = (modelo) => {
    setModelo3D(modelo)
    if (modelo.permite_peluche === false || modelo.id === 'bolso-onyx') {
      setTache(PERSONALIZACION_3D.taches[0])
    }
  }

  const abrir3DBolso = (item) => {
    const encontrado =
      MODELOS_3D_BOLSOS.find((m) => m.id === item.modelo3dId) || MODELOS_3D_BOLSOS[0]
    seleccionarModelo3D(encontrado)
    document.getElementById('configurador-3d-bolsos')?.scrollIntoView({ behavior: 'smooth' })
  }

  const fotoActual3D = FOTO_FALLBACK_POR_MODELO[modelo3D.id] || '/images/bolso-onyx-negro.jpg'

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-black">
      <CatalogoCanva items={items} onAbrir3DBolso={abrir3DBolso} />

      <section
        id="configurador-3d-bolsos"
        className="bg-black text-white py-14 px-4 border-t border-white/10"
      >
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-neutral-400">
                Sección Inferior · Laboratorio 3D
              </p>
              <h2 className="font-cataro font-extrabold italic text-3xl sm:text-4xl uppercase mt-1">
                Modelador 3D de Bolsos
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {MODELOS_3D_BOLSOS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => seleccionarModelo3D(m)}
                  className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition ${
                    modelo3D.id === m.id
                      ? 'bg-white text-black'
                      : 'bg-[#1A1A1A] text-white border border-white/20 hover:border-white/50'
                  }`}
                >
                  {m.nombre}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8">
              <Viewer3D
                modelo={modelo3D}
                cuerina={cuerina}
                herraje={herraje}
                tache={tache}
                fotoFallback={fotoActual3D}
              />
            </div>

            <div className="lg:col-span-4">
              <CotizadorPanel
                modelo3D={modelo3D}
                cuerina={cuerina}
                setCuerina={setCuerina}
                herraje={herraje}
                setHerraje={setHerraje}
                tache={tache}
                setTache={setTache}
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-black text-neutral-400 text-xs py-6 px-4 border-t border-white/10">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <span>Términos y ayuda · Política de privacidad</span>
          <span className="text-white font-semibold">CATARO · Diseñado con Canva + 3D</span>
        </div>
      </footer>
    </div>
  )
}