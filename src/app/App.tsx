import { useState, useEffect, useRef } from "react";
import {
  Menu, X, MapPin, Phone, Clock, Instagram, Facebook, Linkedin,
  MessageCircle, ArrowUpRight, ChevronLeft, ChevronRight,
  Users, Zap, Wind, Volume2, Wifi
} from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import imgExterno from "@/imports/WhatsApp_Image_2026-07-29_at_14.32.56.jpeg";
import imgSalao from "@/imports/WhatsApp_Image_2026-07-29_at_14.32.56__1_.jpeg";
import imgCasamento from "@/imports/WhatsApp_Image_2026-07-29_at_14.32.56__2_.jpeg";
import imgDecoracao from "@/imports/WhatsApp_Image_2026-07-29_at_14.32.56__3_.jpeg";
import imgDanca from "@/imports/WhatsApp_Image_2026-07-29_at_14.42.55.jpeg";
import imgMesaBolo from "@/imports/WhatsApp_Image_2026-07-29_at_14.42.55__1_.jpeg";
import imgCasal from "@/imports/WhatsApp_Image_2026-07-29_at_14.42.55__2_.jpeg";

const SERIF = "'Playfair Display', Georgia, serif";
const SANS = "'Plus Jakarta Sans', system-ui, sans-serif";

/* ── useInView ──────────────────────────────────────────────── */
function useInView(threshold = 0.1) {
  const ref = useRef<HTMLElement>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true); }, { threshold });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, [threshold]);
  return [ref, v] as const;
}

/* ── Custom Cursor ──────────────────────────────────────────── */
function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [hot, setHot] = useState(false);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    let raf = 0;
    const mv = (e: MouseEvent) => {
      setVis(true);
      setHot(!!(e.target as Element).closest("a,button,[data-h]"));
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (ring.current) ring.current.style.transform = `translate(${e.clientX - 20}px,${e.clientY - 20}px)`;
        if (dot.current) dot.current.style.transform = `translate(${e.clientX - 2}px,${e.clientY - 2}px)`;
      });
    };
    window.addEventListener("mousemove", mv);
    return () => { window.removeEventListener("mousemove", mv); cancelAnimationFrame(raf); };
  }, []);

  const base = "fixed top-0 left-0 pointer-events-none z-[9999] rounded-full will-change-transform";
  return (
    <>
      <div ref={ring} className={`${base} transition-[width,height,border-color,background-color] duration-150 border`}
        style={{ width: hot ? 52 : 40, height: hot ? 52 : 40, marginLeft: hot ? -6 : 0, marginTop: hot ? -6 : 0, borderColor: hot ? "#D4AF37" : "rgba(255,255,255,0.35)", backgroundColor: hot ? "rgba(212,175,55,0.07)" : "transparent", opacity: vis ? 1 : 0 }} />
      <div ref={dot} className={`${base} w-1 h-1 bg-[#D4AF37]`} style={{ opacity: vis ? 1 : 0 }} />
    </>
  );
}

/* ── Marquee ────────────────────────────────────────────────── */
function Marquee({ items }: { items: string[] }) {
  const track = [...items, ...items];
  return (
    <div className="overflow-hidden py-5 border-y border-[#D4AF37]/10">
      <div className="flex gap-0" style={{ animation: "marquee 28s linear infinite", width: "max-content" }}>
        {track.map((t, i) => (
          <span key={i} className="flex items-center gap-6 pr-6 text-[11px] tracking-[0.25em] uppercase text-[#A1A1AA]" style={{ fontFamily: SANS }}>
            {t}
            <span className="w-1 h-1 rounded-full bg-[#D4AF37] inline-block opacity-60" />
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
    </div>
  );
}

/* ── Nav ────────────────────────────────────────────────────── */
function Nav({ onReserve }: { onReserve: () => void }) {
  const [open, setOpen] = useState(false);
  const [past, setPast] = useState(false);

  useEffect(() => {
    const fn = () => setPast(window.scrollY > 80);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 transition-all duration-500"
      style={{ background: past ? "rgba(13,13,14,0.94)" : "transparent", backdropFilter: past ? "blur(18px)" : "none", borderBottom: past ? "1px solid rgba(212,175,55,0.08)" : "1px solid transparent" }}>
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 h-[64px] sm:h-[68px] flex items-center justify-between">
        <a href="#" className="flex flex-col leading-none">
          <span style={{ fontFamily: SERIF }} className="text-[20px] font-light tracking-[0.18em] text-white">TENDAS</span>
          <span style={{ fontFamily: SANS }} className="text-[7px] tracking-[0.4em] text-[#D4AF37] uppercase mt-px">Espaço de Eventos</span>
        </a>

        <nav className="hidden lg:flex items-center gap-10">
          {["O Espaço", "Eventos", "Galeria", "Contato"].map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/\s/g, "-").normalize("NFD").replace(/[̀-ͯ]/g, "")}`}
              style={{ fontFamily: SANS }} className="text-[10px] tracking-[0.18em] uppercase text-[#A1A1AA] hover:text-white transition-colors duration-300">
              {l}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button onClick={onReserve} data-h
            style={{ fontFamily: SANS }}
            className="hidden lg:block text-[10px] tracking-[0.2em] uppercase bg-[#D4AF37] text-[#0D0D0E] px-5 py-2.5 font-semibold hover:bg-[#C5A059] transition-colors duration-300 relative overflow-hidden group">
            <span className="relative z-10">Solicitar Orçamento</span>
            <span className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 skew-x-12" />
          </button>
          <button onClick={() => setOpen(o => !o)} className="lg:hidden text-white p-1">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className={`lg:hidden overflow-hidden transition-all duration-400 ${open ? "max-h-80" : "max-h-0"}`}
        style={{ background: "rgba(13,13,14,0.97)", backdropFilter: "blur(16px)", borderTop: "1px solid rgba(212,175,55,0.08)" }}>
        <div className="px-8 py-6 flex flex-col gap-5">
          {["O Espaço", "Eventos", "Galeria", "Contato"].map(l => (
            <a key={l} href="#" onClick={() => setOpen(false)} style={{ fontFamily: SANS }}
              className="text-[11px] tracking-[0.2em] uppercase text-[#A1A1AA]">{l}</a>
          ))}
          <button onClick={() => { setOpen(false); onReserve(); }} style={{ fontFamily: SANS }}
            className="text-[10px] tracking-[0.2em] uppercase bg-[#D4AF37] text-[#0D0D0E] px-5 py-3 font-semibold">
            Solicitar Orçamento
          </button>
        </div>
      </div>
    </header>
  );
}

/* ── Hero ───────────────────────────────────────────────────── */
function Hero({ onReserve }: { onReserve: () => void }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <section className="relative min-h-screen flex flex-col bg-[#0D0D0E] overflow-hidden">
      {/* Full image */}
      <div className="absolute inset-0 bg-[#0a0808]">
        <ImageWithFallback
          src={imgExterno}
          alt="Espaço externo do Tendas decorado para evento"
          className={`w-full h-full object-cover transition-opacity duration-1000 ${loaded ? "opacity-35" : "opacity-0"}`}
          onLoad={() => setLoaded(true)}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, rgba(13,13,14,0.2) 0%, rgba(13,13,14,0.6) 50%, #0D0D0E 100%)" }} />
      </div>

      {/* Grain */}
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")", backgroundSize: "200px" }} />

      {/* Content — intentionally left-bottom */}
      <div className="relative z-10 flex flex-col justify-end flex-1 max-w-[1400px] mx-auto w-full px-5 sm:px-8 pb-16 sm:pb-20 pt-28 sm:pt-36">
        <div className="max-w-3xl">
          {/* Small label — top of text block */}
          <div className="flex items-center gap-3 mb-8">
            <span className="w-8 h-px bg-[#D4AF37]/60" />
            <span style={{ fontFamily: SANS }} className="text-[9px] tracking-[0.35em] uppercase text-[#D4AF37]">Picos, Piauí · Desde 2012</span>
          </div>

          <h1 style={{ fontFamily: SERIF }}
            className="text-[clamp(44px,7vw,96px)] font-light text-white leading-[1.04] mb-8 [text-wrap:balance]">
            O palco perfeito<br />
            para cada<br />
            <em className="italic text-[#D4AF37]">história sua.</em>
          </h1>

          <p style={{ fontFamily: SANS }} className="text-[#A1A1AA] text-base md:text-lg leading-[1.8] max-w-lg mb-12">
            Um complexo de alto padrão para eventos sociais e corporativos — com quatro ambientes exclusivos, infraestrutura completa e uma equipe que cuida de cada detalhe.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button onClick={onReserve} data-h
              style={{ fontFamily: SANS }}
              className="group flex items-center justify-center gap-3 bg-[#D4AF37] text-[#0D0D0E] px-7 py-4 text-[11px] tracking-[0.2em] uppercase font-semibold hover:bg-[#C5A059] transition-colors duration-300 w-full sm:w-auto">
              Agendar Visita
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
            <a href="#o-espaco" data-h
              style={{ fontFamily: SANS }}
              className="flex items-center justify-center gap-3 border border-white/15 text-white px-7 py-4 text-[11px] tracking-[0.2em] uppercase hover:border-[#D4AF37]/40 transition-colors duration-300 w-full sm:w-auto">
              Conhecer os Espaços
            </a>
          </div>
        </div>
      </div>

      {/* Right-side vertical stat strip */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-8 z-10">
        {[["500+", "Convidados"], ["4", "Ambientes"], ["200+", "Eventos/ano"]].map(([n, l]) => (
          <div key={l} className="text-right">
            <div style={{ fontFamily: SERIF }} className="text-2xl font-light text-[#D4AF37]">{n}</div>
            <div style={{ fontFamily: SANS }} className="text-[8px] tracking-[0.2em] uppercase text-[#A1A1AA] mt-0.5">{l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Stats bar ──────────────────────────────────────────────── */
function StatsBar() {
  return (
    <Marquee items={[
      "Casamentos", "Eventos Corporativos", "Aniversários", "Lançamentos de Produto",
      "Convenções", "Coquetéis", "Jantares Exclusivos", "Formaturas"
    ]} />
  );
}

/* ── O Espaço ───────────────────────────────────────────────── */
function Espaco() {
  const [ref, v] = useInView();
  const [active, setActive] = useState(0);

  const spaces = [
    {
      id: "01", title: "Salão Principal", sub: "Até 350 convidados",
      desc: "Salão coberto com estrutura em madeira rústica de alto padrão, string lights e iluminação cênica totalmente programável. O coração do Tendas — versátil para qualquer formato de evento.",
      img: imgSalao,
    },
    {
      id: "02", title: "Área Externa", sub: "Até 200 convidados",
      desc: "Espaço ao ar livre com arco de vegetação natural, iluminação Edison vintage e tapete verde. Perfeito para cerimônias, coquetéis e confraternizações ao ar livre.",
      img: imgExterno,
    },
    {
      id: "03", title: "Espaço Decorado", sub: "Até 120 convidados",
      desc: "Ambiente com parede floral, mesa de bolo, sofá clássico e iluminação quente cuidadosamente planejada. Ideal para festas íntimas com muito charme e personalidade.",
      img: imgDecoracao,
    },
    {
      id: "04", title: "Cerimônia & Altar", sub: "Casamentos & Bodas",
      desc: "Altar exclusivo com arco floral, candelabros de cristal e piso espelhado. Um cenário cinematográfico para o momento mais especial da sua vida.",
      img: imgCasamento,
    },
  ];

  const sp = spaces[active];

  return (
    <section id="o-espaco" ref={ref as React.RefObject<HTMLElement>} className="py-16 sm:py-24 bg-[#0D0D0E]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16"
          style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(24px)", transition: "all 0.9s cubic-bezier(.22,1,.36,1)" }}>
          <div>
            <p style={{ fontFamily: SANS }} className="text-[9px] tracking-[0.3em] uppercase text-[#D4AF37] mb-4">O Espaço</p>
            <h2 style={{ fontFamily: SERIF }} className="text-[clamp(36px,5vw,68px)] font-light text-white leading-[1.08]">
              Quatro ambientes.<br />
              <em className="italic">Infinitas configurações.</em>
            </h2>
          </div>
          <p style={{ fontFamily: SANS }} className="text-[#A1A1AA] text-sm leading-relaxed max-w-xs">
            Cada espaço foi projetado para se adaptar com precisão à identidade do seu evento — da íntimidade de um coquetel à grandiosidade de uma cerimônia.
          </p>
        </div>

        {/* Interactive selector */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-0 border border-[#D4AF37]/10">
          {/* Tabs list */}
          <div className="grid grid-cols-2 lg:grid-cols-1 border-b lg:border-b-0 lg:border-r border-[#D4AF37]/10">
            {spaces.map((s, i) => (
              <button key={s.id} onClick={() => setActive(i)} data-h
                className={`text-left p-4 sm:p-5 lg:p-8 border-r even:border-r-0 lg:border-r-0 border-b lg:border-b border-[#D4AF37]/10 transition-all duration-300 ${active === i ? "bg-[#D4AF37]/5" : "hover:bg-white/[0.02]"}`}>
                <div style={{ fontFamily: SANS }} className={`text-[8px] tracking-[0.25em] uppercase mb-1 transition-colors ${active === i ? "text-[#D4AF37]" : "text-[#A1A1AA]/50"}`}>{s.id}</div>
                <div style={{ fontFamily: SERIF }} className={`text-sm lg:text-base font-light leading-snug transition-colors ${active === i ? "text-white" : "text-[#A1A1AA]"}`}>{s.title}</div>
                <div style={{ fontFamily: SANS }} className="text-[9px] text-[#A1A1AA]/40 mt-1 hidden lg:block">{s.sub}</div>
              </button>
            ))}
          </div>

          {/* Detail panel */}
          <div key={active} className="bg-[#121316]" style={{ opacity: 0, animation: "fadeIn 0.5s ease forwards" }}>
            <style>{`@keyframes fadeIn { to { opacity: 1 } }`}</style>
            {/* Image */}
            <div className="relative overflow-hidden h-52 sm:h-64 lg:h-[320px] xl:h-[380px]">
              <ImageWithFallback src={sp.img} alt={sp.title} className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #121316 0%, transparent 60%)" }} />
            </div>
            {/* Text — below image on all viewports, not overlaid */}
            <div className="p-5 sm:p-7 lg:p-10">
              <div style={{ fontFamily: SANS }} className="text-[9px] tracking-[0.25em] uppercase text-[#D4AF37] mb-2 flex items-center gap-2">
                <Users size={9} /> {sp.sub}
              </div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 style={{ fontFamily: SERIF }} className="text-xl lg:text-3xl font-light text-white mb-3">{sp.title}</h3>
                  <p style={{ fontFamily: SANS }} className="text-[#A1A1AA] text-sm leading-[1.8]">{sp.desc}</p>
                </div>
                <span style={{ fontFamily: SERIF }} className="text-[48px] font-light text-[#D4AF37]/10 leading-none shrink-0 hidden md:block">{sp.id}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Eventos ────────────────────────────────────────────────── */
function Eventos() {
  const [ref, v] = useInView();

  const cats = [
    {
      num: "01",
      title: "Celebrações Sociais",
      items: ["Casamentos & Bodas", "Aniversários & Debutantes", "Formaturas & Colações", "Batizados & Chás"],
      img: imgCasamento,
    },
    {
      num: "02",
      title: "Eventos Corporativos",
      items: ["Convenções & Congressos", "Lançamentos de Produto", "Reuniões de Diretoria", "Confraternizações"],
      img: imgSalao,
    },
  ];

  const infra = [
    { icon: <Volume2 size={16} />, t: "Sonorização profissional" },
    { icon: <Wind size={16} />, t: "Climatização de precisão" },
    { icon: <Wifi size={16} />, t: "Wi-Fi de alta velocidade" },
    { icon: <Zap size={16} />, t: "Iluminação cênica" },
    { icon: <Users size={16} />, t: "Equipe de apoio dedicada" },
    { icon: <MapPin size={16} />, t: "Valet e estacionamento" },
  ];

  return (
    <section id="eventos" ref={ref as React.RefObject<HTMLElement>} className="py-16 sm:py-24 bg-[#0D0D0E]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">

        {/* Big editorial header — almost full width */}
        <div className="mb-20 overflow-hidden"
          style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(40px)", transition: "all 1s cubic-bezier(.22,1,.36,1)" }}>
          <p style={{ fontFamily: SANS }} className="text-[9px] tracking-[0.3em] uppercase text-[#D4AF37] mb-6">Eventos</p>
          <h2 style={{ fontFamily: SERIF }} className="text-[clamp(40px,6vw,88px)] font-light text-white leading-[1.04] max-w-4xl">
            Do íntimo ao grandioso —<br />
            <em className="italic text-[#D4AF37]">tudo sob o mesmo teto.</em>
          </h2>
        </div>

        {/* Two pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-20">
          {cats.map((c, i) => (
            <div key={c.num}
              style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(32px)", transition: `all 0.9s cubic-bezier(.22,1,.36,1) ${i * 0.15}s` }}
              className="relative overflow-hidden bg-[#121316] group cursor-default">
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <ImageWithFallback src={c.img} alt={c.title}
                  className="w-full h-full object-cover opacity-55 group-hover:opacity-75 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #121316 20%, transparent 70%)" }} />
              </div>
              {/* Content */}
              <div className="p-8 absolute bottom-0 left-0 right-0">
                <div style={{ fontFamily: SANS }} className="text-[9px] tracking-[0.3em] uppercase text-[#D4AF37]/70 mb-3">{c.num}</div>
                <h3 style={{ fontFamily: SERIF }} className="text-2xl font-light text-white mb-5">{c.title}</h3>
                <ul className="space-y-2">
                  {c.items.map(item => (
                    <li key={item} style={{ fontFamily: SANS }} className="text-[11px] tracking-[0.12em] uppercase text-[#A1A1AA] flex items-center gap-2">
                      <span className="w-3 h-px bg-[#D4AF37]/50" />{item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Infra strip */}
        <div style={{ opacity: v ? 1 : 0, transition: "all 0.9s ease 0.35s" }}
          className="border-t border-[#D4AF37]/10 pt-12">
          <p style={{ fontFamily: SANS }} className="text-[9px] tracking-[0.3em] uppercase text-[#A1A1AA]/60 text-center mb-8">Infraestrutura completa inclusa</p>
          <div className="flex flex-wrap justify-center gap-3">
            {infra.map(f => (
              <div key={f.t} style={{ fontFamily: SANS }}
                className="flex items-center gap-2.5 px-5 py-3 border border-[#D4AF37]/10 text-[#A1A1AA] text-[11px] hover:border-[#D4AF37]/30 hover:text-white transition-all duration-300">
                <span className="text-[#D4AF37]">{f.icon}</span>
                {f.t}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Galeria ────────────────────────────────────────────────── */
function Galeria() {
  const [ref, v] = useInView();

  const photos = [
    { src: imgCasal,      alt: "Casal dançando a valsa no Tendas" },
    { src: imgMesaBolo,   alt: "Mesa de bolo decorada com flores brancas e velas" },
    { src: imgExterno,    alt: "Área externa decorada com iluminação Edison e vegetação" },
    { src: imgDanca,      alt: "Convidados celebrando na pista de dança" },
    { src: imgCasamento,  alt: "Cerimônia de casamento no altar com arco floral e candelabros" },
    { src: imgSalao,      alt: "Salão principal montado para evento com mesas redondas" },
    { src: imgDecoracao,  alt: "Mesa de bolo e parede floral decorada para festa" },
  ];

  return (
    <section id="galeria" ref={ref as React.RefObject<HTMLElement>} className="py-16 sm:py-24 bg-[#0D0D0E]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="flex items-end justify-between mb-12"
          style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(20px)", transition: "all 0.9s cubic-bezier(.22,1,.36,1)" }}>
          <div>
            <p style={{ fontFamily: SANS }} className="text-[9px] tracking-[0.3em] uppercase text-[#D4AF37] mb-3">Galeria</p>
            <h2 style={{ fontFamily: SERIF }} className="text-[clamp(32px,4vw,56px)] font-light text-white leading-tight">Veja por dentro.</h2>
          </div>
          <p style={{ fontFamily: SANS }} className="text-[#A1A1AA] text-xs hidden md:block text-right">
            Cada imagem é um<br />evento que aconteceu aqui.
          </p>
        </div>

        <div className="columns-2 md:columns-3 gap-2 sm:gap-3 space-y-2 sm:space-y-3">
          {photos.map((p, i) => (
            <div key={i} className="break-inside-avoid overflow-hidden bg-[#121316] group"
              style={{ opacity: v ? 1 : 0, transition: `all 0.9s cubic-bezier(.22,1,.36,1) ${i * 0.06}s` }}>
              <ImageWithFallback src={p.src} alt={p.alt}
                className="w-full object-cover opacity-75 group-hover:opacity-95 group-hover:scale-[1.04] transition-all duration-700" />
            </div>
          ))}
        </div>

        {/* Instagram Reel CTA */}
        <div style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(20px)", transition: "all 0.9s cubic-bezier(.22,1,.36,1) 0.45s" }}
          className="mt-8 sm:mt-10">
          <a
            href="https://www.instagram.com/reel/DR7tz1Sj9U-/?igsh=MWZ0Z2lsZWNiNGZlNg=="
            target="_blank" rel="noopener noreferrer" data-h
            className="group relative overflow-hidden flex flex-col sm:flex-row items-center gap-6 sm:gap-10 border border-[#D4AF37]/15 bg-[#121316] p-6 sm:p-8 hover:border-[#D4AF37]/40 transition-all duration-500"
          >
            {/* Thumbnail com play */}
            <div className="relative shrink-0 w-full sm:w-40 aspect-[9/16] sm:aspect-auto sm:h-28 overflow-hidden bg-[#1A1A1E]">
              <ImageWithFallback
                src={imgCasal}
                alt="Assista ao vídeo do casamento no Tendas"
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
              />
              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-[#D4AF37]/90 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <svg width="16" height="18" viewBox="0 0 16 18" fill="none">
                    <path d="M2 1.5L14 9L2 16.5V1.5Z" fill="#0D0D0E" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="text-center sm:text-left flex-1">
              <div style={{ fontFamily: SANS }} className="text-[9px] tracking-[0.3em] uppercase text-[#D4AF37] mb-2 flex items-center justify-center sm:justify-start gap-2">
                <Instagram size={10} />
                Instagram Reel
              </div>
              <h4 style={{ fontFamily: SERIF }} className="text-xl sm:text-2xl font-light text-white mb-2">
                Veja como foi este casamento
              </h4>
              <p style={{ fontFamily: SANS }} className="text-[#A1A1AA] text-sm leading-relaxed">
                Emoção, celebração e muita alegria — assista ao vídeo completo no nosso Instagram.
              </p>
            </div>

            {/* Arrow */}
            <div className="shrink-0 hidden sm:flex w-10 h-10 border border-[#D4AF37]/20 items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37]/10 transition-colors duration-300">
              <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>

            {/* Subtle glow on hover */}
            <div className="absolute inset-0 bg-[#D4AF37]/0 group-hover:bg-[#D4AF37]/[0.02] transition-colors duration-500 pointer-events-none" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ── Depoimentos ────────────────────────────────────────────── */
function Depoimentos() {
  const [ref, v] = useInView();
  const [i, setI] = useState(0);

  const list = [
    { name: "Mariana Fonseca", role: "CEO · Grupo Luminos", q: "O Tendas transformou nosso evento em algo que jamais esqueceremos. A equipe antecipa cada necessidade antes que você perceba que ela existe." },
    { name: "Rafael & Ana Beatriz", role: "Casamento · Junho 2024", q: "Escolhemos o Tendas porque queríamos um espaço que falasse por si só. E ele falou — em cada detalhe, em cada luz, em cada momento da nossa cerimônia." },
    { name: "Dra. Claudia Mendes", role: "Diretora · Vetor Tech", q: "Para um lançamento corporativo, precisávamos de um espaço que transmitisse exatamente quem somos. O Tendas entregou isso e mais — com uma discrição impecável." },
  ];

  const q = list[i];

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="py-24 bg-[#0D0D0E] relative">
      {/* Subtle bg texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.015]"
        style={{ backgroundImage: "radial-gradient(circle at 50% 50%, #D4AF37 0%, transparent 65%)" }} />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <div ref={ref as React.RefObject<HTMLDivElement>}
          style={{ opacity: v ? 1 : 0, transition: "all 1s cubic-bezier(.22,1,.36,1)" }}>
          <p style={{ fontFamily: SANS }} className="text-[9px] tracking-[0.3em] uppercase text-[#D4AF37] mb-16 text-center">O que dizem sobre nós</p>

          {/* Giant quote */}
          <div className="max-w-4xl mx-auto text-center mb-12" key={i} style={{ animation: "fadeIn 0.5s ease" }}>
            <p style={{ fontFamily: SERIF }}
              className="text-[clamp(22px,3.5vw,40px)] font-light text-white leading-[1.45] italic mb-10">
              "{q.q}"
            </p>
            <div>
              <div style={{ fontFamily: SERIF }} className="text-base text-white font-light">{q.name}</div>
              <div style={{ fontFamily: SANS }} className="text-[9px] tracking-[0.2em] uppercase text-[#D4AF37] mt-1">{q.role}</div>
            </div>
          </div>

          {/* Minimal controls */}
          <div className="flex items-center justify-center gap-4">
            <button onClick={() => setI(n => (n - 1 + list.length) % list.length)} data-h
              className="w-9 h-9 border border-[#D4AF37]/15 flex items-center justify-center text-[#A1A1AA] hover:border-[#D4AF37]/50 hover:text-[#D4AF37] transition-all duration-300">
              <ChevronLeft size={14} />
            </button>
            {list.map((_, n) => (
              <button key={n} onClick={() => setI(n)} data-h
                className="transition-all duration-300 rounded-full"
                style={{ width: n === i ? 28 : 6, height: 6, background: n === i ? "#D4AF37" : "rgba(212,175,55,0.2)" }} />
            ))}
            <button onClick={() => setI(n => (n + 1) % list.length)} data-h
              className="w-9 h-9 border border-[#D4AF37]/15 flex items-center justify-center text-[#A1A1AA] hover:border-[#D4AF37]/50 hover:text-[#D4AF37] transition-all duration-300">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Contato ────────────────────────────────────────────────── */
function Contato() {
  const [ref, v] = useInView();
  const [form, setForm] = useState({ nome: "", email: "", tel: "", data: "", tipo: "", msg: "" });
  const [sent, setSent] = useState(false);

  const inp = "w-full bg-transparent border-b border-[#D4AF37]/15 text-white px-0 py-3 text-sm focus:outline-none focus:border-[#D4AF37]/60 transition-colors duration-300 placeholder:text-[#A1A1AA]/30";

  return (
    <section id="contato" ref={ref as React.RefObject<HTMLElement>} className="pt-16 sm:pt-24 pb-0 bg-[#0D0D0E]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 mb-16 sm:mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24"
          style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(32px)", transition: "all 1s cubic-bezier(.22,1,.36,1)" }}>

          {/* Left */}
          <div>
            <p style={{ fontFamily: SANS }} className="text-[9px] tracking-[0.3em] uppercase text-[#D4AF37] mb-6">Contato & Reservas</p>
            <h2 style={{ fontFamily: SERIF }} className="text-[clamp(36px,4.5vw,64px)] font-light text-white leading-[1.08] mb-10">
              Vamos planejar<br />
              <em className="italic text-[#D4AF37]">juntos.</em>
            </h2>

            <div className="space-y-7 mb-10">
              {[
                { icon: <MapPin size={14} />, l: "Localização", v: "Picos, Piauí — Brasil\nVer no Google Maps ↗", href: "https://maps.app.goo.gl/1ftmux7LM3HQXuYq7" },
                { icon: <Clock size={14} />, l: "Atendimento", v: "Seg–Sex: 9h às 19h\nSáb: 9h às 14h" },
                { icon: <Phone size={14} />, l: "Telefone / WhatsApp", v: "(89) 99912-2218" },
              ].map(item => (
                <div key={item.l} className="flex gap-4 items-start">
                  <div className="w-8 h-8 border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] shrink-0">{item.icon}</div>
                  <div>
                    <div style={{ fontFamily: SANS }} className="text-[8px] tracking-[0.25em] uppercase text-[#D4AF37]/70 mb-0.5">{item.l}</div>
                    {(item as any).href
                      ? <a href={(item as any).href} target="_blank" rel="noopener noreferrer" style={{ fontFamily: SANS }} className="text-[#A1A1AA] text-sm whitespace-pre-line leading-relaxed hover:text-[#D4AF37] transition-colors">{item.v}</a>
                      : <p style={{ fontFamily: SANS }} className="text-[#A1A1AA] text-sm whitespace-pre-line leading-relaxed">{item.v}</p>
                    }
                  </div>
                </div>
              ))}
            </div>

            <a href="https://wa.me/5589999122218?text=Olá! Gostaria de saber mais sobre o Tendas." target="_blank" rel="noopener noreferrer" data-h
              style={{ fontFamily: SANS }}
              className="inline-flex items-center gap-3 border border-[#25D366]/25 text-[#25D366] px-6 py-3.5 text-[10px] tracking-[0.2em] uppercase hover:bg-[#25D366]/8 hover:border-[#25D366]/50 transition-all duration-300">
              <MessageCircle size={14} />
              Chamar no WhatsApp
            </a>
          </div>

          {/* Form */}
          <div>
            <p style={{ fontFamily: SANS }} className="text-[9px] tracking-[0.25em] uppercase text-[#A1A1AA]/50 mb-8">Formulário de orçamento</p>
            {sent ? (
              <div className="py-16 text-center">
                <div style={{ fontFamily: SERIF }} className="text-3xl font-light text-[#D4AF37] mb-3">Recebemos!</div>
                <p style={{ fontFamily: SANS }} className="text-[#A1A1AA] text-sm">Retornamos em até 24 horas.</p>
              </div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setSent(true); }} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                  <div><input required placeholder="Nome completo" value={form.nome} onChange={e => setForm(f => ({ ...f, nome: e.target.value }))} className={inp} style={{ fontFamily: SANS }} /></div>
                  <div><input type="email" required placeholder="E-mail" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className={inp} style={{ fontFamily: SANS }} /></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                  <div><input placeholder="Telefone" value={form.tel} onChange={e => setForm(f => ({ ...f, tel: e.target.value }))} className={inp} style={{ fontFamily: SANS }} /></div>
                  <div><input type="date" value={form.data} onChange={e => setForm(f => ({ ...f, data: e.target.value }))} className={inp} style={{ fontFamily: SANS, colorScheme: "dark" }} /></div>
                </div>
                <div>
                  <select value={form.tipo} onChange={e => setForm(f => ({ ...f, tipo: e.target.value }))} className={`${inp} appearance-none`} style={{ fontFamily: SANS }}>
                    <option value="">Tipo de evento</option>
                    {["Casamento", "Aniversário", "Evento Corporativo", "Formatura", "Coquetel", "Outro"].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div>
                  <textarea placeholder="Conte-nos sobre seu evento — número de convidados, data, necessidades..." rows={3}
                    value={form.msg} onChange={e => setForm(f => ({ ...f, msg: e.target.value }))}
                    className={`${inp} resize-none`} style={{ fontFamily: SANS }} />
                </div>
                <button type="submit" data-h
                  style={{ fontFamily: SANS }}
                  className="w-full py-4 bg-[#D4AF37] text-[#0D0D0E] text-[11px] tracking-[0.22em] uppercase font-semibold hover:bg-[#C5A059] transition-colors duration-300 relative overflow-hidden group mt-2">
                  <span className="relative z-10">Enviar Solicitação</span>
                  <span className="absolute inset-0 bg-white/15 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 skew-x-12" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Map embed */}
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 mb-16 sm:mb-24">
        <div className="relative overflow-hidden border border-[#D4AF37]/10" style={{ height: 320 }}>
          <iframe
            title="Localização Tendas"
            src="https://maps.google.com/maps?q=-7.0692257,-41.4565425&z=16&output=embed"
            width="100%" height="100%"
            style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) saturate(0.4) brightness(0.85)", display: "block" }}
            allowFullScreen loading="lazy"
          />
          <a href="https://maps.app.goo.gl/1ftmux7LM3HQXuYq7" target="_blank" rel="noopener noreferrer" data-h
            style={{ fontFamily: SANS }}
            className="absolute bottom-4 right-4 flex items-center gap-2 bg-[#0D0D0E]/90 border border-[#D4AF37]/20 px-4 py-2 text-[10px] tracking-[0.15em] uppercase text-[#D4AF37] hover:border-[#D4AF37]/50 transition-all duration-300 backdrop-blur-sm">
            <MapPin size={11} /> Abrir no Maps
          </a>
        </div>
      </div>

      {/* Full-bleed CTA banner */}
      <div className="relative overflow-hidden bg-[#121316] border-t border-[#D4AF37]/10">
        <div className="absolute inset-0 opacity-20">
          <ImageWithFallback src={imgExterno} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to right, #121316, rgba(18,19,22,0.4), #121316)" }} />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 py-14 sm:py-20 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <h3 style={{ fontFamily: SERIF }} className="text-2xl sm:text-3xl md:text-4xl font-light text-white">
            Pronto para criar<br />uma <em className="italic text-[#D4AF37]">memória inesquecível?</em>
          </h3>
          <button onClick={() => document.querySelector("form")?.scrollIntoView({ behavior: "smooth" })} data-h
            style={{ fontFamily: SANS }}
            className="shrink-0 flex items-center gap-3 bg-[#D4AF37] text-[#0D0D0E] px-8 py-4 text-[11px] tracking-[0.2em] uppercase font-semibold hover:bg-[#C5A059] transition-colors duration-300 group">
            Falar com a equipe
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ── Footer ─────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="bg-[#0D0D0E] border-t border-[#D4AF37]/8 pt-10 sm:pt-14 pb-8">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-10 mb-12">
          <div>
            <div style={{ fontFamily: SERIF }} className="text-xl font-light tracking-[0.18em] text-white mb-1">TENDAS</div>
            <div style={{ fontFamily: SANS }} className="text-[7px] tracking-[0.4em] text-[#D4AF37] uppercase mb-5">Espaço de Eventos · Picos, PI</div>
            <p style={{ fontFamily: SANS }} className="text-[#A1A1AA] text-xs leading-relaxed max-w-xs mb-6">
              Um complexo de alto padrão para quem entende que os melhores momentos da vida merecem o melhor cenário.
            </p>
            <div className="flex gap-2.5">
              {[
                { Icon: Instagram, href: "https://www.instagram.com/tendas_restaurante/" },
                { Icon: Facebook, href: "#" },
                { Icon: Linkedin, href: "#" },
              ].map(({ Icon, href }, j) => (
                <a key={j} href={href} target="_blank" rel="noopener noreferrer" data-h className="w-8 h-8 border border-[#D4AF37]/12 flex items-center justify-center text-[#A1A1AA] hover:border-[#D4AF37]/40 hover:text-[#D4AF37] transition-all duration-300">
                  <Icon size={12} />
                </a>
              ))}
            </div>
          </div>
          {[
            { label: "Navegação", items: ["O Espaço", "Eventos", "Galeria", "Contato"] },
            { label: "Eventos", items: ["Casamentos", "Corporativos", "Aniversários", "Formaturas"] },
            { label: "Contato", items: ["(89) 99912-2218", "Picos — Piauí, Brasil", "@tendas_restaurante", "instagram.com/tendas_restaurante"] },
          ].map(col => (
            <div key={col.label}>
              <div style={{ fontFamily: SANS }} className="text-[8px] tracking-[0.3em] uppercase text-[#D4AF37] mb-5">{col.label}</div>
              <ul className="space-y-2.5">
                {col.items.map(it => (
                  <li key={it}><span style={{ fontFamily: SANS }} className="text-[#A1A1AA] text-xs">{it}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-[#D4AF37]/8 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
            <p style={{ fontFamily: SANS }} className="text-[#A1A1AA] text-[10px]">© {new Date().getFullYear()} Tendas Espaço de Eventos. Todos os direitos reservados.</p>
            <span className="hidden sm:block text-[#D4AF37]/20 text-[10px]">·</span>
            <p style={{ fontFamily: SANS }} className="text-[#A1A1AA]/50 text-[10px]">
              Site desenvolvido por{" "}
              <a href="https://norion-sable.vercel.app" target="_blank" rel="noopener noreferrer"
                className="text-[#D4AF37]/70 hover:text-[#D4AF37] transition-colors duration-300">
                Norion
              </a>
            </p>
          </div>
          <div className="flex gap-5">
            {["Política de Privacidade", "Termos de Uso"].map(l => (
              <a key={l} href="#" style={{ fontFamily: SANS }} className="text-[#A1A1AA] text-[10px] hover:text-[#D4AF37] transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ── Modal de Reserva ───────────────────────────────────────── */
function Modal({ close }: { close: () => void }) {
  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", fn);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", fn); document.body.style.overflow = ""; };
  }, [close]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={close}>
      <div className="absolute inset-0 bg-[#0D0D0E]/88 backdrop-blur-xl" />
      <div className="relative bg-[#121316] border border-[#D4AF37]/12 p-8 max-w-sm w-full" onClick={e => e.stopPropagation()}>
        <button onClick={close} className="absolute top-5 right-5 text-[#A1A1AA] hover:text-white transition-colors"><X size={18} /></button>
        <p style={{ fontFamily: SANS }} className="text-[9px] tracking-[0.3em] uppercase text-[#D4AF37] mb-2">Reserva Rápida</p>
        <h3 style={{ fontFamily: SERIF }} className="text-2xl font-light text-white mb-6">Como prefere<br />continuar?</h3>
        <div className="space-y-2.5">
          {[
            { icon: <MessageCircle size={15} />, label: "WhatsApp", sub: "(89) 99912-2218", href: "https://wa.me/5589999122218?text=Olá! Gostaria de saber mais sobre o Tendas.", color: "#25D366" },
            { icon: <Phone size={15} />, label: "Ligar", sub: "(89) 99912-2218", href: "tel:+5589999122218", color: "#D4AF37" },
          ].map(item => (
            <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" data-h
              className="flex items-center gap-4 p-4 border border-white/6 hover:border-white/15 transition-all duration-300 group">
              <span style={{ color: item.color }}>{item.icon}</span>
              <div>
                <div style={{ fontFamily: SANS }} className="text-xs text-white font-medium">{item.label}</div>
                <div style={{ fontFamily: SANS }} className="text-[10px] text-[#A1A1AA]">{item.sub}</div>
              </div>
              <ArrowUpRight size={12} className="ml-auto text-[#A1A1AA] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          ))}
          <button data-h onClick={() => { close(); setTimeout(() => document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" }), 100); }}
            className="w-full py-4 bg-[#D4AF37] text-[#0D0D0E] text-[10px] tracking-[0.2em] uppercase font-semibold hover:bg-[#C5A059] transition-colors duration-300"
            style={{ fontFamily: SANS }}>
            Formulário de Orçamento
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── App ────────────────────────────────────────────────────── */
export default function App() {
  const [modal, setModal] = useState(false);

  return (
    <div className="bg-[#0D0D0E] md:[cursor:none]">
      <Cursor />
      <Nav onReserve={() => setModal(true)} />
      <Hero onReserve={() => setModal(true)} />
      <StatsBar />
      <Espaco />
      <Eventos />
      <Galeria />
      <Depoimentos />
      <Contato />
      <Footer />
      {modal && <Modal close={() => setModal(false)} />}
    </div>
  );
}
