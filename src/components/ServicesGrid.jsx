const services = [
  {
    title: 'Studio',
    description:
      'We design, build, and ship your product \u2014 from first idea to fundraise-ready.',
    link: 'Build with us',
  },
  {
    title: 'Incubator',
    description:
      "Our own companies, built in-house. Where we push what\u2019s technically possible.",
    link: "See what we\u2019re building",
  },
  {
    title: 'Capital',
    description:
      "We invest in early-stage software and take on the technical risk others won\u2019t.",
    link: 'Pitch us',
  },
]

export default function ServicesGrid() {
  return (
    <div
      className="pointer-events-auto w-full fade-up pb-2"
      style={{ animationDelay: '0.6s' }}
    >
      <div className="grid grid-cols-3 gap-8">
        {services.map((service) => (
          <h3 key={service.title} className="font-sans font-black text-xl" style={{ paddingBottom: '10px' }}>
            {service.title}
          </h3>
        ))}
      </div>

      <div className="border-t border-obsidian/40" />

      <div className="grid grid-cols-3 gap-8" style={{ paddingTop: '24px', paddingBottom: '28px' }}>
        {services.map((service) => (
          <p key={service.title} className="font-display italic text-lg font-semibold text-obsidian/70 leading-relaxed">
            {service.description}
          </p>
        ))}
      </div>

      <div className="border-t border-obsidian/40" />

      <div className="grid grid-cols-3 gap-8" style={{ paddingTop: '24px' }}>
        {services.map((service) => (
          <a
            key={service.title}
            href="#"
            className="nav-link inline-flex items-center gap-1.5 font-sans font-bold text-sm text-obsidian hover:text-accent-purple transition-colors whitespace-nowrap"
          >
            {service.link}
            <span>&rarr;</span>
          </a>
        ))}
      </div>
    </div>
  )
}
