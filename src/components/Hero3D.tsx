import { useEffect, useRef } from 'react'

// Lightweight interactive 3D hero: wireframe torus knot with orbiting particles.
// Three.js is lazy-loaded, pauses off-screen, respects reduced motion.
export default function Hero3D() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return
    let disposed = false
    let cleanup = () => {}

    import('three').then((THREE) => {
      if (disposed || !mountRef.current) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const width = mount.clientWidth
      const height = mount.clientHeight

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setSize(width, height)
      mount.appendChild(renderer.domElement)

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100)
      camera.position.z = 7

      const knot = new THREE.Mesh(
        new THREE.TorusKnotGeometry(1.55, 0.45, 180, 24),
        new THREE.MeshStandardMaterial({ color: 0x1c1917, wireframe: true, transparent: true, opacity: 0.55 })
      )
      scene.add(knot)

      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.85, 1),
        new THREE.MeshStandardMaterial({ color: 0xd97706, flatShading: true, roughness: 0.35, metalness: 0.15 })
      )
      scene.add(core)

      const particleCount = 420
      const positions = new Float32Array(particleCount * 3)
      for (let i = 0; i < particleCount; i++) {
        const r = 2.6 + Math.random() * 1.6
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
        positions[i * 3 + 2] = r * Math.cos(phi)
      }
      const particleGeo = new THREE.BufferGeometry()
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      const particles = new THREE.Points(
        particleGeo,
        new THREE.PointsMaterial({ color: 0xb45309, size: 0.035, transparent: true, opacity: 0.8 })
      )
      scene.add(particles)

      scene.add(new THREE.AmbientLight(0xffffff, 0.9))
      const key = new THREE.DirectionalLight(0xffffff, 2.2)
      key.position.set(4, 5, 6)
      scene.add(key)
      const rim = new THREE.PointLight(0xf59e0b, 18)
      rim.position.set(-5, -3, 3)
      scene.add(rim)

      let targetX = 0
      let targetY = 0
      const onPointer = (e: PointerEvent) => {
        const rect = mount.getBoundingClientRect()
        targetY = ((e.clientX - rect.left) / rect.width - 0.5) * 1.1
        targetX = ((e.clientY - rect.top) / rect.height - 0.5) * 0.8
      }
      mount.addEventListener('pointermove', onPointer)

      let visible = true
      const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting }, { threshold: 0.05 })
      observer.observe(mount)

      const onResize = () => {
        const w = mount.clientWidth
        const h = mount.clientHeight
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer.setSize(w, h)
      }
      window.addEventListener('resize', onResize)

      let raf = 0
      const clock = new THREE.Clock()
      const tick = () => {
        raf = requestAnimationFrame(tick)
        if (!visible) return
        const t = clock.getElapsedTime()
        const speed = reduced ? 0 : 1
        knot.rotation.x += 0.0035 * speed
        knot.rotation.y += 0.005 * speed
        core.rotation.y -= 0.008 * speed
        core.rotation.x += 0.004 * speed
        core.position.y = Math.sin(t * 1.4) * 0.12 * speed
        particles.rotation.y += 0.0016 * speed
        scene.rotation.x += (targetX - scene.rotation.x) * 0.05
        scene.rotation.y += (targetY - scene.rotation.y) * 0.05
        renderer.render(scene, camera)
      }
      tick()

      cleanup = () => {
        cancelAnimationFrame(raf)
        observer.disconnect()
        window.removeEventListener('resize', onResize)
        mount.removeEventListener('pointermove', onPointer)
        scene.traverse((obj) => {
          const mesh = obj as { geometry?: { dispose: () => void }; material?: { dispose: () => void } }
          mesh.geometry?.dispose()
          mesh.material?.dispose()
        })
        renderer.dispose()
        mount.removeChild(renderer.domElement)
      }
    })

    return () => { disposed = true; cleanup() }
  }, [])

  return (
    <div
      ref={mountRef}
      role="img"
      aria-label="Interactive 3D shape. Move your pointer over it to tilt the scene."
      className="h-[320px] w-full cursor-grab touch-pan-y sm:h-[400px]"
    />
  )
}
