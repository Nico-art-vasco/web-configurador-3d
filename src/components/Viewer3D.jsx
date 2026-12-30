import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

export default function Viewer3D({ producto, cuerina, herraje, tache }) {
  const mountRef = useRef(null)
  const meshesRef = useRef([])
  const modelGroupRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#F7F4EF')

    const camera = new THREE.PerspectiveCamera(
      38,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    )
    camera.position.set(0, 0.3, 3.8)

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    container.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.minDistance = 1.8
    controls.maxDistance = 6.5

    // Iluminación de estudio para que el cuero negro muestre arrugas y relieve
    scene.add(new THREE.AmbientLight(0xffffff, 0.65))

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0)
    keyLight.position.set(3, 5, 4)
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0xf5efe6, 0.9)
    fillLight.position.set(-4, 2, 2)
    scene.add(fillLight)

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.3)
    rimLight.position.set(0, 3, -4)
    scene.add(rimLight)

    // Suelo sutil
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(2.6, 48),
      new THREE.MeshStandardMaterial({ color: '#EAE4DA', roughness: 1 })
    )
    floor.rotation.x = -Math.PI / 2
    floor.position.y = -1.15
    scene.add(floor)

    const modelGroup = new THREE.Group()
    modelGroupRef.current = modelGroup
    scene.add(modelGroup)

    // Cargar el modelo .glb
    const loader = new GLTFLoader()
    const modelUrl = producto?.modelo_glb || '/models/bolso-mvp.glb'

    loader.load(
      modelUrl,
      (gltf) => {
        // Limpiar modelo previo si cambia de producto
        while (modelGroup.children.length > 0) {
          modelGroup.remove(modelGroup.children[0])
        }
        meshesRef.current = []

        const model = gltf.scene

        // Calcular tamaño y centrar automáticamente
        const box = new THREE.Box3().setFromObject(model)
        const size = new THREE.Vector3()
        const center = new THREE.Vector3()
        box.getSize(size)
        box.getCenter(center)

        const maxDim = Math.max(size.x, size.y, size.z)
        const scale = 2.0 / (maxDim || 1)
        model.scale.setScalar(scale)
        model.position.sub(center.multiplyScalar(scale))

        // Recorrer mallas y aplicar material tipo cuero
        model.traverse((child) => {
          if (child.isMesh) {
            child.material = new THREE.MeshStandardMaterial({
              color: new THREE.Color(cuerina?.hex || '#1A1A1A'),
              roughness: 0.48,
              metalness: 0.12,
            })
            child.castShadow = true
            child.receiveShadow = true
            meshesRef.current.push(child)
          }
        })

        modelGroup.add(model)
      },
      undefined,
      (error) => {
        console.error('Error cargando el modelo .glb:', error)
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
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [producto?.modelo_glb])

  // Actualizar color en vivo al cambiar de cuerina en el panel
  useEffect(() => {
    meshesRef.current.forEach((mesh) => {
      if (mesh.material && mesh.material.color) {
        mesh.material.color.set(cuerina?.hex || '#1A1A1A')
      }
    })
  }, [cuerina])

  return (
    <div className="relative w-full h-[400px] lg:h-full min-h-[400px] bg-[#F7F4EF]">
      <div ref={mountRef} className="w-full h-full" />
      <div className="absolute bottom-3 left-3 bg-white/85 backdrop-blur px-3 py-1.5 rounded-full text-[11px] text-stone-600 shadow-sm pointer-events-none">
        Arrastra para rotar 360° · Rueda para zoom
      </div>
    </div>
  )
}