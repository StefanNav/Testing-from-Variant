import CustomCursor from './components/CustomCursor'
import HeroContent from './components/HeroContent'
import ServicesGrid from './components/ServicesGrid'
import WebGLScene from './components/WebGLScene'
import logo from './assets/logo.png'

export default function App() {
  return (
    <div className="h-screen w-screen relative font-sans">
      <div className="ambient-bg" />
      <div className="absolute inset-0 z-10 pointer-events-none opacity-50 noise-overlay mix-blend-overlay" />

      <WebGLScene />
      <CustomCursor />

      <div
        className="relative z-20 h-full w-full flex flex-col justify-between pointer-events-none"
        style={{ padding: 'clamp(2rem, 4vw, 4rem) clamp(2rem, 5vw, 5rem)' }}
      >
        <img
          src={logo}
          alt="Scope Labs"
          className="absolute z-30 object-contain pointer-events-auto"
          style={{
            top: 'clamp(2rem, 4vw, 4rem)',
            left: 'clamp(2rem, 5vw, 5rem)',
            width: 'clamp(5rem, 8vw, 8rem)',
          }}
        />
        <HeroContent />
        <ServicesGrid />
      </div>
    </div>
  )
}
