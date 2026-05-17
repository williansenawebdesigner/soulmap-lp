import { motion } from 'motion/react';

const W = 720;
const H = 540;
const CX = W / 2;
const CY = H / 2;

const CENTERS = [
  { id: 'head',   x: 360, y: 50,  s: 22, gold: false, label: 'CABEÇA'   },
  { id: 'ajna',   x: 360, y: 114, s: 22, gold: true,  label: 'AJNA'     },
  { id: 'throat', x: 360, y: 196, s: 30, gold: true,  label: 'GARGANTA' },
  { id: 'g',      x: 360, y: 278, s: 36, gold: false, label: 'G'        },
  { id: 'heart',  x: 444, y: 258, s: 22, gold: false, label: 'CORAÇÃO'  },
  { id: 'sacral', x: 360, y: 364, s: 40, gold: true,  label: 'SACRAL'   },
  { id: 'spleen', x: 258, y: 322, s: 28, gold: false, label: 'BAÇO'     },
  { id: 'solar',  x: 462, y: 342, s: 28, gold: false, label: 'PLEXO'    },
  { id: 'root',   x: 360, y: 454, s: 32, gold: true,  label: 'RAIZ'     },
];

const CHANNELS = [
  { from: 'head',   to: 'ajna'   },
  { from: 'ajna',   to: 'throat' },
  { from: 'throat', to: 'g'      },
  { from: 'throat', to: 'heart'  },
  { from: 'g',      to: 'heart'  },
  { from: 'g',      to: 'sacral' },
  { from: 'g',      to: 'spleen' },
  { from: 'sacral', to: 'spleen' },
  { from: 'sacral', to: 'solar'  },
  { from: 'sacral', to: 'root'   },
  { from: 'solar',  to: 'root'   },
  { from: 'spleen', to: 'root'   },
];

const STARS = Array.from({ length: 28 }, (_, i) => ({
  x: 20 + ((i * 211 + 73) % (W - 40)),
  y: 15 + ((i * 157 + 31) % (H - 30)),
  r: 0.6 + (i % 3) * 0.45,
  delay: i * 0.07,
}));

function gc(id: string) {
  return CENTERS.find(c => c.id === id)!;
}

const vp = { once: true, amount: 0 } as const;
const ease = [0.4, 0, 0.2, 1] as const;
const spring = { type: 'spring', stiffness: 100, damping: 18 } as const;

export const BodygraphAnimation = () => (
  <div
    className="absolute inset-0 overflow-hidden"
    style={{ background: 'radial-gradient(ellipse at 50% 42%, #1c0738 0%, #0c0120 50%, #05000e 100%)' }}
  >
    {/* Ambient purple glow */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{ background: 'radial-gradient(ellipse at 50% 48%, rgba(100,20,140,0.40) 0%, transparent 60%)' }}
    />

    <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 w-full h-full">
      <defs>
        <filter id="glow-ch" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="glow-center" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="10" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <radialGradient id="gGold" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#f5d070" />
          <stop offset="100%" stopColor="#9a6808" />
        </radialGradient>
        <radialGradient id="gPurple" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#3d1060" />
          <stop offset="100%" stopColor="#150336" />
        </radialGradient>
      </defs>

      {/* ── Rotating rings ── */}
      <motion.circle
        cx={CX} cy={CY} r={215}
        fill="none" stroke="#d4a843" strokeWidth={0.5} strokeDasharray="8 18"
        initial={{ opacity: 0, rotate: 0 }}
        whileInView={{ opacity: 0.22, rotate: 360 }}
        viewport={vp}
        transition={{
          opacity: { duration: 1.2 },
          rotate: { duration: 90, repeat: Infinity, ease: 'linear' },
        }}
        style={{ transformOrigin: `${CX}px ${CY}px` }}
      />
      <motion.circle
        cx={CX} cy={CY} r={162}
        fill="none" stroke="#7b2db0" strokeWidth={0.35} strokeDasharray="3 14"
        initial={{ opacity: 0, rotate: 0 }}
        whileInView={{ opacity: 0.16, rotate: -360 }}
        viewport={vp}
        transition={{
          opacity: { duration: 1.2, delay: 0.3 },
          rotate: { duration: 60, repeat: Infinity, ease: 'linear' },
        }}
        style={{ transformOrigin: `${CX}px ${CY}px` }}
      />

      {/* ── Stars ── */}
      {STARS.map((s, i) => (
        <motion.circle
          key={i}
          cx={s.x} cy={s.y} r={s.r} fill="#f0c060"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: [0, 0.55, 0.18, 0.65, 0.25] }}
          viewport={vp}
          transition={{ duration: 4 + (i % 3), delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* ── Channels ── */}
      {CHANNELS.map((ch, i) => {
        const f = gc(ch.from);
        const t = gc(ch.to);
        const d = `M ${f.x} ${f.y} L ${t.x} ${t.y}`;
        const delay = 1.2 + i * 0.16;
        return (
          <g key={`ch-${i}`}>
            <motion.path
              d={d} fill="none" stroke="#d4a843" strokeWidth={5}
              filter="url(#glow-ch)"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.2 }}
              viewport={vp}
              transition={{ duration: 0.9, delay, ease }}
            />
            <motion.path
              d={d} fill="none" stroke="#d4a843" strokeWidth={1.5}
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.88 }}
              viewport={vp}
              transition={{ duration: 0.9, delay, ease }}
            />
          </g>
        );
      })}

      {/* ── Centers ── */}
      {CENTERS.map((c, i) => {
        const delay = 0.1 + i * 0.16;
        return (
          <g key={c.id}>
            {/* Bloom */}
            <motion.circle
              cx={c.x} cy={c.y} r={c.s * 2.8}
              fill={c.gold ? '#d4a843' : '#6b1d8f'}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: c.gold ? 0.28 : 0.13, scale: 1 }}
              viewport={vp}
              transition={{ duration: 0.7, delay, ...spring }}
              style={{ transformOrigin: `${c.x}px ${c.y}px` }}
            />
            {/* Shape */}
            {c.gold ? (
              // Diamond (defined) — rotated square via path
              <motion.path
                d={`M ${c.x} ${c.y - c.s * 1.02} L ${c.x + c.s * 0.78} ${c.y} L ${c.x} ${c.y + c.s * 1.02} L ${c.x - c.s * 0.78} ${c.y} Z`}
                fill="url(#gGold)"
                stroke="#d4a843" strokeWidth={1.5}
                filter="url(#glow-center)"
                initial={{ opacity: 0, scale: 0, pathLength: 0 }}
                whileInView={{ opacity: 1, scale: 1, pathLength: 1 }}
                viewport={vp}
                transition={{ duration: 0.6, delay, ...spring }}
                style={{ transformOrigin: `${c.x}px ${c.y}px` }}
              />
            ) : (
              // Square (undefined)
              <motion.rect
                x={c.x - c.s * 0.72} y={c.y - c.s * 0.72}
                width={c.s * 1.44} height={c.s * 1.44} rx={4}
                fill="url(#gPurple)"
                stroke="#6b1d8f" strokeWidth={1}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={vp}
                transition={{ duration: 0.55, delay, ...spring }}
                style={{ transformOrigin: `${c.x}px ${c.y}px` }}
              />
            )}
            {/* Label */}
            <motion.text
              x={c.x} y={c.y + c.s + 14}
              textAnchor="middle"
              fill={c.gold ? '#d4a843' : '#9b6ad4'}
              fontSize={6.5} fontFamily="serif" letterSpacing={1.8}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: c.gold ? 0.82 : 0.48 }}
              viewport={vp}
              transition={{ duration: 0.4, delay: delay + 0.25 }}
            >
              {c.label}
            </motion.text>
          </g>
        );
      })}

      {/* ── G Center heartbeat glow ── */}
      <motion.circle
        cx={360} cy={278} r={52} fill="#d4a843"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: [0, 0.14, 0.06, 0.16, 0.04] }}
        viewport={vp}
        transition={{ duration: 5, delay: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* ── Orbiting particles ── */}
      {[0, 1, 2, 3, 4, 5].map(i => {
        const angle = (i / 6) * Math.PI * 2;
        const r = 192;
        return (
          <motion.circle
            key={`orb-${i}`}
            r={2} fill="#d4a843"
            cx={CX + Math.cos(angle) * r}
            cy={CY + Math.sin(angle) * r}
            initial={{ opacity: 0 }}
            whileInView={{
              opacity: [0, 0.55, 0.2, 0.6, 0],
              cx: [
                CX + Math.cos(angle) * r,
                CX + Math.cos(angle + Math.PI * 2) * r,
              ],
              cy: [
                CY + Math.sin(angle) * r,
                CY + Math.sin(angle + Math.PI * 2) * r,
              ],
            }}
            viewport={vp}
            transition={{ duration: 14, delay: 1.8 + i * 0.35, repeat: Infinity, ease: 'linear' }}
          />
        );
      })}
    </svg>

    <div className="absolute bottom-4 left-5 text-[#d4a843]/50 text-[9px] uppercase tracking-[0.32em] select-none pointer-events-none">
      SoulMap · Seu Mapa
    </div>
  </div>
);
