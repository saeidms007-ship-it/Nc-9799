import { useEffect, useRef } from "react";

function useFadeUp(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add("visible"), delay);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function PhoneIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function MapPinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ClockIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

// ─── NAV ────────────────────────────────────────────────────────────────────
function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 nav-blur border-b border-white/5"
      style={{ background: "rgba(15,10,7,0.90)" }}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Nefelis Logo" style={{ height: 44, width: 44, objectFit: "contain" }} />
          <span className="font-display font-bold text-2xl tracking-wide" style={{ color: "#f5ead8" }}>
            Nefelis <span style={{ color: "#c8922a" }}>FFB</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm" style={{ color: "#8a7060" }}>
          <a href="#menu" className="hover:text-amber-400 transition-colors">Menü</a>
          <a href="#gallery" className="hover:text-amber-400 transition-colors">Galerie</a>
          <a href="#about" className="hover:text-amber-400 transition-colors">Über uns</a>
          <a href="#contact" className="hover:text-amber-400 transition-colors">Kontakt</a>
        </div>
        <div className="flex items-center gap-3">
          <a href="https://www.instagram.com/nefelis.ffb/" target="_blank" rel="noopener noreferrer"
            className="transition-opacity hover:opacity-70" style={{ color: "#c8922a" }} aria-label="Instagram">
            <InstagramIcon size={20} />
          </a>
          <a href="tel:081418911213"
            className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all hover:scale-105"
            style={{ background: "linear-gradient(135deg, #c8922a, #e8b54a)", color: "#0f0a07" }}>
            Anrufen
          </a>
        </div>
      </div>
    </nav>
  );
}

// ─── HERO ────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: "#0f0a07" }}>
      <div className="absolute inset-0 z-0">
        <img src="/real-counter.jpg" alt="Nefelis FFB Innenraum"
          className="w-full h-full object-cover" style={{ opacity: 0.22 }} />
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, #0f0a07 40%, rgba(15,10,7,0.55) 100%)" }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <img src="/logo.png" alt="Nefelis's Logo"
            style={{ height: 120, width: 120, objectFit: "contain", marginBottom: "1.5rem" }} />
          <p className="font-script text-2xl mb-3" style={{ color: "#c8922a" }}>
            Coffee 'n' More · Fürstenfeldbruck
          </p>
          <h1 className="font-display font-black leading-[1.05] mb-6"
            style={{ fontSize: "clamp(3.5rem, 8vw, 6.5rem)", color: "#f5ead8" }}>
            Dein Café.<br />
            <span className="gold-text italic">Dein Moment.</span>
          </h1>
          <p className="text-lg mb-5 leading-relaxed max-w-md" style={{ color: "#8a7060" }}>
            Handgemachter Kaffee, griechische Spezialitäten und hausgemachte Süßigkeiten —
            täglich bis 22 Uhr in Fürstenfeldbruck.
          </p>

          <div className="flex items-center gap-3 mb-8">
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map(i => <span key={i} className="star text-lg">★</span>)}
            </div>
            <span className="font-bold text-2xl" style={{ color: "#e8b54a" }}>4,9</span>
            <span className="text-sm" style={{ color: "#8a7060" }}>· 132 Google-Bewertungen</span>
          </div>

          <div className="flex flex-wrap gap-4">
            <a href="#menu"
              className="px-8 py-3 rounded-full font-semibold text-base transition-all hover:scale-105"
              style={{ background: "linear-gradient(135deg, #c8922a, #e8b54a)", color: "#0f0a07", boxShadow: "0 4px 24px rgba(200,146,42,0.35)" }}>
              Menü ansehen
            </a>
            <a href="https://www.instagram.com/nefelis.ffb/" target="_blank" rel="noopener noreferrer"
              className="px-8 py-3 rounded-full font-semibold text-base border flex items-center gap-2 transition-all hover:scale-105"
              style={{ borderColor: "#c8922a", color: "#c8922a" }}>
              <InstagramIcon size={16} />
              @nefelis.ffb
            </a>
          </div>
        </div>

        {/* Hero image */}
        <div className="relative flex items-center justify-center">
          <div className="absolute w-80 h-80 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(200,146,42,0.14) 0%, transparent 70%)" }} />
          <img src="/real-frappe-cup.jpg" alt="Nefeli's Signature Drink"
            className="relative z-10 rounded-2xl animate-float"
            style={{
              width: "min(360px, 85vw)",
              height: "min(480px, 62vw)",
              objectFit: "cover",
              boxShadow: "0 30px 80px rgba(0,0,0,0.75), 0 0 50px rgba(200,146,42,0.18)",
            }} />
          <div className="absolute -bottom-4 -left-4 z-20 px-5 py-3 rounded-2xl shadow-xl"
            style={{ background: "#231508", border: "1px solid rgba(200,146,42,0.3)" }}>
            <p className="font-script text-xl" style={{ color: "#c8922a" }}>Täglich geöffnet</p>
            <p className="text-sm font-semibold" style={{ color: "#f5ead8" }}>bis 22:00 Uhr</p>
          </div>
          <div className="absolute -top-4 -right-4 z-20 px-4 py-3 rounded-2xl shadow-xl text-center"
            style={{ background: "linear-gradient(135deg, #c8922a, #e8b54a)" }}>
            <p className="font-black text-xl leading-none" style={{ color: "#0f0a07" }}>ab 2,30€</p>
            <p className="text-xs font-bold mt-0.5" style={{ color: "rgba(15,10,7,0.7)" }}>faire Preise</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" style={{ display: "block" }}>
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="#1a1008" />
        </svg>
      </div>
    </section>
  );
}

// ─── PILLARS ─────────────────────────────────────────────────────────────────
function Pillars() {
  const ref = useFadeUp();
  return (
    <section style={{ background: "#1a1008", padding: "64px 0" }}>
      <div ref={ref} className="fade-up max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-center">
        {[
          { title: "Handgefertigter Kaffee", text: "Jede Tasse mit Sorgfalt zubereitet — von klassischem Espresso bis zum cremigen Freddo." },
          { title: "Griechische Küche", text: "Authentische Spezialitäten und Delikatessen, die man so in Bayern selten findet." },
          { title: "Gemütliche Atmosphäre", text: "Liebevoll eingerichtet — der perfekte Ort zum Chillen, Arbeiten oder Treffen." },
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center gap-4">
            <div className="w-10 h-0.5 rounded-full" style={{ background: "linear-gradient(90deg, #c8922a, #e8b54a)" }} />
            <h3 className="font-display font-bold text-lg" style={{ color: "#f5ead8" }}>{item.title}</h3>
            <p className="text-sm leading-relaxed" style={{ color: "#8a7060" }}>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── MENU ────────────────────────────────────────────────────────────────────
const menuSections = [
  {
    category: "Heisse Getränke",
    items: [
      { name: "Espresso", price: "2,30 €", img: "/real-pastry-latte.jpg" },
      { name: "Espresso Doppio", price: "3,90 €", img: "/real-pastry-latte.jpg" },
      { name: "Espresso Macchiato", price: "2,30 €", img: "/real-pastry-latte.jpg" },
      { name: "Cappuccino", price: "3,90 / 4,50 €", img: "/real-pastry-latte.jpg" },
      { name: "Tasse Kaffee", price: "2,70 / 3,10 €", img: "/real-pastry-latte.jpg" },
      { name: "Latte Macchiato", price: "4,30 €", img: "/real-pastry-latte.jpg" },
      { name: "Heisse Schokolade (Lindt)", price: "3,90 €", img: "/real-pastry-latte.jpg" },
      { name: "Tee", price: "3,00 €", img: "/real-pastry-latte.jpg" },
      { name: "Milchkaffee", price: "4,00 €", img: "/real-pastry-latte.jpg" },
    ],
  },
  {
    category: "Kalte Getränke",
    items: [
      { name: "Freddo Espresso", price: "4,30 €", img: "/real-frappe-cup.jpg" },
      { name: "Freddo Cappuccino", price: "4,80 €", img: "/real-frappe-cup.jpg" },
      { name: "Frappe", price: "3,80 €", img: "/real-frappe-cup.jpg" },
      { name: "Eisschokolade", price: "5,50 €", img: "/real-frappe-cup.jpg" },
      { name: "Eisorange", price: "5,50 €", img: "/real-iced-tea.jpg" },
    ],
  },
  {
    category: "Speisen & Süßes",
    items: [
      { name: "Griechische Spezialitäten", price: "auf Anfrage", img: "/real-greek-dish.jpg" },
      { name: "Croissants & Gebäck", price: "ab 2,00 €", img: "/real-counter.jpg" },
      { name: "Hausgemachter Kuchen", price: "auf Anfrage", img: "/real-pastry-latte.jpg" },
    ],
  },
];

function Menu() {
  const ref = useFadeUp();
  return (
    <section id="menu" className="py-24" style={{ background: "#0f0a07" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div ref={ref} className="fade-up text-center mb-16">
          <p className="font-script text-2xl mb-2" style={{ color: "#c8922a" }}>Was wir für dich haben</p>
          <h2 className="font-display font-black mb-4"
            style={{ fontSize: "clamp(2.8rem, 6vw, 4.5rem)", color: "#f5ead8" }}>
            Unser Menü
          </h2>
          <div className="coffee-divider mb-4" />
          <p className="max-w-lg mx-auto" style={{ color: "#8a7060" }}>
            Alle Preise direkt von der Karte — fair, günstig, ehrlich.
          </p>
        </div>

        {/* Menu sections */}
        {menuSections.map((section, si) => {
          const secRef = useFadeUp(si * 100);
          return (
            <div key={si} ref={secRef} className="fade-up mb-12">
              <div className="flex items-center gap-4 mb-6">
                <h3 className="font-display font-bold text-2xl" style={{ color: "#f5ead8" }}>
                  {section.category}
                </h3>
                <div className="flex-1 h-px" style={{ background: "rgba(200,146,42,0.15)" }} />
              </div>
              <div className="flex flex-col gap-2">
                {section.items.map((item, ii) => (
                  <div key={ii}
                    className="flex items-center justify-between px-5 py-4 rounded-xl"
                    style={{ background: "#1e1108", border: "1px solid rgba(200,146,42,0.07)" }}>
                    <span className="font-medium text-sm" style={{ color: "#f5ead8" }}>{item.name}</span>
                    <span className="font-bold text-sm ml-3 shrink-0" style={{ color: "#c8922a" }}>{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ─── GALLERY ─────────────────────────────────────────────────────────────────
function Gallery() {
  const ref = useFadeUp();
  const images = [
    { src: "/real-counter.jpg", alt: "Theke & Innenraum" },
    { src: "/real-frappe-cup.jpg", alt: "Signature Drink" },
    { src: "/real-iced-tea.jpg", alt: "Eistee Spezialität" },
    { src: "/real-pastry-latte.jpg", alt: "Gebäck & Latte" },
    { src: "/real-greek-dish.jpg", alt: "Griechische Spezialität" },
    { src: "/menu-board.jpg", alt: "Getränkekarte" },
  ];
  return (
    <section id="gallery" className="py-24" style={{ background: "#1a1008" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div ref={ref} className="fade-up text-center mb-16">
          <p className="font-script text-2xl mb-2" style={{ color: "#c8922a" }}>Einblicke</p>
          <h2 className="font-display font-black mb-4"
            style={{ fontSize: "clamp(2.8rem, 6vw, 4.5rem)", color: "#f5ead8" }}>
            Unsere Welt
          </h2>
          <div className="coffee-divider" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3" style={{ gridAutoRows: "240px" }}>
          {images.map((img, i) => (
            <div key={i} className="overflow-hidden rounded-2xl group">
              <img src={img.src} alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a href="https://www.instagram.com/nefelis.ffb/" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-3 rounded-full font-semibold transition-all hover:scale-105"
            style={{ border: "1px solid rgba(200,146,42,0.4)", color: "#c8922a" }}>
            <InstagramIcon size={18} />
            Mehr auf Instagram
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── STATS ───────────────────────────────────────────────────────────────────
function Stats() {
  const ref = useFadeUp();
  return (
    <section style={{ background: "linear-gradient(135deg, #c8922a 0%, #a37020 100%)", padding: "64px 0" }}>
      <div ref={ref} className="fade-up max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {[
          { value: "4,9 ★", label: "Google-Bewertung" },
          { value: "132", label: "Rezensionen" },
          { value: "ab 2,30 €", label: "Espresso" },
          { value: "Täglich", label: "bis 22:00 Uhr" },
        ].map((s, i) => (
          <div key={i}>
            <p className="font-display font-black mb-1" style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", color: "#0f0a07" }}>
              {s.value}
            </p>
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "rgba(15,10,7,0.6)" }}>
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── ABOUT + REVIEWS ─────────────────────────────────────────────────────────
function About() {
  const ref = useFadeUp();
  const reviews = [
    { text: '"Wunderbarer Ort! Das Personal ist super freundlich und der Kaffee ist einfach unglaublich gut. Komme immer wieder gerne!"', name: "Maria K." },
    { text: '"Die große Auswahl macht es schwer, sich zu entscheiden — aber das ist das einzige Problem. Tolle Atmosphäre, faire Preise."', name: "Thomas B." },
    { text: '"Die griechischen Spezialitäten sind ein Traum. Zusammen mit einem perfekten Cappuccino — was will man mehr?"', name: "Anna S." },
  ];
  return (
    <section id="about" className="py-24" style={{ background: "#0f0a07" }}>
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">
        <div ref={ref} className="fade-up">
          <p className="font-script text-2xl mb-3" style={{ color: "#c8922a" }}>Über uns</p>
          <h2 className="font-display font-black mb-6"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#f5ead8" }}>
            Ein Ort zum<br /><span className="gold-text italic">Wohlfühlen</span>
          </h2>
          <div className="coffee-divider mb-6" style={{ margin: "0 0 1.5rem 0" }} />
          <p className="text-base leading-relaxed mb-4" style={{ color: "#8a7060" }}>
            Das Nefelis FFB — gegründet 2023 — ist mehr als ein Café. Es ist ein Treffpunkt im Herzen
            von Fürstenfeldbruck, liebevoll eingerichtet und mit griechischer Herzlichkeit geführt.
          </p>
          <p className="text-base leading-relaxed mb-8" style={{ color: "#8a7060" }}>
            Ob du kurz durchatmen möchtest, einen Freund triffst oder einfach den besten Freddo
            Cappuccino der Stadt genießen willst — hier bist du richtig.
          </p>
          <div className="grid grid-cols-2 gap-3">
            {["Freundliches Personal", "Große Auswahl", "Gemütliches Ambiente", "Griechische Küche", "Täglich bis 22h", "Est. 2023"].map((f, i) => (
              <div key={i} className="flex items-center gap-3 p-4 rounded-xl"
                style={{ background: "#1a1008", border: "1px solid rgba(200,146,42,0.07)" }}>
                <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "#c8922a" }} />
                <span className="text-sm font-medium" style={{ color: "#f5ead8" }}>{f}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5 mt-2">
          {reviews.map((r, i) => {
            const rRef = useFadeUp(i * 120);
            return (
              <div key={i} ref={rRef} className="fade-up p-6 rounded-2xl"
                style={{ background: "#1e1108", border: "1px solid rgba(200,146,42,0.08)" }}>
                <div className="flex gap-1 mb-3">
                  {Array(5).fill(0).map((_, j) => <span key={j} className="star">★</span>)}
                </div>
                <p className="text-sm leading-relaxed mb-4 italic" style={{ color: "#c8b89a" }}>{r.text}</p>
                <p className="text-sm font-bold" style={{ color: "#c8922a" }}>— {r.name}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ─────────────────────────────────────────────────────────────────
function Contact() {
  const ref = useFadeUp();
  return (
    <section id="contact" className="py-24" style={{ background: "#1a1008" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div ref={ref} className="fade-up text-center mb-16">
          <p className="font-script text-2xl mb-2" style={{ color: "#c8922a" }}>Besuche uns</p>
          <h2 className="font-display font-black mb-4"
            style={{ fontSize: "clamp(2.8rem, 6vw, 4.5rem)", color: "#f5ead8" }}>
            Wo du uns findest
          </h2>
          <div className="coffee-divider" />
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div className="flex flex-col gap-4">
            {[
              { icon: <MapPinIcon size={18} />, label: "Adresse", value: "Ettenhoferstraße 1\n82256 Fürstenfeldbruck" },
              { icon: <PhoneIcon size={18} />, label: "Telefon", value: "08141 8911213", href: "tel:081418911213" },
              { icon: <ClockIcon size={18} />, label: "Öffnungszeiten", value: "Täglich geöffnet · bis 22:00 Uhr" },
            ].map((info, i) => (
              <div key={i} className="flex items-start gap-5 p-6 rounded-2xl"
                style={{ background: "#231508", border: "1px solid rgba(200,146,42,0.08)" }}>
                <div className="mt-0.5 shrink-0" style={{ color: "#c8922a" }}>{info.icon}</div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "#8a7060" }}>{info.label}</p>
                  {info.href
                    ? <a href={info.href} className="font-medium text-base hover:underline" style={{ color: "#f5ead8" }}>{info.value}</a>
                    : <p className="font-medium text-base whitespace-pre-line" style={{ color: "#f5ead8" }}>{info.value}</p>
                  }
                </div>
              </div>
            ))}

            <a href="https://www.instagram.com/nefelis.ffb/" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-4 p-6 rounded-2xl transition-all hover:scale-[1.01]"
              style={{ background: "#231508", border: "1px solid rgba(200,146,42,0.2)" }}>
              <div style={{ color: "#c8922a" }}><InstagramIcon size={22} /></div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest mb-0.5" style={{ color: "#8a7060" }}>Instagram</p>
                <p className="font-semibold text-base" style={{ color: "#f5ead8" }}>@nefelis.ffb</p>
              </div>
            </a>

            {/* Quick info banner */}
            <div className="p-6 rounded-2xl"
              style={{ background: "linear-gradient(135deg, rgba(200,146,42,0.12), rgba(200,146,42,0.05))", border: "1px solid rgba(200,146,42,0.2)" }}>
              <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "#c8922a" }}>Gut zu wissen</p>
              <ul className="flex flex-col gap-1.5 text-sm" style={{ color: "#8a7060" }}>
                <li>· Meist ruhig, nicht überfüllt</li>
                <li>· Typischer Besuch: 25 Min. – 1,5 Std.</li>
                <li>· Sehr günstig: ab 2,30 € pro Person</li>
                <li>· Bewertung: 4,9 / 5 auf Google</li>
              </ul>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-2xl"
            style={{ height: 520, border: "1px solid rgba(200,146,42,0.12)" }}>
            <iframe title="Nefelis FFB Standort"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2659.8!2d11.2356!3d48.1789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479e763e0f52b085%3A0x0!2sEttenhoferstra%C3%9Fe%201%2C%2082256%20F%C3%BCrstenfeldbruck!5e0!3m2!1sde!2sde!4v1234567890"
              width="100%" height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: "#0a0705", borderTop: "1px solid rgba(200,146,42,0.07)", padding: "50px 0 30px" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <p className="font-display font-bold text-2xl mb-1" style={{ color: "#f5ead8" }}>
              Nefelis <span style={{ color: "#c8922a" }}>FFB</span>
            </p>
            <p className="text-xs mb-4 font-script text-lg" style={{ color: "#c8922a" }}>Coffee 'n' More · Delikatessen</p>
            <p className="text-sm leading-relaxed" style={{ color: "#8a7060" }}>
              Dein Café in Fürstenfeldbruck — täglich bis 22 Uhr für dich da.
            </p>
          </div>
          <div>
            <h4 className="font-display font-bold mb-4" style={{ color: "#f5ead8" }}>Menü</h4>
            <div className="flex flex-col gap-1.5 text-sm" style={{ color: "#8a7060" }}>
              {["Espresso ab 2,30 €", "Cappuccino ab 3,90 €", "Freddo Espresso 4,30 €", "Frappe 3,80 €", "Heisse Schokolade 3,90 €"].map(i => (
                <p key={i}>{i}</p>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-display font-bold mb-4" style={{ color: "#f5ead8" }}>Kontakt</h4>
            <div className="flex flex-col gap-2 text-sm" style={{ color: "#8a7060" }}>
              <p>Ettenhoferstraße 1<br />82256 Fürstenfeldbruck</p>
              <a href="tel:081418911213" className="hover:text-amber-400 transition-colors" style={{ color: "#c8922a" }}>
                08141 8911213
              </a>
              <p>Täglich bis 22:00 Uhr</p>
              <a href="https://www.instagram.com/nefelis.ffb/" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 mt-1 hover:text-amber-400 transition-colors" style={{ color: "#c8922a" }}>
                <InstagramIcon size={14} />
                @nefelis.ffb
              </a>
            </div>
          </div>
        </div>
        <div className="border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-3"
          style={{ borderColor: "rgba(200,146,42,0.07)" }}>
          <p className="text-xs" style={{ color: "#4a3828" }}>
            © {new Date().getFullYear()} Nefelis FFB · Est. 2023 · Alle Rechte vorbehalten
          </p>
          <div className="flex items-center gap-1.5">
            {[1,2,3,4,5].map(i => <span key={i} className="star text-xs">★</span>)}
            <span className="text-xs ml-1" style={{ color: "#8a7060" }}>4,9 / 5 auf Google</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div style={{ background: "#0f0a07", minHeight: "100vh" }}>
      <Nav />
      <Hero />
      <Pillars />
      <Menu />
      <Gallery />
      <Stats />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}
