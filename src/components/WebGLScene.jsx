import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

export default function WebGLScene() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0xffffff, 0.02)

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    )
    camera.position.set(0, 0, 8)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true })
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    container.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.03
    controls.enableZoom = false
    controls.autoRotate = true
    controls.autoRotateSpeed = 1.5
    controls.maxPolarAngle = Math.PI / 1.5
    controls.minPolarAngle = Math.PI / 3

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8)
    scene.add(ambientLight)

    const mainSpot = new THREE.SpotLight(0xffffff, 18)
    mainSpot.position.set(5, 5, 5)
    mainSpot.angle = 0.4
    mainSpot.penumbra = 0.3
    mainSpot.castShadow = true
    mainSpot.shadow.bias = -0.0001
    scene.add(mainSpot)

    const cyanLight = new THREE.PointLight(0x00d4ff, 12)
    cyanLight.position.set(-5, 0, 2)
    scene.add(cyanLight)

    const purpleLight = new THREE.PointLight(0xa855f7, 8)
    purpleLight.position.set(3, -3, -2)
    scene.add(purpleLight)

    const pinkLight = new THREE.DirectionalLight(0xe040fb, 5)
    pinkLight.position.set(0, 5, -5)
    scene.add(pinkLight)

    const heroGroup = new THREE.Group()
    scene.add(heroGroup)

    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xeeffff,
      metalness: 0.15,
      roughness: 0.05,
      transmission: 0.92,
      thickness: 1.5,
      ior: 1.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      iridescence: 1.0,
      iridescenceIOR: 1.5,
      iridescenceThicknessRange: [200, 600],
    })

    const cyanMaterial = new THREE.MeshStandardMaterial({
      color: 0x00d4ff,
      metalness: 0.7,
      roughness: 0.2,
      emissive: 0x003344,
      emissiveIntensity: 0.3,
    })

    const purpleMaterial = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      metalness: 0.7,
      roughness: 0.2,
      emissive: 0x220044,
      emissiveIntensity: 0.3,
    })

    const pinkMaterial = new THREE.MeshStandardMaterial({
      color: 0xe040fb,
      metalness: 0.7,
      roughness: 0.2,
      emissive: 0x330022,
      emissiveIntensity: 0.3,
    })

    const holographicMaterials = [cyanMaterial, purpleMaterial, pinkMaterial]

    const geometry = new THREE.TorusKnotGeometry(1.2, 0.3, 150, 20, 2, 3)
    const mainMesh = new THREE.Mesh(geometry, glassMaterial)
    mainMesh.castShadow = true
    mainMesh.receiveShadow = true
    heroGroup.add(mainMesh)

    const ringGeo = new THREE.TorusGeometry(2.5, 0.02, 16, 100)
    const ring1 = new THREE.Mesh(ringGeo, cyanMaterial)
    ring1.rotation.x = Math.PI / 1.8
    heroGroup.add(ring1)

    const ring2 = new THREE.Mesh(ringGeo, purpleMaterial)
    ring2.rotation.x = Math.PI / 2.2
    ring2.rotation.y = Math.PI / 4
    ring2.scale.set(0.8, 0.8, 0.8)
    heroGroup.add(ring2)

    const particleGeo = new THREE.IcosahedronGeometry(0.05, 0)
    for (let i = 0; i < 30; i++) {
      const mat = holographicMaterials[i % holographicMaterials.length]
      const particle = new THREE.Mesh(particleGeo, mat)
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 2 - 1)
      const radius = 2 + Math.random() * 2

      particle.position.set(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi)
      )

      particle.userData = {
        angle: theta,
        radius,
        speed: 0.005 + Math.random() * 0.01,
        yOffset: Math.random() * Math.PI,
      }

      heroGroup.add(particle)
    }

    let mouseX = 0
    let mouseY = 0
    const halfX = window.innerWidth / 2
    const halfY = window.innerHeight / 2

    const onMouseMove = (event) => {
      mouseX = (event.clientX - halfX) * 0.0005
      mouseY = (event.clientY - halfY) * 0.0005
    }
    document.addEventListener('mousemove', onMouseMove)

    const clock = new THREE.Clock()
    let animationId

    function animate() {
      animationId = requestAnimationFrame(animate)
      const time = clock.getElapsedTime()
      controls.update()

      heroGroup.rotation.y += (mouseX - heroGroup.rotation.y) * 0.05
      heroGroup.rotation.x += (mouseY - heroGroup.rotation.x) * 0.05

      mainMesh.rotation.z = Math.sin(time * 0.2) * 0.1

      ring1.rotation.z += 0.002
      ring2.rotation.z -= 0.003

      cyanLight.position.x = Math.sin(time * 0.5) * 5
      cyanLight.position.z = Math.cos(time * 0.5) * 5
      purpleLight.position.x = Math.cos(time * 0.3) * 4
      purpleLight.position.z = Math.sin(time * 0.3) * 4

      heroGroup.children.forEach((child) => {
        if (child.userData.speed) {
          child.userData.angle += child.userData.speed
          child.position.x = child.userData.radius * Math.cos(child.userData.angle)
          child.position.z = child.userData.radius * Math.sin(child.userData.angle)
          child.position.y += Math.sin(time + child.userData.yOffset) * 0.002
          child.rotation.x += 0.02
          child.rotation.y += 0.02
        }
      })

      renderer.render(scene, camera)
    }

    animate()

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animationId)
      document.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      controls.dispose()
      renderer.dispose()
      container.removeChild(renderer.domElement)
    }
  }, [])

  return <div id="webgl-container" ref={containerRef} />
}
