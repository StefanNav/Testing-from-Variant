import { useEffect, useRef } from 'react'

const MAGNIFIER_SIZE = 80
const SCALE = 2

export default function CustomCursor() {
  const dotRef = useRef(null)
  const circleRef = useRef(null)
  const canvasRef = useRef(null)
  const posRef = useRef({ x: 0, y: 0 })
  const hoveredRef = useRef(false)
  const rafRef = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    const circle = circleRef.current
    const magnifierCanvas = canvasRef.current
    if (!dot || !circle || !magnifierCanvas) return

    const dpr = window.devicePixelRatio || 1
    magnifierCanvas.width = MAGNIFIER_SIZE * dpr
    magnifierCanvas.height = MAGNIFIER_SIZE * dpr
    const ctx = magnifierCanvas.getContext('2d')
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'

    const drawMagnifier = () => {
      rafRef.current = requestAnimationFrame(drawMagnifier)

      if (!hoveredRef.current) return

      const sourceCanvas = document.querySelector('#webgl-container canvas')
      const containerEl = document.getElementById('webgl-container')
      if (!sourceCanvas || !containerEl) return

      const { x, y } = posRef.current
      const rect = containerEl.getBoundingClientRect()

      const canvasX = (x - rect.left) * dpr
      const canvasY = (y - rect.top) * dpr
      const sampleSize = (MAGNIFIER_SIZE / SCALE) * dpr

      ctx.clearRect(0, 0, magnifierCanvas.width, magnifierCanvas.height)
      ctx.save()
      ctx.beginPath()
      ctx.arc(
        magnifierCanvas.width / 2,
        magnifierCanvas.height / 2,
        magnifierCanvas.width / 2,
        0,
        Math.PI * 2
      )
      ctx.clip()

      try {
        ctx.drawImage(
          sourceCanvas,
          canvasX - sampleSize / 2,
          canvasY - sampleSize / 2,
          sampleSize,
          sampleSize,
          0,
          0,
          magnifierCanvas.width,
          magnifierCanvas.height
        )
      } catch (e) {
        // source canvas may not be ready
      }

      ctx.restore()
    }

    rafRef.current = requestAnimationFrame(drawMagnifier)

    const onMouseMove = (e) => {
      const { clientX: x, clientY: y } = e
      posRef.current = { x, y }
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
      setTimeout(() => {
        circle.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
      }, 80)
    }

    const onEnter = () => {
      circle.classList.add('hovered')
      hoveredRef.current = true
    }
    const onLeave = () => {
      circle.classList.remove('hovered')
      hoveredRef.current = false
    }

    document.addEventListener('mousemove', onMouseMove)

    const attachLinkListeners = () => {
      const links = document.querySelectorAll('a, button, .nav-link')
      links.forEach((el) => {
        el.addEventListener('mouseenter', onEnter)
        el.addEventListener('mouseleave', onLeave)
      })
      return links
    }

    const links = attachLinkListeners()
    const observer = new MutationObserver(() => attachLinkListeners())
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      cancelAnimationFrame(rafRef.current)
      document.removeEventListener('mousemove', onMouseMove)
      links.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
      })
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={circleRef} className="cursor-circle">
        <canvas ref={canvasRef} className="magnifier-canvas" />
      </div>
    </>
  )
}
