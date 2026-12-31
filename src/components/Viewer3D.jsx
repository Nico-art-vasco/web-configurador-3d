import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

function crearTexturaEscamasReptil() {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#383838'
  ctx.fillRect(0, 0, 512, 512)

  const rows = 16
  const cols = 14
  const cellW = 512 / cols
  const cellH = 512 / rows

  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      const offsetX = r % 2 === 0 ? 0 : cellW * 0.5
      const cx = c * cellW + offsetX
      const cy = r * cellH

      const grad = ctx.createRadialGradient(cx, cy - cellH * 0.1, 2, cx, cy, cellW * 0.55)
      grad.addColorStop(0, '#FFFFFF')
      grad.addColorStop(0.72, '#8F8F8F')
      grad.addColorStop(1, '#181818')

      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.ellipse(cx, cy, cellW * 0.48, cellH * 0.58, 0, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(6, 6)
  texture.needsUpdate = true
  return texture
}

export default function Viewer3D({ modelo, cuerina, herraje, tache, fotoFallback }) {
  const mountRef = useRef(null)
  const meshesRef = useRef([])
  const escamasTexRef = useRef(null)
  const [estadoCarga, setEstadoCarga] = useState('cargando')

  const modelUrl = modelo?.modelo_glb || '/models/bolso-mvp.glb'
  const esReptil = modelo?.id === 'bolso-reptil-puas'

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    setEstadoCarga('cargando')

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#141414')

    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    )
    camera.position.set(0, 0.25, 3.7)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false })
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.25
    container.innerHTML = ''
    container.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.minDistance = 1.7
    controls.maxDistance = 6.2

    scene.add(new THREE.AmbientLight(0xffffff, 0.75))

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4)
    keyLight.position.set(3, 5, 4)
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0xf3efe8, 1.15)
    fillLight.position.set(-4, 2, 2)
    scene.add(fillLight)

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.65)
    rimLight.position.set(0, 3, -4)
    scene.add(rimLight)

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(2.5, 48),
      new THREE.MeshStandardMaterial({ color: '#242424', roughness: 0.9 })
    )
    floor.rotation.x = -Math.PI / 2
    floor.position.y = -1.18
    scene.add(floor)

    const modelGroup = new THREE.Group()
    scene.add(modelGroup)

    const loader = new GLTFLoader()
    loader.load(
      modelUrl,
      (gltf) => {
        meshesRef.current = []
        const model = gltf.scene
        const box = new THREE.Box3().setFromObject(model)
        const size = new THREE.Vector3()
        const center = new THREE.Vector3()
        box.getSize(size)
        box.getCenter(center)

        const maxDim = Math.max(size.x, size.y, size.z) || 1
        const scale = 2.05 / maxDim
        model.scale.setScalar(scale)
        model.position.sub(center.multiplyScalar(scale))

        model.traverse((child) => {
          if (child.isMesh) {
            const nombreLower = (child.name || '').toLowerCase()
            const esPeloVaca =
              nombreLower.includes('pelo') ||
              nombreLower.includes('cow_hair') ||
              nombreLower.includes('vaca')
            const esHerraje =
              nombreLower.includes('herraje') ||
              nombreLower.includes('argolla') ||
              nombreLower.includes('ojal')
            const esTache = nombreLower.includes('tache') || nombreLower.includes('pua')

            if (esPeloVaca) {
              child.userData.partType = 'pelo_vaca'
              meshesRef.current.push(child)
              return
            }

            child.material = new THREE.MeshStandardMaterial({
              color: new THREE.Color(
                esHerraje || esTache
                  ? herraje?.hex || '#D8DCE3'
                  : cuerina?.hex || '#141414'
              ),
              roughness:
                esHerraje || esTache
                  ? herraje?.roughness ?? 0.18
                  : cuerina?.roughness ?? 0.48,
              metalness:
                esHerraje || esTache
                  ? herraje?.metalness ?? 0.94
                  : cuerina?.metalness ?? 0.12,
            })

            child.userData.partType = esTache ? 'tache' : esHerraje ? 'herraje' : 'cuerina'
            meshesRef.current.push(child)
          }
        })

        modelGroup.add(model)
        setEstadoCarga('listo')
      },
      undefined,
      () => {
        setEstadoCarga('fallback')
      }
    )

    let animId
    const animate = () => {
      animId = requestAnimationFrame(animate)
      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    const handleResize = () => {
      if (!container) return
      camera.aspect = container.clientWidth / container.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(container.clientWidth, container.clientHeight)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', handleResize)
      controls.dispose()
      renderer.dispose()
    }
  }, [modelUrl])

  useEffect(() => {
    if (!escamasTexRef.current) {
      escamasTexRef.current = crearTexturaEscamasReptil()
    }
    const texEscamas = escamasTexRef.current

    meshesRef.current.forEach((mesh) => {
      const tipo = mesh.userData?.partType
      if (!mesh.material || tipo === 'pelo_vaca') return

      if (tipo === 'tache') {
        const mostrarPeluche = modelo?.permite_peluche !== false && tache?.visible === true
        mesh.visible = mostrarPeluche
        mesh.material.color.set(herraje?.hex || '#D8DCE3')
        mesh.material.metalness = herraje?.metalness ?? 0.94
        mesh.material.roughness = herraje?.roughness ?? 0.18
      } else if (tipo === 'herraje') {
        mesh.material.color.set(herraje?.hex || '#D8DCE3')
        mesh.material.metalness = herraje?.metalness ?? 0.94
        mesh.material.roughness = herraje?.roughness ?? 0.18
      } else if (modelo?.permite_color_cuerina !== false) {
        mesh.material.color.set(cuerina?.hex || '#141414')
        mesh.material.metalness = cuerina?.metalness ?? 0.12
        mesh.material.roughness = cuerina?.roughness ?? 0.48
        mesh.material.bumpMap = esReptil ? texEscamas : null
        mesh.material.bumpScale = esReptil ? 0.035 : 0
        mesh.material.needsUpdate = true
      }
    })
  }, [cuerina, herraje, tache, esReptil, modelo])

  return (
    <div className="relative w-full h-[420px] lg:h-[490px] rounded-[24px] overflow-hidden bg-[#141414] border border-white/15">
      <div ref={mountRef} className={estadoCarga === 'fallback' ? 'hidden' : 'w-full h-full'} />

      {estadoCarga === 'cargando' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#141414]/90 text-white text-xs tracking-widest uppercase gap-2">
          <span className="h-5 w-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
          Cargando bolso 3D...
        </div>
      )}

      {estadoCarga === 'fallback' && (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white bg-[#141414]">
          {fotoFallback ? (
            <img
              src={fotoFallback}
              alt={modelo?.nombre || 'Bolso 3D'}
              className="max-h-64 object-contain rounded-xl mb-4"
            />
          ) : null}
          <p className="text-xs uppercase tracking-widest text-neutral-300">
            Archivo {modelUrl} pendiente en public/models/
          </p>
        </div>
      )}

      <div className="absolute bottom-3 left-3 bg-black/75 backdrop-blur px-3 py-1.5 rounded-full text-[11px] text-neutral-200 pointer-events-none">
        Arrastra para rotar 360° · Rueda para zoom
      </div>
    </div>
  )
}