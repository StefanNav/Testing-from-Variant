export default function HeroContent() {
  return (
    <div className="flex-1 flex flex-col justify-center">
      <p
        className="font-sans text-sm text-obsidian/70 mb-5 fade-up pointer-events-auto"
        style={{ animationDelay: '0.1s' }}
      >
        We build startups. We back them. Sometimes we become them.
      </p>
      <h1
        className="font-sans font-black leading-[1.08] tracking-tight max-w-[55%] fade-up"
        style={{
          fontSize: 'clamp(2rem, 5vw, 4.5rem)',
          animationDelay: '0.3s',
        }}
      >
        Your technical
        <br />
        co-founder.
      </h1>
    </div>
  )
}
