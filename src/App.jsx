import React, { useState } from 'react'
import catalogo from './data/catalogo.json'
import CatalogoCanva from './components/CatalogoCanva.jsx'
import Viewer3D from './components/Viewer3D.jsx'
import CotizadorPanel from './components/CotizadorPanel.jsx'

export default function App() {
  const [producto, setProducto] = useState(catalogo.productos[0])
  const [cuerina, setCuerina] = useState(catalogo.personalizacion.cuerinas[0])
  const [herraje, setHerraje] = useState(catalogo.personalizacion.herrajes[0])
  const [tache, setTache] = useState(catalogo.personalizacion.taches[0])

  return (
    <div
      className="min-h-screen w-full flex flex-col lg:flex-row"
      style={{ backgroundColor: catalogo.marca.colores.fondo }}
    >
      <CatalogoCanva
        marca={catalogo.marca}
        productos={catalogo.productos}
        productoActivo={producto}
        onSelect={setProducto}
      />

      <main className="flex-1 min-h-[380px]">
        <Viewer3D producto={producto} cuerina={cuerina} herraje={herraje} tache={tache} />
      </main>

      <CotizadorPanel
        marca={catalogo.marca}
        producto={producto}
        personalizacion={catalogo.personalizacion}
        cuerina={cuerina}
        herraje={herraje}
        tache={tache}
        onCuerina={setCuerina}
        onHerraje={setHerraje}
        onTache={setTache}
      />
    </div>
  )
}