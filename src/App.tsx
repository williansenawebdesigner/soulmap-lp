import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { BodygraphAnimation } from './BodygraphAnimation';
import { motion, useScroll, useInView, AnimatePresence } from 'motion/react';
import {
  Compass, Sparkles, CheckCircle2, Hexagon, Fingerprint,
  ChevronRight, ChevronDown, ShieldCheck, Quote, Star, Zap, Play,
  Heart, MessageCircle, Users, Mail, Calendar, Clock, MapPin, RotateCcw,
  Briefcase, Coins, FileText, Plus, UserPlus, Network
} from 'lucide-react';

/* ============================================================
   ATMOSFERA / FUNDOS
   ============================================================ */

const Starfield = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const isMobile = width < 768;
    const count = isMobile ? 30 : 80;

    const particles: { x: number; y: number; radius: number; vx: number; vy: number; alpha: number }[] = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        alpha: Math.random(),
      });
    }

    let animationFrameId: number;
    let active = true;

    const updateActive = () => {
      // Só renderiza enquanto a hero está perto da viewport (economia de CPU)
      active = window.scrollY < height * 1.5 && !document.hidden;
    };

    const render = () => {
      if (active) {
        ctx.clearRect(0, 0, width, height);
        particles.forEach((p, i) => {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(197, 160, 89, ${p.alpha * 0.6})`;
          ctx.fill();
          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const distance = Math.hypot(p.x - p2.x, p.y - p2.y);
            if (distance < 120) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(197, 160, 89, ${0.1 * (1 - distance / 120)})`;
              ctx.stroke();
            }
          }
        });
      }
      animationFrameId = requestAnimationFrame(render);
    };
    render();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', updateActive, { passive: true });
    document.addEventListener('visibilitychange', updateActive);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', updateActive);
      document.removeEventListener('visibilitychange', updateActive);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none opacity-50 z-0" />;
};

const SacredGeometry = ({ opacity = 0.07 }: { opacity?: number }) => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none"
    viewBox="0 0 800 800"
    preserveAspectRatio="xMidYMid slice"
    style={{ opacity }}
  >
    <motion.g
      animate={{ rotate: 360 }}
      transition={{ duration: 240, repeat: Infinity, ease: 'linear' }}
      style={{ transformOrigin: '400px 400px' }}
      stroke="#8C6F35"
      strokeWidth="0.6"
      fill="none"
    >
      <circle cx="400" cy="400" r="80" />
      <circle cx="400" cy="320" r="80" />
      <circle cx="400" cy="480" r="80" />
      <circle cx="330" cy="360" r="80" />
      <circle cx="470" cy="360" r="80" />
      <circle cx="330" cy="440" r="80" />
      <circle cx="470" cy="440" r="80" />
      <circle cx="260" cy="400" r="80" />
      <circle cx="540" cy="400" r="80" />
      <circle cx="400" cy="240" r="80" />
      <circle cx="400" cy="560" r="80" />
      <circle cx="400" cy="400" r="160" />
      <circle cx="400" cy="400" r="240" />
      <circle cx="400" cy="400" r="320" />
    </motion.g>
  </svg>
);

const MysticLines = () => (
  <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" preserveAspectRatio="none" viewBox="0 0 1000 600">
    <defs>
      <linearGradient id="mysticGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="transparent" />
        <stop offset="50%" stopColor="#C5A059" stopOpacity="0.5" />
        <stop offset="100%" stopColor="transparent" />
      </linearGradient>
    </defs>
    <motion.path
      d="M0,300 Q250,200 500,300 T1000,300"
      stroke="url(#mysticGrad)"
      strokeWidth="1"
      fill="none"
      animate={{
        d: [
          "M0,300 Q250,200 500,300 T1000,300",
          "M0,300 Q250,400 500,300 T1000,300",
          "M0,300 Q250,200 500,300 T1000,300"
        ]
      }}
      transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
    />
  </svg>
);

/* Mandala ornada — usada como fundo etéreo dos Pilares */
const Mandala = () => {
  const points = (count: number, radius: number) =>
    Array.from({ length: count }).map((_, i) => {
      const angle = (i * Math.PI * 2) / count;
      return { x: 400 + Math.cos(angle) * radius, y: 400 + Math.sin(angle) * radius, angle };
    });

  const radial = points(24, 100);
  const radialOuter = points(24, 360);
  const petals = points(12, 220);
  const star = points(8, 340);

  return (
    <svg viewBox="0 0 800 800" className="w-full h-full" style={{ filter: 'blur(1.5px)' }}>
      <defs>
        <radialGradient id="mandalaFade">
          <stop offset="0%" stopColor="#C5A059" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#C5A059" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#C5A059" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="mandalaIndigo">
          <stop offset="0%" stopColor="#6b1d8f" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#6b1d8f" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Aura central indigo */}
      <circle cx="400" cy="400" r="280" fill="url(#mandalaIndigo)" />

      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 360, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '400px 400px' }}
        stroke="url(#mandalaFade)"
        strokeWidth="0.7"
        fill="none"
      >
        {/* Círculos concêntricos */}
        <circle cx="400" cy="400" r="100" />
        <circle cx="400" cy="400" r="180" />
        <circle cx="400" cy="400" r="260" />
        <circle cx="400" cy="400" r="340" />

        {/* Linhas radiais (2 níveis) */}
        {radial.map((p, i) => (
          <line key={`r${i}`} x1={p.x} y1={p.y} x2={radialOuter[i].x} y2={radialOuter[i].y} />
        ))}

        {/* Pétalas de lótus */}
        {petals.map((p, i) => (
          <ellipse
            key={`p${i}`}
            cx={p.x}
            cy={p.y}
            rx="22"
            ry="65"
            transform={`rotate(${(p.angle * 180) / Math.PI + 90} ${p.x} ${p.y})`}
          />
        ))}

        {/* Estrela octogonal */}
        {star.map((p, i) => {
          const next = star[(i + 3) % 8];
          return <line key={`s${i}`} x1={p.x} y1={p.y} x2={next.x} y2={next.y} />;
        })}

        {/* Centro: hexagrama */}
        {Array.from({ length: 6 }).map((_, i) => {
          const a = (i * Math.PI) / 3;
          const x1 = 400 + Math.cos(a) * 60;
          const y1 = 400 + Math.sin(a) * 60;
          const a2 = ((i + 2) * Math.PI) / 3;
          const x2 = 400 + Math.cos(a2) * 60;
          const y2 = 400 + Math.sin(a2) * 60;
          return <line key={`h${i}`} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
      </motion.g>

      {/* Contra-rotação suave */}
      <motion.g
        animate={{ rotate: -360 }}
        transition={{ duration: 480, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '400px 400px' }}
        stroke="#8C6F35"
        strokeOpacity="0.25"
        strokeWidth="0.4"
        fill="none"
      >
        <circle cx="400" cy="400" r="140" />
        <circle cx="400" cy="400" r="220" />
        <circle cx="400" cy="400" r="300" />
      </motion.g>
    </svg>
  );
};

/* ============================================================
   TRANSIÇÕES ENTRE SEÇÕES
   ============================================================ */

/* Suave: gradient longo, sem linha, quase imperceptível */
const SoftTransition = ({ darkToLight = false }: { darkToLight?: boolean }) => (
  <div
    className="relative w-full h-48 -my-1 z-10 pointer-events-none"
    style={{
      background: darkToLight
        ? 'linear-gradient(to bottom, #0c0512 0%, #1e092b 35%, #5a3a52 65%, #F4F0E8 100%)'
        : 'linear-gradient(to bottom, #F4F0E8 0%, #5a3a52 35%, #1e092b 65%, #0c0512 100%)'
    }}
  />
);

/* Ritual: gradient + linha mística forte e animada + estrela cadente */
const RitualDivider = ({ darkToLight = false }: { darkToLight?: boolean }) => (
  <div
    className="relative w-full h-44 -my-1 z-10 pointer-events-none overflow-hidden"
    style={{
      background: darkToLight
        ? 'linear-gradient(to bottom, #0c0512 0%, #1e092b 50%, #F4F0E8 100%)'
        : 'linear-gradient(to bottom, #F4F0E8 0%, #1e092b 50%, #0c0512 100%)'
    }}
  >
    {/* Glow ametista atrás da linha */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-32 bg-[radial-gradient(ellipse_at_center,_rgba(107,29,143,0.5)_0%,_transparent_70%)] blur-2xl" />

    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 200">
      <defs>
        <linearGradient id="ritualGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#C5A059" stopOpacity="0" />
          <stop offset="20%" stopColor="#C5A059" stopOpacity="0.7" />
          <stop offset="50%" stopColor="#D4B475" stopOpacity="1" />
          <stop offset="80%" stopColor="#C5A059" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#C5A059" stopOpacity="0" />
        </linearGradient>
        <filter id="ritualGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Sombra de glow (linha mais grossa, baixa opacidade) */}
      <motion.path
        d="M0,100 Q250,30 500,100 T1000,100"
        stroke="url(#ritualGrad)"
        strokeWidth="6"
        fill="none"
        opacity="0.45"
        filter="url(#ritualGlow)"
        animate={{
          d: [
            "M0,100 Q250,30 500,100 T1000,100",
            "M0,100 Q250,170 500,100 T1000,100",
            "M0,100 Q250,30 500,100 T1000,100"
          ]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Linha principal */}
      <motion.path
        d="M0,100 Q250,30 500,100 T1000,100"
        stroke="url(#ritualGrad)"
        strokeWidth="2.5"
        fill="none"
        animate={{
          d: [
            "M0,100 Q250,30 500,100 T1000,100",
            "M0,100 Q250,170 500,100 T1000,100",
            "M0,100 Q250,30 500,100 T1000,100"
          ]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Linha secundária (índigo, em contracanto) */}
      <motion.path
        d="M0,100 Q250,170 500,100 T1000,100"
        stroke="#6b1d8f"
        strokeWidth="1"
        fill="none"
        opacity="0.5"
        animate={{
          d: [
            "M0,100 Q250,170 500,100 T1000,100",
            "M0,100 Q250,30 500,100 T1000,100",
            "M0,100 Q250,170 500,100 T1000,100"
          ]
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Estrela cadente cruzando a linha */}
      <motion.circle
        r="3.5"
        fill="#D4B475"
        filter="url(#ritualGlow)"
        animate={{ cx: [-20, 1020], cy: [80, 120] }}
        transition={{ duration: 5, repeat: Infinity, repeatDelay: 7, ease: 'easeInOut' }}
      />
    </svg>
  </div>
);

/* ============================================================
   SLOT DE SCREENSHOT/VÍDEO (placeholder até receber MP4 real)
   ============================================================ */

const ScreenshotSlot = ({ label, dark = true }: { label: string; dark?: boolean }) => (
  <div className={`aspect-[16/10] rounded-xl border mb-6 flex items-center justify-center text-[10px] uppercase tracking-[0.25em] relative overflow-hidden transition-colors ${dark
      ? 'bg-gradient-to-br from-obsidian via-indigo-deep/40 to-obsidian border-gold/20 text-gold/40 group-hover:border-gold/40'
      : 'bg-gradient-to-br from-paper via-white to-paper border-gold/20 text-gold-deep/50'
    }`}>
    <div className={`absolute inset-0 ${dark ? 'bg-[radial-gradient(circle_at_center,_rgba(107,29,143,0.18)_0%,_transparent_70%)]' : ''}`} />
    <div className="absolute inset-0 flex items-center justify-center">
      <Hexagon className={`w-24 h-24 ${dark ? 'text-gold/10' : 'text-gold-deep/15'}`} />
    </div>
    <span className="relative z-10 font-medium">[ Vídeo · {label} ]</span>
  </div>
);

/* VideoSlot — toca um MP4 em loop autoplay, com glow gold e microinterações */
const VideoSlot = ({ src, label }: { src: string; label: string }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { margin: '-10%' });

  // Pausa quando sai da viewport (perf + bateria)
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (inView) v.play().catch(() => { });
    else v.pause();
  }, [inView]);

  return (
    <div className="aspect-[16/10] rounded-xl border border-gold/20 mb-6 relative overflow-hidden bg-obsidian group-hover:border-gold/50 transition-all duration-500">
      {/* Glow ametista atrás do vídeo */}
      <div className="absolute -inset-4 bg-[radial-gradient(ellipse_at_center,_rgba(107,29,143,0.4)_0%,_transparent_70%)] opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-700 pointer-events-none" />

      <video
        ref={ref}
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />

      {/* Vinheta interna pra integrar com o card */}
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 via-transparent to-transparent pointer-events-none" />

      {/* Borda animada de glow gold no hover */}
      <div className="absolute inset-0 rounded-xl ring-1 ring-gold/0 group-hover:ring-gold/40 transition-all duration-500 pointer-events-none" />

      {/* Label discreto no canto */}
      <div className="absolute bottom-3 left-3 text-[9px] uppercase tracking-[0.25em] text-ice/60 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-obsidian/40 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/10">
        {label}
      </div>
    </div>
  );
};

/* ============================================================
   HUD GLOBAL
   ============================================================ */

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold via-gold-light to-gold origin-left z-[60] pointer-events-none"
    />
  );
};

const StickyCTA = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const handler = () => setShow(window.scrollY > window.innerHeight * 0.8);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);
  return (
    <motion.a
      href="#planos"
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 24 }}
      style={{ pointerEvents: show ? 'auto' : 'none' }}
      transition={{ duration: 0.4 }}
      className="hidden md:flex fixed bottom-8 right-8 z-50 bg-gold text-obsidian px-6 py-3 rounded-full font-semibold uppercase tracking-[0.18em] text-xs items-center gap-2 shadow-2xl glow-button"
    >
      Ver meu mapa <Compass className="w-4 h-4" />
    </motion.a>
  );
};

/* ============================================================
   SEÇÕES
   ============================================================ */

/* Ornamento de canto — flourish sutil estilo moldura de carta premium */
const CornerFlourish = ({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) => {
  const transform = {
    tl: '',
    tr: 'scale(-1, 1)',
    bl: 'scale(1, -1)',
    br: 'scale(-1, -1)',
  }[position];

  const positionClass = {
    tl: 'top-6 left-6 md:top-10 md:left-10',
    tr: 'top-6 right-6 md:top-10 md:right-10',
    bl: 'bottom-6 left-6 md:bottom-10 md:left-10',
    br: 'bottom-6 right-6 md:bottom-10 md:right-10',
  }[position];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2, delay: 0.4 }}
      className={`absolute ${positionClass} w-20 h-20 md:w-28 md:h-28 pointer-events-none`}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <g
          transform={transform}
          style={{ transformOrigin: '50px 50px' }}
          stroke="#C5A059"
          strokeWidth="0.6"
          fill="none"
          opacity="0.45"
        >
          {/* L externo */}
          <path d="M 6,90 L 6,6 L 90,6" />
          {/* L interno paralelo */}
          <path d="M 14,72 L 14,14 L 72,14" opacity="0.55" />
          {/* Curl flourish */}
          <path d="M 30,30 Q 14,14 30,6" />
          <path d="M 30,30 Q 14,46 6,30" />
          {/* Diamante no canto */}
          <path d="M 6,6 m -2.5,0 l 2.5,-2.5 l 2.5,2.5 l -2.5,2.5 z" fill="#C5A059" fillOpacity="0.55" stroke="none" />
          {/* Pequenas marcas na continuação dos eixos */}
          <line x1="50" y1="14" x2="50" y2="20" opacity="0.4" />
          <line x1="14" y1="50" x2="20" y2="50" opacity="0.4" />
          {/* Ponto de luz interno */}
          <circle cx="30" cy="30" r="0.8" fill="#D4B475" opacity="0.7" stroke="none" />
        </g>
      </svg>
    </motion.div>
  );
};

/* Acento de meio de borda — pequeno losango gold */
const EdgeAccent = ({ position }: { position: 'top' | 'bottom' | 'left' | 'right' }) => {
  const cls = {
    top: 'top-3 md:top-5 left-1/2 -translate-x-1/2',
    bottom: 'bottom-3 md:bottom-5 left-1/2 -translate-x-1/2',
    left: 'left-3 md:left-5 top-1/2 -translate-y-1/2',
    right: 'right-3 md:right-5 top-1/2 -translate-y-1/2',
  }[position];

  return (
    <div className={`absolute ${cls} pointer-events-none`}>
      <svg width="14" height="14" viewBox="0 0 14 14">
        <polygon points="7,1 13,7 7,13 1,7" stroke="#C5A059" strokeWidth="0.6" fill="#C5A059" fillOpacity="0.3" opacity="0.5" />
      </svg>
    </div>
  );
};

/* Moldura completa: 4 cantos + 4 acentos + linhas finas de borda + linhas místicas atrás */
const HeroFrame = () => (
  <>
    {/* Linhas finas de borda — segmentadas, partindo dos cantos pra dentro */}
    <div className="absolute top-9 md:top-[3.25rem] left-32 w-32 h-px bg-gradient-to-r from-gold/30 to-transparent pointer-events-none hidden md:block" />
    <div className="absolute top-9 md:top-[3.25rem] right-32 w-32 h-px bg-gradient-to-l from-gold/30 to-transparent pointer-events-none hidden md:block" />
    <div className="absolute bottom-9 md:bottom-[3.25rem] left-32 w-32 h-px bg-gradient-to-r from-gold/30 to-transparent pointer-events-none hidden md:block" />
    <div className="absolute bottom-9 md:bottom-[3.25rem] right-32 w-32 h-px bg-gradient-to-l from-gold/30 to-transparent pointer-events-none hidden md:block" />
    <div className="absolute left-9 md:left-[3.25rem] top-32 w-px h-32 bg-gradient-to-b from-gold/30 to-transparent pointer-events-none hidden md:block" />
    <div className="absolute left-9 md:left-[3.25rem] bottom-32 w-px h-32 bg-gradient-to-t from-gold/30 to-transparent pointer-events-none hidden md:block" />
    <div className="absolute right-9 md:right-[3.25rem] top-32 w-px h-32 bg-gradient-to-b from-gold/30 to-transparent pointer-events-none hidden md:block" />
    <div className="absolute right-9 md:right-[3.25rem] bottom-32 w-px h-32 bg-gradient-to-t from-gold/30 to-transparent pointer-events-none hidden md:block" />

    {/* 4 ornamentos de canto */}
    <CornerFlourish position="tl" />
    <CornerFlourish position="tr" />
    <CornerFlourish position="bl" />
    <CornerFlourish position="br" />

    {/* 4 acentos de meio-borda */}
    <EdgeAccent position="top" />
    <EdgeAccent position="bottom" />
    <EdgeAccent position="left" />
    <EdgeAccent position="right" />

    {/* Linhas místicas etéreas no fundo — 5 curvas em alturas e ritmos diferentes */}
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      preserveAspectRatio="none"
      viewBox="0 0 1000 1000"
    >
      <defs>
        <linearGradient id="heroLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="transparent" />
          <stop offset="50%" stopColor="#C5A059" stopOpacity="0.45" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
        <linearGradient id="heroLineGradIndigo" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="transparent" />
          <stop offset="50%" stopColor="#9d4ec7" stopOpacity="0.35" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
      </defs>

      {/* Curva 1 — alta */}
      <motion.path
        d="M-50,150 Q300,300 600,180 T1050,160"
        stroke="url(#heroLineGrad)"
        strokeWidth="0.6"
        fill="none"
        opacity="0.5"
        animate={{
          d: [
            "M-50,150 Q300,300 600,180 T1050,160",
            "M-50,180 Q300,80 600,260 T1050,140",
            "M-50,150 Q300,300 600,180 T1050,160"
          ]
        }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Curva 2 — meio-alta, índigo */}
      <motion.path
        d="M-50,360 Q400,260 700,400 T1050,340"
        stroke="url(#heroLineGradIndigo)"
        strokeWidth="0.45"
        fill="none"
        opacity="0.45"
        animate={{
          d: [
            "M-50,360 Q400,260 700,400 T1050,340",
            "M-50,340 Q400,460 700,300 T1050,380",
            "M-50,360 Q400,260 700,400 T1050,340"
          ]
        }}
        transition={{ duration: 32, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Curva 3 — meio (atrás do título), bem fina */}
      <motion.path
        d="M-50,500 Q500,580 1050,480"
        stroke="url(#heroLineGrad)"
        strokeWidth="0.35"
        fill="none"
        opacity="0.3"
        animate={{
          d: [
            "M-50,500 Q500,580 1050,480",
            "M-50,520 Q500,420 1050,510",
            "M-50,500 Q500,580 1050,480"
          ]
        }}
        transition={{ duration: 38, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Curva 4 — meio-baixa */}
      <motion.path
        d="M-50,680 Q300,620 600,720 T1050,650"
        stroke="url(#heroLineGradIndigo)"
        strokeWidth="0.5"
        fill="none"
        opacity="0.4"
        animate={{
          d: [
            "M-50,680 Q300,620 600,720 T1050,650",
            "M-50,700 Q300,800 600,600 T1050,680",
            "M-50,680 Q300,620 600,720 T1050,650"
          ]
        }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Curva 5 — baixa */}
      <motion.path
        d="M-50,860 Q400,780 700,900 T1050,840"
        stroke="url(#heroLineGrad)"
        strokeWidth="0.5"
        fill="none"
        opacity="0.45"
        animate={{
          d: [
            "M-50,860 Q400,780 700,900 T1050,840",
            "M-50,830 Q400,940 700,760 T1050,870",
            "M-50,860 Q400,780 700,900 T1050,840"
          ]
        }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>

    {/* 3 feixes verticais sutis, pulsando em ritmos diferentes (efeito de "luz que atravessa") */}
    {[
      { left: '22%', delay: 0, duration: 11 },
      { left: '58%', delay: 4, duration: 14 },
      { left: '82%', delay: 7, duration: 12 },
    ].map((beam, i) => (
      <motion.div
        key={i}
        className="absolute top-0 bottom-0 w-px pointer-events-none"
        style={{
          left: beam.left,
          background: 'linear-gradient(to bottom, transparent 0%, rgba(197,160,89,0.25) 30%, rgba(157,78,199,0.2) 70%, transparent 100%)',
        }}
        animate={{ opacity: [0, 0.7, 0] }}
        transition={{
          duration: beam.duration,
          delay: beam.delay,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    ))}
  </>
);

const SectionHero = () => (
  <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden pt-28 pb-32">
    {/* Aura ametista de fundo */}
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-indigo-glow)_0%,_transparent_60%)] opacity-25 pointer-events-none blur-3xl" />

    {/* Moldura elegante nos cantos — estilo carta premium */}
    <HeroFrame />

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      className="z-10 text-center max-w-4xl mx-auto flex flex-col items-center"
    >
      <span className="text-gold uppercase tracking-[0.32em] text-[10px] sm:text-xs font-semibold mb-8 flex items-center gap-3 flex-wrap justify-center">
        <Sparkles className="w-3.5 h-3.5" />
        Desenho Humano · Cartas do Amor · Sinastria · Oráculo
        <Sparkles className="w-3.5 h-3.5" />
      </span>

      <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-ice mb-8 leading-[1.05] tracking-tight glow-text">
        SOULMAP.
        <br />
        <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-ice via-gold-light to-gold">
          O mapa que sua intuição já desenhou.
        </span>
      </h1>

      <p className="text-lg md:text-xl text-ice/70 font-light max-w-2xl mx-auto leading-relaxed mb-10">
        Seu Desenho Humano traduzido sem jargão. Sua Carta de Nascimento e o ciclo que ela abre no ano. Seus vínculos lidos com honestidade. E um Oráculo treinado em você, pronto a qualquer hora.
      </p>

      <motion.a
        href="#planos"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="relative px-10 py-4 bg-gold text-obsidian rounded-full font-semibold tracking-[0.18em] uppercase text-sm flex items-center gap-3 group overflow-hidden glow-button metallic-shine"
      >
        <span className="relative z-10">Ver meu mapa</span>
        <Compass className="w-4 h-4 relative z-10 transition-transform group-hover:rotate-45" />
      </motion.a>

      <div className="mt-6 text-ice/40 text-xs flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <span>7 dias de garantia</span>
        <span className="text-gold/40">·</span>
        <span>Sem fidelidade</span>
        <span className="text-gold/40">·</span>
        <span>Cancele em 1 clique</span>
      </div>
    </motion.div>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2, duration: 1 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
    >
      <span className="text-gold/40 text-[9px] uppercase tracking-[0.4em]">Continuar</span>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="w-[1px] h-8 bg-gradient-to-b from-gold/60 to-transparent"
      />
    </motion.div>
  </section>
);

const SectionPain = () => (
  <section className="relative paper-bg text-[#0c0512] py-32 px-6 z-10 overflow-hidden">
    <MysticLines />
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-20 items-center relative">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <span className="text-gold-deep uppercase tracking-[0.3em] text-[10px] font-semibold mb-6 inline-block">
          O ponto cego
        </span>

        <h2 className="font-serif text-4xl md:text-5xl lg:text-[3.5rem] font-semibold mb-8 leading-[1.1] tracking-tight">
          Você sabe a resposta antes de perguntar.
          <br />
          <span className="italic text-gold-deep">Só que aprendeu a duvidar dela.</span>
        </h2>

        <div className="space-y-5 text-base md:text-lg text-[#0c0512]/75 leading-relaxed font-light">
          <p>
            Tem uma voz dentro de você que acerta. Ela falou quando aquele relacionamento começou a ruir. Falou quando a oportunidade certa passou. Falou de novo essa semana — e você ignorou.
          </p>
          <p>
            Ninguém te ensinou a diferença entre intuição e medo. Entre o que vem da sua essência e o que vem do que esperam de você.
          </p>
          <p className="text-[#0c0512]">
            O SoulMap mapeia exatamente isso. A mecânica da sua energia, traduzida em direcionamento prático. Não pra te dizer o que fazer — pra você parar de duvidar do que já sabia.
          </p>
        </div>

      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative"
      >
        <div className="absolute -inset-6 bg-[radial-gradient(ellipse_at_center,_rgba(107,29,143,0.18)_0%,_transparent_70%)] blur-2xl pointer-events-none" />

        <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-gold/20 shadow-2xl shadow-purple-950/50">
          <div className="absolute inset-0">
            <BodygraphAnimation />
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const SectionPillars = () => {
  const pillars = [
    {
      icon: <Fingerprint className="w-6 h-6 text-gold" />,
      title: "Desenho Humano",
      subtitle: "Seu manual de operação.",
      desc: "Tipo, Autoridade, Centros e Perfil traduzidos sem jargão esotérico. Saiba como sua energia foi desenhada — e pare de tentar render no ritmo dos outros.",
      bullets: ["Os Tipos energéticos", "Sua Autoridade interna", "Os 9 Centros e o que cada um pede"],
      span: "lg:col-span-4",
      printLabel: "Mapa de Desenho Humano",
      videoSrc: "/videos/desenho-humano.mp4",
    },
    {
      icon: <Heart className="w-6 h-6 text-gold" />,
      title: "Cartas do Amor",
      subtitle: "Sua Carta de Nascimento, decodificada.",
      desc: "Um sistema milenar de 52 cartas, comprovado e estudado há séculos, aplicado à sua data de nascimento. Sua Carta, suas cartas do ano e o que cada fase pede.",
      bullets: ["Sua Carta de Nascimento", "As cartas do seu ciclo anual"],
      span: "lg:col-span-2",
      printLabel: "Tela de Cartas",
      videoSrc: "/videos/cartas-do-amor2.mp4",
    },
    {
      icon: <Users className="w-6 h-6 text-gold" />,
      title: "Sinastria",
      subtitle: "A leitura honesta dos vínculos.",
      desc: "Cadastre quem importa — parceiro, sócia, mãe — e veja onde há sinergia natural e onde há desgaste estrutural. Cruzamento de Cartas e Desenho de cada lado.",
      bullets: ["Vínculos ilimitados nos planos avançados"],
      span: "lg:col-span-2",
      printLabel: "Sinastria de vínculos",
      videoSrc: "/videos/sinastria.mp4",
    },
    {
      icon: <MessageCircle className="w-6 h-6 text-gold" />,
      title: "Oráculo",
      subtitle: "Seu conselheiro pessoal — calibrado em você.",
      desc: "Pergunte qualquer coisa. Responde com seu Desenho, suas Cartas e seus vínculos em mãos. Não é IA genérica — é um espelho técnico da sua mecânica energética.",
      bullets: ["Direcionamento na hora", "Calibrado no seu mapa, não no vácuo"],
      span: "lg:col-span-4",
      printLabel: "Conversa com o Oráculo",
      videoSrc: "/videos/oraculo.mp4",
    }
  ];

  return (
    <section className="py-32 px-6 relative z-10 overflow-hidden">
      {/* Aura ametista */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[radial-gradient(circle_at_center,_var(--color-indigo-glow)_0%,_transparent_70%)] opacity-20 blur-3xl pointer-events-none" />

      {/* Mandala etérea de fundo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1500px] h-[1500px] opacity-35 pointer-events-none">
        <Mandala />
      </div>

      {/* Vinheta sutil pra centralizar foco nos cards */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_var(--color-obsidian)_85%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-20">
          <span className="text-gold uppercase tracking-[0.4em] text-[10px] mb-4 inline-block">A Fundação</span>
          <h2 className="font-serif text-4xl md:text-5xl text-ice font-semibold leading-tight">Quatro pilares.<br /><span className="italic text-gold-light">Um único mapa.</span></h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-6 gap-6 auto-rows-fr">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className={`glass-dark p-8 rounded-3xl flex flex-col group hover:bg-obsidian/60 hover:border-gold/40 transition-all ${pillar.span}`}
            >
              <VideoSlot src={pillar.videoSrc} label={pillar.title} />

              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform border border-gold/20">
                  {pillar.icon}
                </div>
                <div>
                  <h3 className="font-serif text-2xl text-ice leading-tight">{pillar.title}</h3>
                  <h4 className="text-gold text-[11px] uppercase tracking-[0.2em] mt-1">{pillar.subtitle}</h4>
                </div>
              </div>

              <p className="text-ice/70 text-sm leading-relaxed mb-6 flex-1">{pillar.desc}</p>

              <ul className="space-y-2.5 pt-4 border-t border-white/5">
                {pillar.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs text-ice/80">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold mt-0.5 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ============================================================
   SECTION DEMO — substitui "How It Works"
   Loop animado em 3 fases: Mapeamento → Cálculo → Revelação
   ============================================================ */

const useTypewriter = (text: string, start: boolean, speed = 50) => {
  const [out, setOut] = useState('');
  useEffect(() => {
    if (!start) { setOut(''); return; }
    let i = 0;
    setOut('');
    const id = setInterval(() => {
      i++;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [start, text, speed]);
  return out;
};

const Bodygraph = ({ active }: { active: boolean }) => {
  // Layout simplificado dos 9 centros do Desenho Humano
  const nodes = [
    { x: 100, y: 25, defined: true, key: 'head' },
    { x: 100, y: 65, defined: false, key: 'ajna' },
    { x: 100, y: 110, defined: true, key: 'throat' },
    { x: 100, y: 155, defined: true, key: 'g' },
    { x: 145, y: 155, defined: false, key: 'heart' },
    { x: 100, y: 200, defined: true, key: 'sacral' },
    { x: 55, y: 200, defined: false, key: 'spleen' },
    { x: 145, y: 200, defined: true, key: 'solar' },
    { x: 100, y: 245, defined: false, key: 'root' },
  ];
  const channels: [number, number][] = [
    [0, 1], [1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [5, 7], [5, 8], [2, 6], [2, 7]
  ];

  return (
    <svg viewBox="0 0 200 270" className="w-44 h-60">
      <defs>
        <radialGradient id="goldNode">
          <stop offset="0%" stopColor="#D4B475" />
          <stop offset="100%" stopColor="#8C6F35" />
        </radialGradient>
        <filter id="nodeGlow">
          <feGaussianBlur stdDeviation="2" />
        </filter>
      </defs>

      {channels.map(([from, to], i) => (
        <motion.line
          key={i}
          x1={nodes[from].x} y1={nodes[from].y}
          x2={nodes[to].x} y2={nodes[to].y}
          stroke="#8C6F35"
          strokeWidth="1.2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={active ? { pathLength: 1, opacity: 0.5 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: 0.5, delay: i * 0.08 }}
        />
      ))}

      {nodes.map((n, i) => (
        <motion.g key={n.key}>
          {n.defined && (
            <motion.circle
              cx={n.x} cy={n.y} r="14"
              fill="url(#goldNode)"
              filter="url(#nodeGlow)"
              opacity="0.4"
              initial={{ scale: 0, opacity: 0 }}
              animate={active ? { scale: 1.4, opacity: 0.4 } : { scale: 0, opacity: 0 }}
              transition={{ duration: 0.6, delay: 1.2 + i * 0.1 }}
            />
          )}
          <motion.circle
            cx={n.x} cy={n.y} r="10"
            fill={n.defined ? '#C5A059' : 'transparent'}
            stroke="#8C6F35"
            strokeWidth="1.5"
            initial={{ scale: 0, opacity: 0 }}
            animate={active ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            transition={{ duration: 0.4, delay: 1 + i * 0.08, ease: 'backOut' }}
          />
        </motion.g>
      ))}
    </svg>
  );
};

const SectionDemo = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-25%' });
  // 4 sub-fases: 0 input · 1 cálculo · 2 mapa pronto · 3 ritual diário
  const [phase, setPhase] = useState<0 | 1 | 2 | 3>(0);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!inView) return;
    setPhase(0);
    const t1 = setTimeout(() => setPhase(1), 3500);
    const t2 = setTimeout(() => setPhase(2), 7000);
    const t3 = setTimeout(() => setPhase(3), 10500);
    const t4 = setTimeout(() => setCycle(c => c + 1), 17000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [inView, cycle]);

  const date = useTypewriter('12 / 03 / 1990', phase === 0, 60);
  const time = useTypewriter('14 : 32', phase === 0 && date.length >= 14, 70);
  const place = useTypewriter('São Paulo, BR', phase === 0 && time.length >= 7, 50);

  const calcSteps = ['Calculando seu Tipo...', 'Calibrando sua Autoridade...', 'Localizando sua Carta de Nascimento...', 'Mapeando seus Centros definidos...'];
  const [calcIdx, setCalcIdx] = useState(0);
  useEffect(() => {
    if (phase !== 1) { setCalcIdx(0); return; }
    const id = setInterval(() => setCalcIdx(i => (i + 1) % calcSteps.length), 850);
    return () => clearInterval(id);
  }, [phase]);

  const result = [
    { label: 'Tipo', value: 'Projetor' },
    { label: 'Autoridade', value: 'Esplênica' },
    { label: 'Carta de Nascimento', value: '7 de Copas' },
    { label: 'Centros definidos', value: '5 de 9' },
  ];

  // Áreas de foco (3 das 6 que existem na ferramenta)
  const focusAreas = [
    {
      icon: <Heart className="w-4 h-4" />,
      label: 'Amor',
      direction: 'Hoje pede pausa. Não force a conversa que ainda não está madura.',
      tone: 'rose',
    },
    {
      icon: <Briefcase className="w-4 h-4" />,
      label: 'Carreira',
      direction: 'Janela favorável das 10h às 13h. Use pra movimentar o que estava parado.',
      tone: 'gold',
    },
    {
      icon: <Coins className="w-4 h-4" />,
      label: 'Dinheiro',
      direction: 'Energia de revisão. Adie a decisão grande pra depois de quinta.',
      tone: 'indigo',
    },
  ];

  // 3 etapas visíveis (as sub-fases 0+1 colapsam em "Mapear")
  const visibleStep = phase < 2 ? 0 : phase === 2 ? 1 : 2;
  const steps = [
    { code: '01', label: 'Mapear', sub: 'uma vez' },
    { code: '02', label: 'Receber seu mapa', sub: 'pronto' },
    { code: '03', label: 'Diário', sub: 'todo dia muda' },
  ];

  const today = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <section ref={ref} className="relative paper-bg text-[#0c0512] py-32 px-6 z-10 overflow-hidden">
      <SacredGeometry opacity={0.06} />

      <div className="max-w-5xl mx-auto relative">
        <div className="text-center mb-16">
          <span className="text-gold-deep uppercase tracking-[0.4em] text-[10px] mb-4 inline-block">O processo · uso diário</span>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold leading-tight">A mecânica da clareza.</h2>
          <p className="text-[#0c0512]/65 mt-5 max-w-xl mx-auto leading-relaxed">
            Você gera o seu mapa <strong className="text-[#0c0512]">uma vez.</strong> A partir daí, todo dia ele volta com uma direção nova — para as <strong className="text-[#0c0512]">três áreas de foco</strong> que você escolher.
          </p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-3 mb-14 max-w-2xl mx-auto">
          {steps.map((s, i) => (
            <div key={i} className="flex items-center gap-3 flex-1">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{
                    backgroundColor: i <= visibleStep ? '#8C6F35' : 'transparent',
                    scale: i === visibleStep ? 1.15 : 1,
                  }}
                  transition={{ duration: 0.4 }}
                  className="w-3 h-3 rounded-full border-2 border-gold-deep shrink-0"
                />
                <div>
                  <span className={`text-[10px] uppercase tracking-[0.25em] font-semibold transition-colors block ${i === visibleStep ? 'text-gold-deep' : 'text-[#0c0512]/40'
                    }`}>
                    {s.code} {s.label}
                  </span>
                  <span className="text-[9px] text-[#0c0512]/40 italic">{s.sub}</span>
                </div>
              </div>
              {i < steps.length - 1 && (
                <div className="flex-1 h-[1px] bg-gold-deep/20 relative overflow-hidden">
                  <motion.div
                    animate={{ width: i < visibleStep ? '100%' : '0%' }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="absolute inset-y-0 left-0 bg-gold-deep"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Stage container */}
        <div className="relative bg-white/60 backdrop-blur-sm border border-gold-deep/15 rounded-[2rem] shadow-xl min-h-[480px] p-10 md:p-14 flex items-center justify-center overflow-hidden">

          {/* Decorative ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-8 border border-dashed border-gold-deep/15 rounded-full pointer-events-none"
          />

          <AnimatePresence mode="wait">
            {/* PHASE 0 — MAPEAMENTO */}
            {phase === 0 && (
              <motion.div
                key="phase-0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-md relative z-10"
              >
                <p className="text-center text-[10px] uppercase tracking-[0.3em] text-gold-deep/60 mb-8">
                  Você insere seus dados
                </p>
                <div className="space-y-4">
                  {[
                    { icon: <Calendar className="w-4 h-4" />, label: 'Data', value: date, full: '12 / 03 / 1990' },
                    { icon: <Clock className="w-4 h-4" />, label: 'Hora', value: time, full: '14 : 32' },
                    { icon: <MapPin className="w-4 h-4" />, label: 'Local', value: place, full: 'São Paulo, BR' },
                  ].map((field, i) => {
                    const complete = field.value.length === field.full.length && field.value.length > 0;
                    return (
                      <div key={i} className="flex items-center gap-4 bg-white border border-gold-deep/15 rounded-xl px-5 py-4 shadow-sm">
                        <div className="text-gold-deep/60">{field.icon}</div>
                        <div className="flex-1">
                          <div className="text-[9px] uppercase tracking-[0.25em] text-[#0c0512]/40 mb-1">{field.label}</div>
                          <div className="font-serif text-lg text-[#0c0512] tabular-nums">
                            {field.value || <span className="text-[#0c0512]/20">—</span>}
                            {field.value.length > 0 && field.value.length < field.full.length && (
                              <motion.span
                                animate={{ opacity: [1, 0, 1] }}
                                transition={{ duration: 0.8, repeat: Infinity }}
                                className="inline-block w-[2px] h-5 bg-gold-deep ml-0.5 align-middle"
                              />
                            )}
                          </div>
                        </div>
                        <motion.div
                          animate={{ scale: complete ? 1 : 0, opacity: complete ? 1 : 0 }}
                          transition={{ duration: 0.3 }}
                          className="text-gold-deep"
                        >
                          <CheckCircle2 className="w-5 h-5" />
                        </motion.div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* PHASE 1 — CÁLCULO */}
            {phase === 1 && (
              <motion.div
                key="phase-1"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center relative z-10"
              >
                <div className="relative">
                  {/* Ring atrás */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-[-30px] border-2 border-dashed border-gold-deep/20 rounded-full"
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-[-50px] border border-gold-deep/10 rounded-full"
                  />
                  <Bodygraph active={true} />

                  {/* Carta voando ao lado */}
                  <motion.div
                    initial={{ opacity: 0, x: 60, rotate: -10 }}
                    animate={{ opacity: 1, x: 100, rotate: 8 }}
                    transition={{ duration: 0.8, delay: 1.5, ease: 'easeOut' }}
                    className="absolute top-1/2 -translate-y-1/2 right-0 w-16 h-24 rounded-lg bg-gradient-to-br from-paper to-white border-2 border-gold-deep/30 shadow-2xl flex items-center justify-center"
                  >
                    <div className="text-center">
                      <div className="text-[8px] uppercase tracking-widest text-gold-deep/60">7 de</div>
                      <Heart className="w-6 h-6 text-gold-deep mx-auto my-1 fill-gold-deep/20" />
                      <div className="text-[8px] uppercase tracking-widest text-gold-deep/60">Copas</div>
                    </div>
                  </motion.div>
                </div>

                <div className="mt-10 h-6 overflow-hidden text-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={calcIdx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.4 }}
                      className="text-sm italic text-gold-deep font-serif"
                    >
                      {calcSteps[calcIdx]}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}

            {/* PHASE 2 — REVELAÇÃO DO MAPA */}
            {phase === 2 && (
              <motion.div
                key="phase-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="w-full relative z-10"
              >
                <p className="text-center text-[10px] uppercase tracking-[0.3em] text-gold-deep/60 mb-8">
                  Seu mapa · pronto pra sempre
                </p>

                <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
                  {result.map((r, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.5, delay: i * 0.12, ease: 'backOut' }}
                      className="bg-white border border-gold-deep/20 rounded-2xl px-6 py-5 shadow-md hover:shadow-xl hover:border-gold-deep/50 transition-all"
                    >
                      <div className="text-[9px] uppercase tracking-[0.25em] text-[#0c0512]/50 mb-2">{r.label}</div>
                      <div className="font-serif text-xl text-[#0c0512]">{r.value}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* PHASE 3 — RITUAL DIÁRIO (3 ÁREAS DE FOCO) */}
            {phase === 3 && (
              <motion.div
                key="phase-3"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7 }}
                className="w-full relative z-10"
              >
                <div className="text-center mb-8">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-deep/10 border border-gold-deep/20 text-gold-deep text-[10px] uppercase tracking-[0.3em] font-semibold mb-3"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-deep animate-pulse" />
                    Hoje · {today}
                  </motion.div>
                  <p className="font-serif italic text-base text-[#0c0512]/70">
                    Suas três áreas de foco · direcionamento de hoje
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-4 max-w-3xl mx-auto">
                  {focusAreas.map((area, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 + i * 0.18, ease: 'backOut' }}
                      className="bg-white border border-gold-deep/15 rounded-2xl p-5 shadow-md hover:shadow-xl hover:border-gold-deep/40 transition-all relative overflow-hidden group"
                    >
                      <div className="absolute top-0 right-0 w-20 h-20 bg-[radial-gradient(circle_at_top_right,_rgba(197,160,89,0.08)_0%,_transparent_70%)]" />

                      <div className="flex items-center gap-2 mb-3 relative">
                        <div className="w-8 h-8 rounded-full bg-gold-deep/10 flex items-center justify-center text-gold-deep">
                          {area.icon}
                        </div>
                        <span className="text-[10px] uppercase tracking-[0.25em] text-gold-deep font-semibold">
                          {area.label}
                        </span>
                      </div>

                      <p className="font-serif text-sm text-[#0c0512]/85 leading-relaxed italic relative">
                        "{area.direction}"
                      </p>

                      <div className="mt-4 pt-3 border-t border-gold-deep/10 flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-[#0c0512]/40 relative">
                        <Sparkles className="w-3 h-3" />
                        Calibrado no seu mapa
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2, duration: 0.8 }}
                  className="text-center text-xs text-[#0c0512]/45 mt-8 italic"
                >
                  Amanhã, novo direcionamento. Depois de amanhã também.
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Replay button */}
          <button
            onClick={() => setCycle(c => c + 1)}
            aria-label="Ver de novo"
            className="absolute bottom-5 right-5 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.25em] text-gold-deep/50 hover:text-gold-deep transition-colors"
          >
            <RotateCcw className="w-3 h-3" /> Ver de novo
          </button>
        </div>

        <p className="text-center text-[#0c0512]/45 text-xs mt-6 italic">
          Demonstração simulada. Você só insere os dados depois da assinatura.
        </p>
      </div>
    </section>
  );
};

/* ============================================================
   PRO WORKSPACE MOCK — animado, mostra o fluxo do profissional
   ============================================================ */

const proClients = [
  { id: 1, name: 'Mariana V.', type: 'Projetor', auth: 'Esplênica', card: '7 ♥', initial: 'M' },
  { id: 2, name: 'Carla T.', type: 'Manifestadora', auth: 'Ego', card: '3 ♠', initial: 'C' },
  { id: 3, name: 'Beatriz L.', type: 'Geradora', auth: 'Sacral', card: '9 ♦', initial: 'B' },
  { id: 4, name: 'Helena S.', type: 'Refletora', auth: 'Lunar', card: 'K ♥', initial: 'H' },
];

const ProWorkspaceMock = ({ phase }: { phase: 0 | 1 | 2 | 3 }) => {
  const selected = phase >= 1 ? proClients[0] : null;
  const linked = phase >= 2 ? proClients[1] : null;

  return (
    <div className="relative">
      {/* Glow de fundo */}
      <div className="absolute -inset-8 bg-[radial-gradient(ellipse_at_center,_var(--color-indigo-glow)_0%,_transparent_70%)] opacity-30 blur-3xl pointer-events-none" />

      <div className="relative bg-obsidian/90 border border-gold/25 rounded-[1.5rem] shadow-2xl glass-dark overflow-hidden">
        {/* Top bar */}
        <div className="h-10 bg-white/[0.03] border-b border-white/5 flex items-center px-4 gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
          <span className="ml-3 font-serif text-[11px] text-ice/50 tracking-[0.15em] italic">Workspace Profissional</span>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-[9px] uppercase tracking-[0.2em] text-ice/40">Ao vivo</span>
          </div>
        </div>

        {/* Body: 2-col layout */}
        <div className="grid grid-cols-[42%_58%] min-h-[440px]">

          {/* SIDEBAR — lista de clientes */}
          <div className="border-r border-white/5 p-4">
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="text-[9px] uppercase tracking-[0.25em] text-gold/60 font-semibold">
                Clientes <span className="text-ice/40">({phase >= 0 ? proClients.length : 0})</span>
              </span>
              <UserPlus className="w-3 h-3 text-gold/40" />
            </div>

            <div className="space-y-1.5">
              {proClients.map((c, i) => {
                const isSelected = selected?.id === c.id;
                const isLinked = linked?.id === c.id;
                return (
                  <motion.div
                    key={c.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.45, duration: 0.4 }}
                    className={`px-3 py-2.5 rounded-lg border transition-all ${isSelected
                        ? 'bg-gold/15 border-gold/50 shadow-[0_0_20px_rgba(197,160,89,0.2)]'
                        : isLinked
                          ? 'bg-indigo-glow/10 border-indigo-glow/40'
                          : 'bg-white/[0.02] border-transparent'
                      }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center font-serif text-xs shrink-0 ${isSelected ? 'bg-gold/30 text-gold' : isLinked ? 'bg-indigo-glow/30 text-ice' : 'bg-white/10 text-ice/60'
                        }`}>
                        {c.initial}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className={`text-xs font-medium truncate ${isSelected ? 'text-gold' : 'text-ice/85'}`}>
                          {c.name}
                        </div>
                        <div className="text-[9px] text-ice/40 mt-0.5 truncate">{c.type} · {c.auth}</div>
                      </div>
                      {isLinked && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="text-indigo-glow"
                        >
                          <Network className="w-3 h-3" />
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                );
              })}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ delay: 1.9 }}
                className="px-3 py-2 mt-2 text-[10px] text-ice/40 border border-dashed border-white/10 rounded-lg flex items-center gap-2"
              >
                <Plus className="w-3 h-3" /> Adicionar cliente
              </motion.div>
            </div>
          </div>

          {/* MAIN PANE */}
          <div className="p-5 relative overflow-hidden">
            <AnimatePresence mode="wait">
              {phase === 0 && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center h-full text-ice/30"
                >
                  <Hexagon className="w-14 h-14 mb-3 text-gold/15" />
                  <p className="text-[10px] uppercase tracking-[0.25em]">Selecione um cliente</p>
                </motion.div>
              )}

              {phase >= 1 && (
                <motion.div
                  key="detail"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-3.5"
                >
                  <div>
                    <div className="text-[9px] uppercase tracking-[0.25em] text-gold/60 mb-1">Em sessão</div>
                    <h3 className="font-serif text-2xl text-ice leading-tight">{selected?.name}</h3>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { label: 'Tipo', value: selected?.type },
                      { label: 'Autoridade', value: selected?.auth },
                      { label: 'Carta', value: selected?.card },
                    ].map((m, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="bg-white/5 border border-white/10 rounded-lg p-2.5"
                      >
                        <div className="text-[8px] uppercase tracking-[0.18em] text-ice/40 mb-0.5">{m.label}</div>
                        <div className="font-serif text-sm text-ice">{m.value}</div>
                      </motion.div>
                    ))}
                  </div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="bg-white/[0.03] border border-white/10 rounded-lg p-3 flex gap-3 items-start"
                  >
                    <div className="w-16 h-20 shrink-0 flex items-center justify-center">
                      <Bodygraph active={phase >= 1} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[9px] uppercase tracking-[0.2em] text-gold/60 mb-1">Notas · 25 abr</div>
                      <div className="text-[11px] text-ice/65 leading-relaxed font-light italic">
                        "Em fase de transição. Reagindo bem ao recorte de Tipo. Próxima: aprofundar Autoridade."
                      </div>
                    </div>
                  </motion.div>

                  {phase >= 2 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="bg-gradient-to-r from-indigo-glow/15 via-indigo-glow/8 to-gold/10 border border-indigo-glow/40 rounded-lg p-3"
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <Network className="w-3.5 h-3.5 text-gold" />
                        <span className="text-[9px] uppercase tracking-[0.2em] text-gold font-semibold">
                          Sinastria · {selected?.name.split(' ')[0]} × {linked?.name.split(' ')[0]}
                        </span>
                      </div>
                      <div className="text-[11px] text-ice/70 font-light leading-relaxed">
                        Compatibilidade alta · pontos de atrito: comunicação direta, ritmo de decisão.
                      </div>
                    </motion.div>
                  )}

                  <div className="flex gap-2 pt-1">
                    <motion.button
                      animate={{
                        backgroundColor: phase === 1 ? 'rgba(197,160,89,0.15)' : 'rgba(255,255,255,0.05)',
                        borderColor: phase === 1 ? 'rgba(197,160,89,0.5)' : 'rgba(255,255,255,0.1)',
                      }}
                      className="flex-1 px-3 py-2 rounded-lg text-[9px] uppercase tracking-[0.2em] font-medium border text-ice/70 flex items-center justify-center gap-1.5"
                    >
                      <Network className="w-3 h-3" />
                      Cruzar vínculo
                    </motion.button>
                    <motion.button
                      animate={{
                        backgroundColor: phase >= 3 ? '#C5A059' : 'rgba(255,255,255,0.05)',
                        color: phase >= 3 ? '#0c0512' : 'rgba(248,249,250,0.6)',
                        borderColor: phase >= 3 ? '#C5A059' : 'rgba(255,255,255,0.1)',
                        boxShadow: phase >= 3 ? '0 0 20px rgba(197,160,89,0.4)' : 'none',
                      }}
                      transition={{ duration: 0.5 }}
                      className="flex-1 px-3 py-2 rounded-lg text-[9px] uppercase tracking-[0.2em] font-semibold border flex items-center justify-center gap-1.5"
                    >
                      <FileText className="w-3 h-3" />
                      Gerar relatório
                    </motion.button>
                  </div>

                  {phase >= 3 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="flex items-center gap-2 text-[10px] text-gold-light italic"
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      Relatório PDF gerado · pronto pra sessão.
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

const SectionAuthority = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-25%' });
  const [phase, setPhase] = useState<0 | 1 | 2 | 3>(0);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!inView) return;
    setPhase(0);
    const t1 = setTimeout(() => setPhase(1), 4000);
    const t2 = setTimeout(() => setPhase(2), 7500);
    const t3 = setTimeout(() => setPhase(3), 11000);
    const t4 = setTimeout(() => setCycle(c => c + 1), 16000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [inView, cycle]);

  return (
    <section ref={ref} className="cv-auto py-32 px-6 relative z-10">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="order-2 lg:order-1"
        >
          <ProWorkspaceMock phase={phase} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="order-1 lg:order-2"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-gold uppercase tracking-[0.3em] text-[10px]">Para quem trabalha com pessoas</span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold text-[9px] uppercase tracking-[0.2em] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              Em breve
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-6 leading-tight text-ice">
            Uma ferramenta precisa <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-gold-light to-gold">o suficiente para guiar outros.</span>
          </h2>

          <p className="text-base md:text-lg text-ice/70 font-light mb-8 leading-relaxed">
            Múltiplos mapas. Vínculos cruzados. Notas de sessão e relatórios em PDF. Tudo num lugar só — pra você chegar na consulta com o cliente já mapeado.
          </p>

          <ul className="space-y-3 mb-10">
            {[
              'Workspace com todos os seus clientes',
              'Mapa completo de cada um (Desenho + Cartas)',
              'Sinastria entre clientes ou casais',
              'Notas, histórico e relatório automático',
            ].map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.3, duration: 0.5 }}
                className="flex items-start gap-3 text-ice/50"
              >
                <CheckCircle2 className="w-4 h-4 text-gold/40 mt-0.5 shrink-0" />
                <span className="text-sm leading-relaxed">{item}</span>
              </motion.li>
            ))}
          </ul>

          <div className="inline-flex items-center gap-3 py-3 px-6 rounded-full border border-gold/20 bg-gold/5 text-gold/40 text-xs font-semibold tracking-[0.2em] uppercase cursor-default select-none">
            <Briefcase className="w-4 h-4" />
            Em breve para profissionais
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const SectionSocialProof = () => {
  const testimonials = [
    {
      text: "Eu perdi anos tentando render num ritmo que não era o meu. O SoulMap me validou e a ferramenta diária me tira do pensamento excessivo. Decido mais rápido e duvido menos.",
      name: "Mariana V.",
      role: "Empreendedora"
    },
    {
      text: "Entender a sinastria com a minha sócia mudou tudo. Parei de ler as falas dela como ataque e entendi a dinâmica real da nossa comunicação. Salvou nosso negócio.",
      name: "Carla T.",
      role: "Estrategista"
    },
    {
      text: "Ter um conselheiro que entende como minha energia flui é absurdo. Consulto sempre que sinto travada numa decisão. O direcionamento vem na hora.",
      name: "Rodrigo F.",
      role: "Diretor Criativo"
    }
  ];

  return (
    <section className="cv-auto relative paper-bg text-[#0c0512] py-32 px-6 z-10 overflow-hidden">
      <MysticLines />
      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-20">
          <span className="text-gold-deep uppercase tracking-[0.4em] text-[10px] mb-4 inline-block">Quem já caminhou</span>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold leading-tight">A experiência de quem<br /><span className="italic text-gold-deep">navega com certeza.</span></h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.8 }}
              whileHover={{ y: -6 }}
              className="bg-white p-8 rounded-[1.5rem] relative border border-gold-deep/15 shadow-lg hover:shadow-2xl hover:border-gold-deep/40 transition-all duration-500 group overflow-hidden"
            >
              <Quote className="w-20 h-20 text-gold-deep/8 absolute -top-2 -right-2 group-hover:scale-110 transition-transform duration-700" />

              <div className="flex gap-1 mb-6 relative">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-gold-deep text-gold-deep" />)}
              </div>

              <p className="text-[#0c0512]/80 leading-relaxed mb-8 text-sm relative font-light italic min-h-[140px]">
                "{t.text}"
              </p>

              <div className="flex items-center gap-4 relative">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-gold/30 to-indigo-glow/30 border border-gold-deep/30 flex items-center justify-center font-serif text-[#0c0512] text-base">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-[#0c0512] font-semibold text-sm">{t.name}</div>
                  <div className="text-[#0c0512]/40 text-xs mt-0.5">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Modal de confirmação para planos anuais — evita compra por engano e
// dá opção clara de migrar pro mensal sem fechar a venda.
const AnnualConfirmModal = ({
  plan,
  onClose,
  onConfirm,
  onSwitchToMonthly,
}: {
  plan: {
    name: string;
    billedAnnually: string;
    priceAnnual: string;
    priceMonthly: string;
    savings: string;
    linkAnnual: string;
    linkMonthly: string;
  };
  onClose: () => void;
  onConfirm: () => void;
  onSwitchToMonthly: () => void;
}) => {
  const [agreed, setAgreed] = useState(false);

  // Cálculo: total anual se ela escolhesse o mensal — pra mostrar que sai mais caro
  const monthlyAsAnnual = (parseFloat(plan.priceMonthly.replace(',', '.')) * 12)
    .toFixed(2).replace('.', ',');

  // Trava o scroll do fundo enquanto o modal está aberto (mobile principalmente)
  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = original;
    };
  }, []);

  return createPortal(
    <div className="fixed inset-0 z-[200] overflow-y-auto overscroll-contain bg-black/80 backdrop-blur-sm">
      <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="relative max-w-md w-full glass-dark border border-gold/30 rounded-[2rem] p-6 sm:p-8"
        >
        <button
          onClick={onClose}
          aria-label="Fechar"
          className="absolute top-5 right-5 w-9 h-9 grid place-items-center rounded-full hover:bg-white/5 text-ice/60 hover:text-ice transition"
        >
          ✕
        </button>

        <p className="text-gold uppercase tracking-[0.3em] text-[10px] mb-3">
          ✦ Plano anual — {plan.name}
        </p>
        <h3 className="font-serif text-2xl text-ice mb-2 leading-tight">
          Confirme sua escolha.
        </h3>
        <p className="text-ice/60 text-sm mb-6 leading-relaxed">
          Você está contratando o plano <strong className="text-ice">anual</strong>.
          Confira os detalhes antes de seguir.
        </p>

        {/* Comparativo: anual vs mensal — sutil, deixa a matemática falar */}
        <div className="space-y-2 mb-5">
          {/* Anual — escolha atual, em destaque */}
          <div className="p-4 rounded-xl bg-gold/[0.07] border border-gold/35 relative">
            <div className="absolute top-3 right-3 text-[9px] font-bold uppercase tracking-widest text-gold">
              Sua escolha
            </div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full bg-gold shadow-[0_0_8px_rgba(197,160,89,0.7)]" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-gold">Anual</span>
            </div>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="font-serif text-2xl text-ice">R$ {plan.billedAnnually}</span>
              <span className="text-ice/50 text-xs">cobrados uma vez por ano</span>
            </div>
            <p className="text-[11px] text-ice/55 mt-1">
              (equivale a R$ {plan.priceAnnual}/mês)
            </p>
          </div>

          {/* Mensal — referência, em cinza */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/8">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full border border-white/30" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-ice/55">Também disponível: mensal</span>
            </div>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="font-serif text-lg text-ice/70">R$ {plan.priceMonthly}/mês</span>
              <span className="text-ice/40 text-xs">(R$ {monthlyAsAnnual} no ano)</span>
            </div>
          </div>
        </div>

        {/* Copy de reforço da economia */}
        <div className="mb-6 p-3 rounded-xl bg-gold/[0.05] border border-gold/15">
          <p className="text-[12px] text-ice/80 leading-relaxed">
            <Sparkles className="w-3.5 h-3.5 text-gold inline mb-0.5 mr-1" />
            Pagando à vista no plano anual, você economiza{" "}
            <strong className="text-gold">R$ {plan.savings}</strong> —{" "}
            quase 2 meses de SoulMap de graça.
          </p>
        </div>

        {/* Garantias */}
        <div className="space-y-2 mb-5 text-xs text-ice/55">
          <p className="flex items-start gap-2">
            <ShieldCheck className="w-3.5 h-3.5 mt-0.5 text-gold/70 shrink-0" />
            <span>7 dias de garantia. Reembolso integral sem perguntas.</span>
          </p>
          <p className="flex items-start gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 text-gold/70 shrink-0" />
            <span>Cancele a qualquer momento pela área de membros.</span>
          </p>
        </div>

        {/* Checkbox obrigatório */}
        <label className="flex items-start gap-3 mb-5 cursor-pointer group">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-1 w-4 h-4 accent-gold cursor-pointer shrink-0"
          />
          <span className="text-sm text-ice/80 leading-relaxed group-hover:text-ice transition">
            Entendi que será cobrado <strong className="text-ice">R$ {plan.billedAnnually}</strong>{" "}
            <strong className="text-ice">à vista</strong> e quero seguir no plano anual.
          </span>
        </label>

        {/* Ações */}
        <div className="flex flex-col gap-2.5">
          <button
            onClick={onConfirm}
            disabled={!agreed}
            className={`w-full py-4 rounded-full font-semibold uppercase tracking-[0.18em] text-xs transition-all flex items-center justify-center gap-2 ${
              agreed
                ? "bg-gold text-obsidian hover:bg-gold-light glow-button cursor-pointer"
                : "bg-white/5 text-ice/30 cursor-not-allowed"
            }`}
          >
            Confirmar e ir para pagamento
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            onClick={onSwitchToMonthly}
            className="w-full py-3 rounded-full text-ice/65 hover:text-gold text-xs uppercase tracking-[0.2em] font-semibold transition border border-white/10 hover:border-gold/40 hover:bg-white/[0.03]"
          >
            Prefiro o plano mensal
          </button>
        </div>
        </motion.div>
      </div>
    </div>,
    document.body
  );
};

interface Plan {
  name: string;
  desc: string;
  priceMonthly: string;
  priceAnnual: string;
  billedAnnually: string;
  savings: string;
  target: string;
  features: string[];
  highlight: string;
  recommended: boolean;
  linkMonthly: string;
  linkAnnual: string;
}

const SectionPricing = () => {
  const [isAnnual, setIsAnnual] = useState(true);
  const [confirmModal, setConfirmModal] = useState<Plan | null>(null);

  const plans: Plan[] = [
    {
      name: "O Despertar",
      desc: "O início da sua clareza.",
      priceMonthly: "39,90",
      priceAnnual: "27,90",
      billedAnnually: "334,80",
      savings: "144,00",
      target: "Pra quem precisa entender a si mesma antes de tentar entender o mundo.",
      features: [
        "Sua Carta de Nascimento + Desenho Humano completos",
        "Direcionamentos diários personalizados",
        "Foco total no seu campo (sem terceiros)"
      ],
      highlight: "Aqui você para de se confundir consigo mesma.",
      recommended: false,
      linkMonthly: "https://buy.stripe.com/eVq6oJ1K1gJ50tPan65sA00",
      linkAnnual: "https://buy.stripe.com/14AdRbagx78vfoJfHq5sA01"
    },
    {
      name: "A Sacerdotisa",
      desc: "O domínio das suas relações.",
      priceMonthly: "79,90",
      priceAnnual: "67,90",
      billedAnnually: "814,80",
      savings: "144,00",
      target: "Pra quem já se entendeu e precisa navegar o outro.",
      features: [
        "Tudo do Despertar",
        "Sinastria com até 3 vínculos",
        "Oráculo com 5 acessos por dia"
      ],
      highlight: "Você deixa de se perder nas relações.",
      recommended: false,
      linkMonthly: "https://buy.stripe.com/4gM3cxdsJ1ObfoJan65sA02",
      linkAnnual: "https://buy.stripe.com/6oU7sN60hboL7Wh1QA5sA03"
    },
    {
      name: "A Imperatriz",
      desc: "A vida alinhada com consciência.",
      priceMonthly: "89,90",
      priceAnnual: "77,90",
      billedAnnually: "934,80",
      savings: "144,00",
      target: "Pra quem quer fluidez, velocidade e profundidade no dia a dia.",
      features: [
        "Tudo da Sacerdotisa",
        "Até 10 vínculos ativos",
        "Oráculo expandido (20 acessos por dia)",
        "Integração com WhatsApp"
      ],
      highlight: "A clareza passa a te acompanhar.",
      recommended: true,
      linkMonthly: "https://buy.stripe.com/7sY6oJ3S91ObgsN52M5sA04",
      linkAnnual: "https://buy.stripe.com/28E6oJbkBfF17Wh2UE5sA05"
    }
  ];

  return (
    <section id="planos" className="cv-auto py-32 px-6 relative z-10 bg-obsidian">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,_var(--color-indigo-glow)_0%,_transparent_70%)] opacity-15 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-12">
          <span className="text-gold uppercase tracking-[0.4em] text-[10px] mb-4 inline-block">O Investimento</span>
          <h2 className="font-serif text-4xl md:text-6xl text-ice font-semibold leading-tight mb-6">Escolha o seu nível de acesso.</h2>

          {/* Toggle Mensal/Anual — segmented control premium */}
          <div className="flex flex-col items-center gap-3 mt-10 relative">
            {/* Microtexto guia */}
            <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-gold/70">
              ✦ Escolha sua frequência
            </span>

            {/* Container do toggle com glow externo + breathe */}
            <div className="relative">
              {/* Aura/glow externo pulsando ao redor do toggle todo */}
              <div
                className="absolute -inset-3 rounded-full pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse at center, rgba(197,160,89,0.22) 0%, transparent 70%)',
                  animation: 'pricing-toggle-glow 4s ease-in-out infinite',
                  filter: 'blur(12px)',
                }}
                aria-hidden="true"
              />

              {/* Segmented control */}
              <div
                role="tablist"
                aria-label="Frequência de cobrança"
                className="relative inline-flex items-center p-1.5 rounded-full bg-obsidian/80 backdrop-blur-md border-2 border-gold/40"
                style={{
                  boxShadow: '0 0 25px rgba(197,160,89,0.2), inset 0 0 15px rgba(197,160,89,0.05)',
                }}
              >
                {/* Indicador deslizante dourado (preenche o segmento ativo) */}
                <div
                  className="absolute top-1.5 bottom-1.5 rounded-full bg-gradient-to-r from-gold via-gold-light to-gold transition-all duration-500 ease-out"
                  style={{
                    left: isAnnual ? '50%' : '0.375rem',
                    right: isAnnual ? '0.375rem' : '50%',
                    boxShadow: '0 0 18px rgba(197,160,89,0.6), 0 2px 6px rgba(0,0,0,0.3)',
                  }}
                  aria-hidden="true"
                />

                {/* Segmento MENSAL */}
                <button
                  role="tab"
                  aria-selected={!isAnnual}
                  onClick={() => setIsAnnual(false)}
                  className={`relative z-10 px-7 sm:px-9 py-3 rounded-full text-xs font-bold uppercase tracking-[0.25em] transition-colors duration-300 ${
                    !isAnnual ? 'text-obsidian' : 'text-ice/55 hover:text-ice/80'
                  }`}
                >
                  Mensal
                </button>

                {/* Segmento ANUAL */}
                <button
                  role="tab"
                  aria-selected={isAnnual}
                  onClick={() => setIsAnnual(true)}
                  className={`relative z-10 px-7 sm:px-9 py-3 rounded-full text-xs font-bold uppercase tracking-[0.25em] transition-colors duration-300 flex items-center gap-2 ${
                    isAnnual ? 'text-obsidian' : 'text-ice/55 hover:text-ice/80'
                  }`}
                >
                  Anual
                  {/* Mini-tag de economia inline, dentro do segmento ativo */}
                  <span
                    className={`text-[9px] font-bold uppercase tracking-wider transition-opacity duration-300 ${
                      isAnnual ? 'opacity-100 text-obsidian/80' : 'opacity-0'
                    }`}
                  >
                    • -R$144
                  </span>
                </button>
              </div>

              {/* Sparkles micro-orbitando o toggle quando anual está ativo */}
              {isAnnual && (
                <>
                  <span
                    className="absolute -top-2 right-4 w-1.5 h-1.5 rounded-full bg-gold pointer-events-none"
                    style={{ animation: 'pricing-sparkle-1 3.2s ease-in-out infinite', boxShadow: '0 0 8px rgba(197,160,89,1)' }}
                    aria-hidden="true"
                  />
                  <span
                    className="absolute -bottom-2 right-10 w-1 h-1 rounded-full bg-gold-light pointer-events-none"
                    style={{ animation: 'pricing-sparkle-2 4.4s ease-in-out infinite', boxShadow: '0 0 6px rgba(212,180,117,1)' }}
                    aria-hidden="true"
                  />
                  <span
                    className="absolute top-1/2 -right-3 w-1 h-1 rounded-full bg-gold pointer-events-none"
                    style={{ animation: 'pricing-sparkle-3 5.2s ease-in-out infinite', boxShadow: '0 0 5px rgba(197,160,89,0.9)' }}
                    aria-hidden="true"
                  />
                  <span
                    className="absolute -top-1 left-6 w-[3px] h-[3px] rounded-full bg-gold-light pointer-events-none"
                    style={{ animation: 'pricing-sparkle-2 4s ease-in-out infinite reverse', boxShadow: '0 0 5px rgba(212,180,117,0.9)' }}
                    aria-hidden="true"
                  />
                </>
              )}
            </div>

            {/* Badge externo "Economize R$ 144" — destaque adicional logo abaixo */}
            <div className="relative h-7 mt-1">
              <div
                className={`absolute left-1/2 -translate-x-1/2 transition-all duration-500 ease-out ${
                  isAnnual ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
                }`}
              >
                <span
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-gold bg-gold/12 px-4 py-1.5 rounded-full border border-gold/40 whitespace-nowrap"
                  style={{ boxShadow: '0 0 20px rgba(197,160,89,0.25)' }}
                >
                  <Sparkles className="w-3 h-3" />
                  Economize R$ 144 no ano
                </span>
              </div>
            </div>

            {/* Keyframes inline das animações deste toggle */}
            <style>{`
              @keyframes pricing-toggle-glow {
                0%, 100% { opacity: 0.7; transform: scale(1); }
                50%      { opacity: 1;   transform: scale(1.08); }
              }
              @keyframes pricing-breathe {
                0%, 100% { transform: scale(1); opacity: 0.9; }
                50%      { transform: scale(1.15); opacity: 1; }
              }
              @keyframes pricing-sparkle-1 {
                0%, 100% { transform: translate(0, 0) scale(0.6); opacity: 0.4; }
                30%      { transform: translate(4px, -3px) scale(1); opacity: 1; }
                60%      { transform: translate(-2px, -5px) scale(0.8); opacity: 0.7; }
              }
              @keyframes pricing-sparkle-2 {
                0%, 100% { transform: translate(0, 0) scale(0.5); opacity: 0.3; }
                40%      { transform: translate(-4px, 3px) scale(1); opacity: 1; }
                70%      { transform: translate(3px, 4px) scale(0.7); opacity: 0.6; }
              }
              @keyframes pricing-sparkle-3 {
                0%, 100% { transform: translate(0, 0) scale(0.4); opacity: 0.2; }
                50%      { transform: translate(3px, -2px) scale(1); opacity: 0.9; }
              }
            `}</style>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10 lg:items-stretch">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -8 }}
              className={`relative flex flex-col p-8 rounded-[2rem] transition-all duration-300 ${plan.recommended
                  ? "bg-gradient-to-b from-[#1a1a2e] to-obsidian border-2 border-gold glow-gold shadow-2xl lg:scale-[1.03] z-10 breathe"
                  : "glass-dark hover:bg-obsidian/80 border border-white/10"
                }`}
            >
              {plan.recommended && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gold text-obsidian px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.25em] shadow-lg">
                  Mais escolhido
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-serif text-3xl text-ice mb-2">{plan.name}</h3>
                <p className="text-gold text-[10px] uppercase tracking-[0.25em] min-h-[28px]">{plan.desc}</p>
              </div>

              <div className="mb-8 pb-8 border-b border-white/10">
                {/* Badge "cobrança única" — só aparece no anual, sutilmente no topo */}
                <div className={`mb-2 transition-all duration-300 ${isAnnual ? 'opacity-100 h-5' : 'opacity-0 h-0 overflow-hidden'}`}>
                  <span className="inline-block text-[9px] font-bold uppercase tracking-[0.25em] text-gold bg-gold/10 px-2.5 py-0.5 rounded-full border border-gold/25">
                    ✦ Cobrança única anual
                  </span>
                </div>

                {/* Preço grande (mensal equivalente quando anual, mensal puro quando mensal) */}
                <div className="flex items-baseline gap-1">
                  <span className="text-ice/50 text-xl font-medium">R$</span>
                  <span className="text-5xl font-serif text-ice">
                    {isAnnual ? plan.priceAnnual : plan.priceMonthly}
                  </span>
                  <span className="text-ice/50 text-sm">/mês</span>
                </div>

                {/* Detalhe sob o preço */}
                <div className={`mt-2 transition-opacity duration-300 ${isAnnual ? 'opacity-100' : 'opacity-100'}`}>
                  {isAnnual ? (
                    <div className="space-y-0.5">
                      <p className="text-xs text-ice/60 italic">
                        R$ {plan.billedAnnually} cobrados de uma vez por ano
                      </p>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-gold/80">
                        ✦ Economize R$ {plan.savings} vs. mensal
                      </p>
                    </div>
                  ) : (
                    <p className="text-xs text-ice/40 italic">
                      cobrança recorrente mensal
                    </p>
                  )}
                </div>

                <p className="text-sm text-ice/60 mt-4 min-h-[44px] leading-relaxed">{plan.target}</p>
              </div>

              <ul className="space-y-3.5 mb-8 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-ice/85">
                    <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${plan.recommended ? 'text-gold' : 'text-ice/40'}`} />
                    <span className="text-sm leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <div className={`p-4 rounded-xl mb-6 text-sm italic font-serif flex gap-3 ${plan.recommended ? 'bg-gold/10 text-gold border border-gold/20' : 'bg-white/5 text-ice/60'
                  }`}>
                  <Sparkles className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{plan.highlight}</span>
                </div>

                {isAnnual ? (
                  /* Anual: passa por modal de confirmação obrigatório */
                  <button
                    onClick={() => setConfirmModal(plan)}
                    className={`w-full py-4 rounded-full font-semibold uppercase tracking-[0.18em] text-xs transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer ${plan.recommended
                        ? 'bg-gold text-obsidian hover:bg-gold-light glow-button'
                        : 'bg-white/5 text-ice hover:bg-white/10 border border-white/10 hover:border-gold/40'
                      }`}
                  >
                    Selecionar plano
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                ) : (
                  /* Mensal: vai direto pro Stripe — sem confirmação extra */
                  <a
                    href={plan.linkMonthly}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-4 rounded-full font-semibold uppercase tracking-[0.18em] text-xs transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer ${plan.recommended
                        ? 'bg-gold text-obsidian hover:bg-gold-light glow-button'
                        : 'bg-white/5 text-ice hover:bg-white/10 border border-white/10 hover:border-gold/40'
                      }`}
                  >
                    Selecionar plano
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>
                )}

                <div className="mt-4 flex items-center justify-center gap-2 text-[10px] text-ice/40 uppercase tracking-[0.2em]">
                  <ShieldCheck className="w-3 h-3 text-gold/60" />
                  7 dias de garantia · risco zero
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto mb-12 relative"
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-gold/25 bg-gradient-to-br from-[#141428] to-obsidian p-8 md:p-10">
            <div className="absolute top-0 right-0 p-8 opacity-[0.06] pointer-events-none">
              <Briefcase className="w-32 h-32 text-gold" />
            </div>

            <div className="relative grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-8 items-center">
              <div>
                <span className="text-gold uppercase tracking-[0.35em] text-[10px] mb-3 inline-flex items-center gap-2">
                  <Briefcase className="w-3.5 h-3.5" /> Para profissionais
                </span>
                <h3 className="font-serif text-2xl md:text-3xl text-ice mb-3 leading-tight">
                  É terapeuta, psicanalista, astróloga ou guia?
                </h3>
                <p className="text-ice/65 text-sm leading-relaxed mb-5">
                  Atenda seus próprios clientes com Mapa, Cartas, Oráculo e Sinastria — tudo isolado por cliente, sem misturar com a sua conta pessoal.
                </p>
                <ul className="space-y-2.5">
                  {[
                    "Clientes ilimitados",
                    "Mapa, Cartas e Oráculo dedicados a cada cliente",
                    "Até 10 vínculos e 20 perguntas/dia por cliente",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-ice/80 text-sm">
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-gold" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8 space-y-4">
                <a
                  href="https://buy.stripe.com/8x2bJ3dsJ0K74K552M5sA08"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-4 rounded-full font-semibold uppercase tracking-[0.18em] text-xs bg-gold text-obsidian hover:bg-gold-light glow-button transition-all duration-300"
                >
                  Assinar mensal — R$ 99,90/mês
                </a>
                <a
                  href="https://buy.stripe.com/aFafZj0FXakH4K57aU5sA09"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-4 rounded-full font-semibold uppercase tracking-[0.18em] text-xs bg-white/5 text-ice hover:bg-white/10 border border-white/10 hover:border-gold/40 transition-all duration-300"
                >
                  Assinar anual — R$ 1.018,90/ano
                </a>
                <p className="text-center text-[11px] text-ice/40">
                  No anual, equivale a R$ 84,91/mês — cobrança única.
                </p>
                <div className="flex items-center justify-center gap-2 text-[10px] text-ice/40 uppercase tracking-[0.2em] pt-1">
                  <ShieldCheck className="w-3 h-3 text-gold/60" />
                  7 dias de garantia · risco zero
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center border border-white/10 bg-white/5 rounded-2xl p-6 backdrop-blur-sm"
        >
          <p className="text-ice/70 text-sm leading-relaxed">
            <span className="text-gold font-semibold tracking-[0.25em] uppercase text-[10px] block mb-3">A matemática da clareza</span>
            Uma sessão com um terapeuta ou leitor de mapa custa, em média, entre R$ 250 e R$ 600. No SoulMap você tem o seu Desenho, suas Cartas, sua Sinastria e um Oráculo calibrado em você — disponível a qualquer hora, <strong className="text-ice">por uma fração disso.</strong>
          </p>
        </motion.div>
      </div>

      {/* Modal de confirmação para planos anuais */}
      {confirmModal && (
        <AnnualConfirmModal
          plan={confirmModal}
          onClose={() => setConfirmModal(null)}
          onConfirm={() => {
            window.open(confirmModal.linkAnnual, '_blank', 'noopener,noreferrer');
            setConfirmModal(null);
          }}
          onSwitchToMonthly={() => {
            window.open(confirmModal.linkMonthly, '_blank', 'noopener,noreferrer');
            setConfirmModal(null);
          }}
        />
      )}
    </section>
  );
};

const SectionGuarantee = () => (
  <section className="pt-12 pb-32 px-6 relative z-10">
    <div className="max-w-4xl mx-auto glass-dark bg-gradient-to-br from-[#1e092b] to-[#0c0512] border border-gold/40 rounded-[2rem] p-10 md:p-16 text-center relative overflow-hidden shadow-2xl">
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-indigo-glow/20 rounded-full blur-3xl pointer-events-none" />

      <ShieldCheck className="w-14 h-14 text-gold mx-auto mb-8 relative z-10" />
      <h2 className="font-serif text-3xl md:text-5xl text-ice mb-6 relative z-10 leading-tight">
        A garantia da<br /><span className="italic text-gold">absoluta certeza.</span>
      </h2>
      <p className="text-ice/70 text-lg leading-relaxed max-w-2xl mx-auto mb-10 relative z-10 font-light">
        Assine, estude o seu mapa, consulte o Oráculo. Se em <strong className="text-ice">7 dias</strong> você não sentir uma melhora nítida na clareza das suas decisões, basta um clique e 100% do seu investimento volta — via Pix ou estorno. Sem pergunta, sem enrolação.
      </p>

      <div className="inline-flex items-center justify-center gap-3 text-gold text-xs uppercase tracking-[0.3em] font-semibold bg-gold/10 px-6 py-3 rounded-full border border-gold/20 relative z-10">
        <Zap className="w-3.5 h-3.5 fill-gold text-gold" />
        Risco zero. Certeza total.
      </div>
    </div>
  </section>
);

const FaqItem = ({ q, a }: { q: string; a: string; key?: any }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gold-deep/10 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
      >
        <span className="font-serif text-lg text-[#0c0512] group-hover:text-gold-deep transition-colors pr-8">
          {q}
        </span>
        <div className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${isOpen ? 'bg-gold-deep border-gold-deep' : 'border-gold-deep/30'}`}>
          <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180 text-paper' : 'text-gold-deep'}`} />
        </div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden"
        transition={{ duration: 0.3 }}
      >
        <p className="pb-6 text-[#0c0512]/70 leading-relaxed text-sm font-light max-w-2xl">
          {a}
        </p>
      </motion.div>
    </div>
  );
};

const SectionFAQ = () => {
  const faqs = [
    { q: "Eu preciso entender de astrologia ou Desenho Humano para usar?", a: "Não. A plataforma foi desenhada justamente para eliminar a complexidade. Nós processamos os seus dados e traduzimos a leitura em orientações táticas — sem termos esotéricos confusos." },
    { q: "As Cartas do Amor são tarot tradicional?", a: "Não. É um sistema de 52 cartas, comprovado e estudado há séculos, que combina numerologia e leitura simbólica. Sua Carta de Nascimento é definida pela sua data — não há tiragem nem leitura intuitiva. É matemática fixa." },
    { q: "Como funciona o Oráculo?", a: "É um conselheiro contínuo. Foi parametrizado com as coordenadas do seu Desenho Humano, suas Cartas e seus vínculos. Quando você se depara com uma decisão, ele responde com o seu mapa em mãos — não no vácuo." },
    { q: "Como funciona a Sinastria?", a: "Você cadastra a pessoa (data de nascimento basta). O sistema cruza sua Carta + Desenho com os dela e mostra onde há sinergia natural e onde haverá desgaste estrutural — com leitura prática de uso no dia a dia." },
    { q: "E se eu não souber a hora exata do meu nascimento?", a: "O sistema funciona com aproximação. Boa parte do seu mapa não depende da hora exata, e orientamos como ajustar depois caso descubra o horário com mais precisão." },
    { q: "Existe fidelidade ou contrato?", a: "Não. Você fica totalmente livre para pausar, alterar o seu plano ou cancelar a qualquer momento direto pela área de membros — em um clique." },
    { q: "Meus dados estão seguros?", a: "Sim. Os seus dados são usados exclusivamente para gerar o seu mapa e calibrar o Oráculo. Não compartilhamos com terceiros e você pode solicitar exclusão a qualquer momento." }
  ];

  return (
    <section className="cv-auto relative paper-bg text-[#0c0512] py-32 px-6 z-10 overflow-hidden">
      <SacredGeometry opacity={0.05} />
      <div className="max-w-3xl mx-auto relative">
        <div className="text-center mb-16">
          <span className="text-gold-deep uppercase tracking-[0.4em] text-[10px] mb-4 inline-block">Clareza absoluta</span>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold leading-tight">Dúvidas frequentes.</h2>
        </div>

        <div className="bg-white/60 backdrop-blur-sm border border-gold-deep/15 rounded-[2rem] p-8 text-left shadow-xl">
          {faqs.map((f, i) => <FaqItem key={i} q={f.q} a={f.a} />)}
        </div>
      </div>
    </section>
  );
};

const SectionFinalCTA = () => (
  <section className="cv-auto py-32 px-6 relative z-10 text-center overflow-hidden">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-[radial-gradient(circle_at_center,_var(--color-indigo-glow)_0%,_transparent_60%)] opacity-25 blur-3xl pointer-events-none" />

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="max-w-3xl mx-auto relative"
    >
      <Compass className="w-12 h-12 text-gold mx-auto mb-8" />
      <h2 className="font-serif text-5xl md:text-7xl text-ice font-semibold leading-[1.05] mb-6">
        Você já sabe.
        <br />
        <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-ice via-gold-light to-gold">Só falta abrir o mapa.</span>
      </h2>

      <p className="text-ice/60 text-lg max-w-xl mx-auto mb-12 font-light">
        Sete dias de garantia. Cancele em um clique. O que muda agora é a confiança com que você decide.
      </p>

      <motion.a
        href="#planos"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="px-10 py-4 bg-gold text-obsidian rounded-full font-semibold tracking-[0.18em] uppercase text-sm inline-flex items-center gap-3 group glow-button metallic-shine"
      >
        Ver meu mapa
        <Compass className="w-4 h-4 transition-transform group-hover:rotate-45" />
      </motion.a>

      <div className="mt-6 text-ice/40 text-xs flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <span>7 dias de garantia</span>
        <span className="text-gold/40">·</span>
        <span>Sem fidelidade</span>
        <span className="text-gold/40">·</span>
        <span>Cancele em 1 clique</span>
      </div>
    </motion.div>
  </section>
);

const Footer = () => (
  <footer id="contato" className="border-t border-white/10 bg-[#020205] py-16 px-6 relative z-10">
    <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 mb-10">
      <div>
        <span className="font-serif text-2xl font-bold text-ice tracking-wider flex items-center gap-2 mb-3">
          <Hexagon className="text-gold w-6 h-6" /> SOULMAP
        </span>
        <p className="text-ice/40 text-sm leading-relaxed max-w-xs">A tradução da sua intuição em clareza. Ferramenta de precisão energética.</p>
      </div>

      <div>
        <h4 className="text-gold uppercase tracking-[0.25em] text-[10px] font-semibold mb-4">Plataforma</h4>
        <ul className="space-y-2 text-ice/60 text-sm">
          <li><a href="#planos" className="hover:text-gold transition-colors">Planos</a></li>
          <li><a href="https://app.soulmap.com.br/" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">Entrar</a></li>
          <li><a href="#" className="hover:text-gold transition-colors">Garantia</a></li>
        </ul>
      </div>

      <div>
        <h4 className="text-gold uppercase tracking-[0.25em] text-[10px] font-semibold mb-4">Profissionais</h4>
        <p className="text-ice/60 text-sm leading-relaxed mb-3">É terapeuta, psicanalista ou guia?</p>
        <a href="mailto:suporte@soulmap.com" className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors text-sm font-medium">
          <Mail className="w-4 h-4" />
          Fale com o suporte
        </a>
      </div>
    </div>

    <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-ice/30 text-xs">
      <span>© {new Date().getFullYear()} SoulMap. Todos os direitos reservados.</span>
      <span>Ferramenta de precisão energética.</span>
    </div>
  </footer>
);

/* ============================================================
   APP — composição com transições alternadas
   ============================================================ */

export default function App() {
  return (
    <main className="min-h-screen bg-obsidian text-ice selection:bg-gold/30 selection:text-white relative">
      <Starfield />
      <ScrollProgress />
      <StickyCTA />

      <header className="fixed top-0 left-0 right-0 z-40 px-6 py-4 flex justify-between items-center bg-obsidian/60 backdrop-blur-md border-b border-white/5">
        <div className="font-serif text-xl font-bold tracking-[0.18em] text-ice flex items-center gap-2">
          <Compass className="text-gold w-5 h-5" /> SOULMAP
        </div>
        <div className="flex items-center gap-3">
          <a href="#planos" className="hidden sm:inline-block text-[10px] uppercase tracking-[0.25em] text-ice/60 hover:text-gold transition-colors">Planos</a>
          <a
            href="https://app.soulmap.com.br/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] uppercase tracking-[0.25em] text-gold hover:text-white transition-colors border border-gold/30 hover:border-white/50 px-4 py-2 rounded-full"
          >
            Entrar
          </a>
        </div>
      </header>

      <SectionHero />
      <RitualDivider darkToLight />
      <SectionPain />
      <SoftTransition />
      <SectionPillars />
      <SoftTransition darkToLight />
      <SectionDemo />
      <SoftTransition />
      <SectionAuthority />
      <SoftTransition darkToLight />
      <SectionSocialProof />
      <RitualDivider />
      <SectionPricing />
      <SectionGuarantee />
      <SoftTransition darkToLight />
      <SectionFAQ />
      <RitualDivider />
      <SectionFinalCTA />
      <Footer />
    </main>
  );
}
