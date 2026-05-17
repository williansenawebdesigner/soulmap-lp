import { useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';

// ─── Helpers ──────────────────────────────────────────────────────────────────

const ease = Easing.bezier(0.4, 0, 0.2, 1);

function progress(frame: number, start: number, end: number): number {
  return interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ease,
  });
}

function drawProgress(frame: number, start: number, end: number): number {
  return interpolate(frame, [start, end], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ease,
  });
}

// ─── Human Design Bodygraph Centers (positions normalized 0-1) ────────────────

const CENTERS = [
  { id: 'head',      x: 0.5,   y: 0.05,  label: 'Cabeça',    size: 32, delay: 0 },
  { id: 'ajna',      x: 0.5,   y: 0.155, label: 'Ajna',      size: 32, delay: 4 },
  { id: 'throat',    x: 0.5,   y: 0.30,  label: 'Garganta',  size: 36, delay: 8 },
  { id: 'g',         x: 0.5,   y: 0.44,  label: 'G',         size: 40, delay: 12 },
  { id: 'heart',     x: 0.65,  y: 0.44,  label: 'Coração',   size: 32, delay: 15 },
  { id: 'sacral',    x: 0.5,   y: 0.60,  label: 'Sacral',    size: 44, delay: 18 },
  { id: 'spleen',    x: 0.35,  y: 0.54,  label: 'Baço',      size: 34, delay: 21 },
  { id: 'solar',     x: 0.65,  y: 0.60,  label: 'Plexo',     size: 34, delay: 24 },
  { id: 'root',      x: 0.5,   y: 0.78,  label: 'Raiz',      size: 38, delay: 27 },
];

// ─── Channels connecting centers ─────────────────────────────────────────────

const CHANNELS = [
  { from: 'head',   to: 'ajna',   delay: 35 },
  { from: 'ajna',   to: 'throat', delay: 42 },
  { from: 'throat', to: 'g',      delay: 49 },
  { from: 'throat', to: 'heart',  delay: 49 },
  { from: 'g',      to: 'sacral', delay: 56 },
  { from: 'g',      to: 'spleen', delay: 56 },
  { from: 'heart',  to: 'g',      delay: 60 },
  { from: 'sacral', to: 'root',   delay: 64 },
  { from: 'sacral', to: 'solar',  delay: 64 },
  { from: 'spleen', to: 'sacral', delay: 68 },
  { from: 'solar',  to: 'root',   delay: 68 },
  { from: 'spleen', to: 'root',   delay: 72 },
];

function getCenter(id: string, W: number, H: number) {
  const c = CENTERS.find(c => c.id === id)!;
  return { x: c.x * W, y: c.y * H };
}

// ─── Star field ───────────────────────────────────────────────────────────────

const STARS = Array.from({ length: 40 }, (_, i) => ({
  x: (Math.sin(i * 137.5) * 0.5 + 0.5),
  y: (Math.cos(i * 137.5 + 1) * 0.5 + 0.5),
  r: 0.8 + (i % 3) * 0.5,
  delay: i * 2,
}));

// ─── Orbiting particles ───────────────────────────────────────────────────────

const ORBIT_RINGS = [
  { r: 0.28, count: 6, speed: 0.3, offset: 0 },
  { r: 0.38, count: 8, speed: -0.2, offset: Math.PI / 8 },
];

// ─── Main Composition ─────────────────────────────────────────────────────────

export const SoulMapComp: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const W = width;
  const H = height;
  const CX = W / 2;
  const CY = H / 2;

  // Background fade in
  const bgAlpha = progress(frame, 0, 20);

  // Outer mandala rotation
  const mandalaAngle = frame * 0.15;
  const mandalaAlpha = progress(frame, 10, 40);

  // Logo reveal
  const logoAlpha = progress(frame, 80, 100);
  const logoY = interpolate(frame, [80, 100], [10, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });

  // Glow pulse (slow)
  const glowPulse = 0.6 + 0.4 * Math.sin(frame * 0.04);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ background: 'transparent' }}>
      <defs>
        {/* Deep background radial */}
        <radialGradient id="bgGrad" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#1a0533" />
          <stop offset="60%" stopColor="#0d0118" />
          <stop offset="100%" stopColor="#070010" />
        </radialGradient>

        {/* Gold gradient for channels */}
        <linearGradient id="channelGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d4a843" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#f0c060" stopOpacity="1" />
          <stop offset="100%" stopColor="#a07828" stopOpacity="0.7" />
        </linearGradient>

        {/* Center glow */}
        <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d4a843" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#d4a843" stopOpacity="0" />
        </radialGradient>

        {/* Purple center fill */}
        <radialGradient id="centerFill" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#6b1d8f" />
          <stop offset="100%" stopColor="#2d0a4a" />
        </radialGradient>

        {/* Defined center (gold) */}
        <radialGradient id="centerDefined" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#d4a843" />
          <stop offset="100%" stopColor="#8a5c10" />
        </radialGradient>

        {/* Mandala gradient */}
        <radialGradient id="mandalaGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d4a843" stopOpacity="0.3" />
          <stop offset="80%" stopColor="#6b1d8f" stopOpacity="0.08" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>

        {/* Outer glow filter */}
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Soft glow */}
        <filter id="softGlow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <filter id="centerBloom" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="12" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <clipPath id="clip">
          <rect x="0" y="0" width={W} height={H} />
        </clipPath>
      </defs>

      {/* ── Background ── */}
      <rect width={W} height={H} fill="url(#bgGrad)" opacity={bgAlpha} />

      {/* ── Stars ── */}
      {STARS.map((star, i) => {
        const alpha = progress(frame, star.delay, star.delay + 15);
        const twinkle = 0.4 + 0.6 * Math.abs(Math.sin((frame + i * 17) * 0.03));
        return (
          <circle
            key={i}
            cx={star.x * W}
            cy={star.y * H}
            r={star.r}
            fill="#f0c060"
            opacity={alpha * twinkle * 0.7}
          />
        );
      })}

      {/* ── Outer mandala rings ── */}
      <g clipPath="url(#clip)" opacity={mandalaAlpha}>
        {[0.32, 0.40, 0.48].map((rFrac, i) => {
          const ringR = Math.min(W, H) * rFrac;
          const dashLen = 2 * Math.PI * ringR;
          const strokeDash = i === 0 ? '8 12' : i === 1 ? '2 8' : '4 20';
          return (
            <g key={i} transform={`rotate(${mandalaAngle * (i % 2 === 0 ? 1 : -1)}, ${CX}, ${CY})`}>
              <circle
                cx={CX} cy={CY} r={ringR}
                fill="none"
                stroke={i === 0 ? '#d4a843' : '#6b1d8f'}
                strokeWidth={i === 0 ? 0.5 : 0.3}
                strokeDasharray={strokeDash}
                opacity={0.25 - i * 0.05}
              />
            </g>
          );
        })}

        {/* Mandala petals */}
        {Array.from({ length: 12 }, (_, i) => {
          const angle = (i / 12) * Math.PI * 2 + (mandalaAngle * Math.PI) / 180;
          const r1 = Math.min(W, H) * 0.22;
          const r2 = Math.min(W, H) * 0.30;
          const x1 = CX + Math.cos(angle) * r1;
          const y1 = CY + Math.sin(angle) * r1;
          const x2 = CX + Math.cos(angle) * r2;
          const y2 = CY + Math.sin(angle) * r2;
          return (
            <line
              key={i}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke="#d4a843"
              strokeWidth={0.4}
              opacity={0.15}
            />
          );
        })}
      </g>

      {/* ── Channels (drawn with stroke-dashoffset) ── */}
      {CHANNELS.map((ch, i) => {
        const fromC = getCenter(ch.from, W, H);
        const toC = getCenter(ch.to, W, H);
        const dx = toC.x - fromC.x;
        const dy = toC.y - fromC.y;
        const len = Math.sqrt(dx * dx + dy * dy);
        const drawn = progress(frame, ch.delay, ch.delay + 18);
        const alpha = drawn * 0.85;

        return (
          <g key={i}>
            {/* Glow line */}
            <line
              x1={fromC.x} y1={fromC.y}
              x2={fromC.x + dx * drawn} y2={fromC.y + dy * drawn}
              stroke="#d4a843"
              strokeWidth={4}
              opacity={alpha * 0.25}
              filter="url(#softGlow)"
            />
            {/* Main line */}
            <line
              x1={fromC.x} y1={fromC.y}
              x2={fromC.x + dx * drawn} y2={fromC.y + dy * drawn}
              stroke="url(#channelGold)"
              strokeWidth={1.5}
              opacity={alpha}
            />
          </g>
        );
      })}

      {/* ── Centers ── */}
      {CENTERS.map((center, i) => {
        const cx = center.x * W;
        const cy = center.y * H;
        const appear = progress(frame, center.delay, center.delay + 12);
        const scale = interpolate(appear, [0, 0.7, 1], [0, 1.2, 1]);
        const glowAlpha = appear * glowPulse * 0.5;

        const isDefined = [0, 2, 3, 5].includes(i);

        return (
          <g key={center.id} transform={`translate(${cx}, ${cy})`} opacity={appear}>
            {/* Bloom aura */}
            <circle r={center.size * 2} fill={isDefined ? '#d4a843' : '#6b1d8f'} opacity={glowAlpha * 0.3} />

            {/* Main shape — diamond for defined, hexagon-ish for undefined */}
            <g transform={`scale(${scale})`}>
              {isDefined ? (
                // Diamond (defined center)
                <polygon
                  points={`0,${-center.size} ${center.size * 0.7},0 0,${center.size} ${-center.size * 0.7},0`}
                  fill="url(#centerDefined)"
                  stroke="#d4a843"
                  strokeWidth={1.5}
                  filter="url(#glow)"
                />
              ) : (
                // Square rotated (undefined center)
                <rect
                  x={-center.size * 0.65}
                  y={-center.size * 0.65}
                  width={center.size * 1.3}
                  height={center.size * 1.3}
                  rx={4}
                  fill="url(#centerFill)"
                  stroke="#6b1d8f"
                  strokeWidth={1}
                  transform="rotate(45)"
                />
              )}

              {/* Label */}
              <text
                textAnchor="middle"
                dy={center.size + 14}
                fontSize={8}
                fill="#d4a843"
                opacity={0.7}
                fontFamily="serif"
                letterSpacing="1.5"
                style={{ textTransform: 'uppercase' }}
              >
                {center.label}
              </text>
            </g>
          </g>
        );
      })}

      {/* ── Orbiting particles after centers appear ── */}
      {ORBIT_RINGS.map((ring, ri) => {
        const ringAppear = progress(frame, 50, 70);
        return Array.from({ length: ring.count }, (_, i) => {
          const baseAngle = (i / ring.count) * Math.PI * 2 + ring.offset;
          const angle = baseAngle + (frame * ring.speed * Math.PI) / 180;
          const r = Math.min(W, H) * ring.r;
          const px = CX + Math.cos(angle) * r;
          const py = CY + Math.sin(angle) * r;
          const twinkle = 0.5 + 0.5 * Math.sin((frame + i * 23 + ri * 41) * 0.08);
          return (
            <circle
              key={`orbit-${ri}-${i}`}
              cx={px} cy={py} r={ri === 0 ? 2 : 1.5}
              fill="#d4a843"
              opacity={ringAppear * twinkle * 0.6}
            />
          );
        });
      })}

      {/* ── Center glow at intersection (G center spotlight) ── */}
      {(() => {
        const gCenter = getCenter('g', W, H);
        const gAppear = progress(frame, 30, 55);
        return (
          <circle
            cx={gCenter.x} cy={gCenter.y}
            r={Math.min(W, H) * 0.18}
            fill="url(#centerGlow)"
            opacity={gAppear * glowPulse * 0.4}
          />
        );
      })()}

      {/* ── Logo / Title reveal ── */}
      <g transform={`translate(${CX}, ${H * 0.91 + logoY})`} opacity={logoAlpha}>
        <text
          textAnchor="middle"
          fontSize={11}
          fill="#d4a843"
          fontFamily="serif"
          letterSpacing="6"
          style={{ textTransform: 'uppercase' }}
        >
          SOULMAP
        </text>
        <line x1={-40} y1={14} x2={40} y2={14} stroke="#d4a843" strokeWidth={0.5} opacity={0.5} />
        <text
          textAnchor="middle"
          dy={24}
          fontSize={7}
          fill="#d4a843"
          opacity={0.55}
          letterSpacing="4"
          style={{ textTransform: 'uppercase' }}
        >
          O SEU MAPA
        </text>
      </g>
    </svg>
  );
};
