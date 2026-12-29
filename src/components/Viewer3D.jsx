import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

export default function Viewer3D({ cuerina, herraje, tache }) {
  const mountRef = useRef(null)
  const materialsRef = useRef({})
  const studsRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#F7F4EF')

    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    )
    camera.position.set(0, 1.4, 4.2)

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.minDistance = 2.2
    controls.maxDistance = 7

    // Iluminación de estudio
    scene.add(new THREE.AmbientLight(0xffffff, 0.8))
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.2)
    keyLight.position.set(3, 5, 4)
    scene.add(keyLight)
    const rimLight = new THREE.DirectionalLight(0xfff1e0, 0.6)
    rimLight.position.set(-4, 2, -3)
    scene.add(rimLight)

    // Materiales dinámicos
    const matCuerina = new THREE.MeshStandardMaterial({
      color: cuerina.hex,
      roughness: 0.55,
      metalness: 0.05,
    })
    const matHerraje = new THREE.MeshStandardMaterial({
      color: herraje.hex,
      roughness: 0.25,
      metalness: herraje.metalness ?? 0.9,
    })
    materialsRef.current = { matCuerina, matHerraje }

    // Grupo principal del bolso de prueba
    const bag = new THREE.Group()

    const body = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.25, 0.65), matCuerina)
    bag.add(body)

    const flap = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.68, 0.08), matCuerina)
    flap.position.set(0, 0.28, 0.35)
    bag.add(flap)

    const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 0.1), matHerraje)
    clasp.position.set(0, 0.02, 0.4)
    bag.add(clasp)

    const strap = new THREE.Mesh(
      new THREE.TorusGeometry(0.68, 0.045, 16, 48, Math.PI),
      matCuerina
    )
    strap.position.set(0, 0.62, 0)
    bag.add(strap)

    // Anillos laterales (herrajes)
    const ringGeo = new THREE.TorusGeometry(0.09, 0.022, 12, 24)
    const leftRing = new THREE.Mesh(ringGeo, matHerraje)
    leftRing.position.set(-0.68, 0.62, 0)
    leftRing.rotation.y = Math.PI / 2
    bag.add(leftRing)

    const rightRing = leftRing.clone()
    rightRing.position.x = 0.68
    bag.add(rightRing)

    // Taches opcionales
    const studsGroup = new THREE.Group()
    const studGeo = new THREE.ConeGeometry(0.045, 0.07, 4)
    for (let i = -3; i <= 3; i++) {
      const stud = new THREE.Mesh(studGeo, matHerraje)
      stud.rotation.x = Math.PI / 2
      stud.position.set(i * 0.24, -0.02, 0.41)
      studsGroup.add(stud)
    }
    studsGroup.visible = Boolean(tache?.visible)
    studsRef.current = studsGroup
    bag.add(studsGroup)

    scene.add(bag)

    // Suelo sutil
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(3.2, 48),
      new THREE.MeshStandardMaterial({ color: '#EDE7DD', roughness: 1 })
    )
    floor.rotation.x = -Math.PI / 2
    floor.position.y = -0.66
    scene.add(floor)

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
  }, [])

  // Actualizar colores y taches en vivo sin recargar la escena
  useEffect(() => {
    const { matCuerina, matHerraje } = materialsRef.current
    if (matCuerina) matCuerina.color.set(cuerina.hex)
    if (matHerraje) {
      matHerraje.color.set(herraje.hex)
      matHerraje.metalness = herraje.metalness ?? 0.9
    }
    if (studsRef.current) {
      studsRef.current.visible = Boolean(tache?.visible)
    }
  }, [cuerina, herraje, tache])

  return (
    <div className="relative w-full h-[380px] lg:h-full min-h-[380px] bg-[#F7F4EF]">
      <div ref={mountRef} className="w-full h-full" />
      <div className="absolute bottom-3 left-3 bg-white/85 backdrop-blur px-3 py-1.5 rounded-full text-[11px] text-stone-600 shadow-sm pointer-events-none">
        Arrastra para rotar · Rueda para zoom
      </div>
    </div>
  )
}