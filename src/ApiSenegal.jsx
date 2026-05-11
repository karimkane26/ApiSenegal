import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "Accueil", href: "#accueil" },
  { label: "Partenaires", href: "#partenaires" },
  { label: "À propos", href: "#about" },
  { label: "Climat et Inclusion", href: "#climat" },
  { label: "Actualités", href: "#actualites" },
  { label: "Médiathèque", href: "#mediatheque" },
];

const SERVICES = [
  {
    icon: "🪣",
    title: "Installation de Ruchers",
    desc: "Nous vous accompagnons dans la création et l'installation de vos ruchers selon les meilleures pratiques.",
  },
  {
    icon: "💡",
    title: "Conseil et Expertise",
    desc: "Bénéficiez de notre expertise pour optimiser votre production et améliorer la qualité de vos produits.",
  },
  {
    icon: "🤝",
    title: "Partenariats",
    desc: "Développons ensemble des projets d'apiculture durable pour renforcer la filière au Sénégal.",
  },
  {
    icon: "🎓",
    title: "Formation",
    desc: "Nous vous accompagnons dans la création et l'installation de vos ruchers selon les meilleures pratiques.",
  },
  {
    icon: "🌿",
    title: "Vente Agricoles",
    desc: "Bénéficiez de notre expertise pour optimiser votre production et améliorer la qualité de vos produits.",
  },
  {
    icon: "🐝",
    title: "SOS Abeilles",
    desc: "Développons ensemble des projets d'apiculture durable pour renforcer la filière au Sénégal.",
  },
];

const MISSIONS = [
  { icon: "📣", label: "Sensibiliser les populations" },
  { icon: "🌱", label: "Préservation de la biodiversité" },
  { icon: "💰", label: "Créer des revenus durables" },
  { icon: "🌍", label: "Lutter contre le changement climatique" },
];

const HERO_SLIDES = [
  {
    heading: "Bienvenue chez ApiSénégal",
    sub: "La première chaîne de savoir apicole au Sénégal",
    body: "Apisénégal, une initiative dédiée à la promotion de l'apiculture durable en tant qu'outil clé pour la préservation de la biodiversité et des écosystèmes.",
    bg: "from-amber-900/80 via-amber-800/60 to-green-900/70",
  },
  {
    heading: "L'Excellence du Miel Sénégalais",
    sub: "De la ruche à votre table",
    body: "Découvrez la richesse et l'authenticité de l'apiculture traditionnelle sénégalaise. Notre miel pur est récolté avec soin par des apiculteurs passionnés, dans le respect de la nature.",
    bg: "from-green-900/80 via-green-800/60 to-amber-900/70",
  },
];

function HoneycombBg() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-10"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="hex"
          x="0"
          y="0"
          width="56"
          height="48"
          patternUnits="userSpaceOnUse"
        >
          <polygon
            points="28,4 52,16 52,40 28,52 4,40 4,16"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="1.2"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hex)" />
    </svg>
  );
}

export default function ApiSenegal() {
  const [slide, setSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const current = HERO_SLIDES[slide];

  return (
    <div className="font-sans text-gray-900 bg-amber-50 min-h-screen">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=DM+Sans:wght@300;400;500&display=swap');
        .font-display { font-family: 'Cormorant Garamond', serif; }
        .font-body { font-family: 'DM Sans', sans-serif; }
        .hero-bg {
          background-image: url('https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=1600&q=80');
          background-size: cover;
          background-position: center;
        }
        .about-bg {
          background-image: url('https://images.unsplash.com/photo-1592500595927-dbd3e7e47c9e?w=800&q=80');
          background-size: cover;
          background-position: center;
        }
        .slide-enter { animation: fadeSlide 0.8s ease forwards; }
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .service-card:hover { transform: translateY(-6px); box-shadow: 0 16px 40px rgba(180,117,23,0.18); }
        .service-card { transition: all 0.3s ease; }
      `}</style>

      {/* NAVBAR */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-body ${
          scrolled
            ? "bg-white/95 backdrop-blur shadow-md py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#accueil" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center text-xl shadow">
              🐝
            </div>
            <span
              className={`font-display text-xl font-bold tracking-wide ${
                scrolled ? "text-amber-800" : "text-white"
              }`}
            >
              ApiSénégal
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className={`text-sm font-medium hover:text-amber-500 transition-colors ${
                    scrolled ? "text-gray-700" : "text-white/90"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA + Burger */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center px-5 py-2 rounded-full bg-amber-500 hover:bg-amber-400 text-white text-sm font-medium transition-all shadow-lg hover:shadow-amber-300/40"
            >
              Contactez-Nous
            </a>
            <button
              className={`lg:hidden p-2 rounded ${
                scrolled ? "text-amber-800" : "text-white"
              }`}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden bg-white/98 backdrop-blur border-t border-amber-100 px-6 py-4">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="block py-2 text-gray-700 hover:text-amber-600 text-sm font-medium"
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-3 inline-block px-5 py-2 bg-amber-500 text-white rounded-full text-sm"
            >
              Contactez-Nous
            </a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="accueil" className="relative hero-bg min-h-screen flex items-center">
        <div className={`absolute inset-0 bg-gradient-to-br ${current.bg} transition-all duration-1000`} />
        <HoneycombBg />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 font-body">
          <div key={slide} className="slide-enter max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-medium px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm">
              🐝 Apiculture durable au Sénégal
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-white leading-tight mb-3">
              {current.heading}
            </h1>
            <p className="font-display text-2xl md:text-3xl text-amber-300 italic mb-6">
              {current.sub}
            </p>
            <p className="text-white/80 text-lg leading-relaxed max-w-2xl mb-10">
              {current.body}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#mediatheque"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-amber-500 hover:bg-amber-400 text-white rounded-full font-medium transition-all shadow-xl hover:shadow-amber-400/40 hover:scale-105"
              >
                🎬 Découvrez nos vidéos
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-full font-medium backdrop-blur-sm transition-all"
              >
                🌿 Apiculture durable
              </a>
            </div>
          </div>

          {/* Slide dots */}
          <div className="absolute bottom-10 left-6 flex gap-3">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlide(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === slide ? "bg-amber-400 w-8" : "bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 right-10 text-white/50 text-xs flex flex-col items-center gap-2">
          <div className="w-px h-12 bg-white/30 animate-pulse" />
          <span className="rotate-90 text-[10px] tracking-widest">SCROLL</span>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="relative py-24 bg-white overflow-hidden font-body">
        <div className="absolute top-0 left-0 w-96 h-96 bg-amber-50 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-60" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block text-amber-500 text-sm font-medium tracking-widest uppercase mb-3">
              Ce que nous faisons
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Nos Services Professionnels
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Forts de notre expérience, nous proposons une gamme complète de services pour développer l'apiculture moderne au Sénégal et en Afrique de l'Ouest.
            </p>
            <div className="mt-4 mx-auto w-20 h-1 bg-amber-400 rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((s) => (
              <div
                key={s.title}
                className="service-card bg-amber-50 border border-amber-100 rounded-3xl p-8 cursor-pointer group hover:bg-amber-500"
              >
                <div className="text-5xl mb-5">{s.icon}</div>
                <h3 className="font-display text-xl font-bold text-gray-900 group-hover:text-white mb-3">
                  {s.title}
                </h3>
                <p className="text-gray-500 group-hover:text-amber-100 text-sm leading-relaxed">
                  {s.desc}
                </p>
                <div className="mt-6 inline-flex items-center gap-2 text-amber-500 group-hover:text-white text-sm font-medium">
                  En savoir plus
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 bg-amber-50 font-body">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="relative">
              <div className="about-bg rounded-3xl overflow-hidden h-96 lg:h-[520px] shadow-2xl" />
              <div className="absolute -bottom-6 -right-6 bg-amber-500 rounded-3xl p-6 shadow-xl text-white text-center hidden md:block">
                <div className="font-display text-5xl font-bold">2025</div>
                <div className="text-amber-100 text-sm mt-1">Fondée en</div>
              </div>
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-green-800 rounded-full flex items-center justify-center text-4xl shadow-lg">
                🍯
              </div>
            </div>

            {/* Content */}
            <div>
              <span className="inline-block text-amber-500 text-sm font-medium tracking-widest uppercase mb-3">
                Notre histoire
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
                Qui Sommes Nous
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                Fondée en 2025, <strong className="text-amber-700">Apisenegal</strong> est née de la passion pour l'apiculture et du désir de valoriser le savoir-faire unique des apiculteurs sénégalais. Nous allions traditions ancestrales et innovations modernes pour produire un miel authentique.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Notre mission est double : offrir aux consommateurs un produit naturel d'exception, et accompagner les apiculteurs à travers des formations, un appui technique et la création de partenariats durables.
              </p>

              <blockquote className="border-l-4 border-amber-400 pl-5 italic text-amber-800 font-display text-xl mb-8">
                "Chaque ruche raconte une histoire de passion, de savoir-faire et d'engagement."
              </blockquote>

              <div className="flex flex-wrap gap-4">
                <div className="bg-white border border-amber-200 rounded-2xl px-5 py-3 text-center shadow-sm">
                  <div className="font-display text-3xl font-bold text-amber-600">100%</div>
                  <div className="text-xs text-gray-500 mt-1">Miel naturel</div>
                </div>
                <div className="bg-white border border-amber-200 rounded-2xl px-5 py-3 text-center shadow-sm">
                  <div className="font-display text-3xl font-bold text-green-700">6+</div>
                  <div className="text-xs text-gray-500 mt-1">Services offerts</div>
                </div>
                <div className="bg-white border border-amber-200 rounded-2xl px-5 py-3 text-center shadow-sm">
                  <div className="font-display text-3xl font-bold text-amber-600">🇸🇳</div>
                  <div className="text-xs text-gray-500 mt-1">Sénégal & AO</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="relative py-24 bg-green-900 text-white overflow-hidden font-body">
        <div className="absolute inset-0 opacity-10">
          <HoneycombBg />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <span className="inline-block text-amber-400 text-sm font-medium tracking-widest uppercase mb-3">
            Nos engagements
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Notre Mission
          </h2>
          <p className="text-green-200 text-lg mb-16 max-w-xl mx-auto">
            Ensemble, faisons de l'apiculture un moteur de développement durable.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MISSIONS.map((m) => (
              <div
                key={m.label}
                className="bg-white/10 backdrop-blur border border-white/20 rounded-3xl p-8 hover:bg-white/20 transition-all group"
              >
                <div className="text-5xl mb-4">{m.icon}</div>
                <p className="text-white font-medium leading-snug">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-amber-500 font-body">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="text-5xl mb-6">📢</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Rejoignez notre communauté engagée !
          </h2>
          <p className="text-amber-100 text-lg mb-10 max-w-2xl mx-auto">
            Recevez nos conseils, participez aux ateliers et échangez avec d'autres apiculteurs à travers le Sénégal.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-amber-600 rounded-full font-semibold text-lg hover:bg-amber-50 transition-all shadow-xl hover:scale-105"
          >
            Je rejoins maintenant 🐝
          </a>

          <div className="mt-12 flex justify-center gap-5">
            {["Facebook", "Twitter", "YouTube", "LinkedIn"].map((s) => (
              <a
                key={s}
                href="#"
                className="w-11 h-11 bg-white/20 hover:bg-white/30 border border-white/30 rounded-full flex items-center justify-center text-white text-sm transition-all"
              >
                {s[0]}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="bg-gray-950 text-gray-400 font-body">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center text-xl">🐝</div>
              <span className="font-display text-xl font-bold text-white">ApiSénégal</span>
            </div>
            <p className="text-sm leading-relaxed text-gray-500">
              Une initiative entrepreneuriale portée par Amy Ndiaye, apicultrice passionnée et engagée, pour promouvoir et professionnaliser l'apiculture au Sénégal.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-white font-semibold mb-5 font-display text-lg">Navigation</h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm hover:text-amber-400 transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-5 font-display text-lg">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <span className="text-amber-500">✉</span> Contact@apisenegal.sn
              </li>
              <li className="flex items-center gap-3">
                <span className="text-amber-500">📍</span> Kaolack, Sénégal
              </li>
              <li className="flex items-center gap-3">
                <span className="text-amber-500">📞</span> +221 71 053 8504
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 px-6 py-5 text-center text-xs text-gray-600">
          © 2025 ApiSénégal. Tous droits réservés. — Ensemble, faisons de l'apiculture un moteur de développement durable.
        </div>
      </footer>
    </div>
  );
}
