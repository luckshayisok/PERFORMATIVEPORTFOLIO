import { useId } from 'react';

/* ============================================================
   CUSTOM EMOJI
   Drawn for this site in the sticker language: a 4px navy ink
   outline, flat sticker colours, and a little face on everything.
   Each one sits on a 64 × 64 grid.
   ============================================================ */

export type EmojiName = 'dietcoke' | 'llm' | 'rag' | 'hallucinate' | 'me' | 'me-coke' | 'me-hmm';

const INK = '#1b1a55';
const PINK = '#ff5da8';
const BUTTER = '#ffe66b';
const MINT = '#7cf2c2';
const SKY = '#b9c6ff';
const WHITE = '#ffffff';

/** a pair of dot eyes and a smile, centred on (cx, cy) */
function Face({ cx, cy, w = 10 }: { cx: number; cy: number; w?: number }) {
  return (
    <g fill={INK} stroke="none">
      <circle cx={cx - w / 2} cy={cy} r={2.2} />
      <circle cx={cx + w / 2} cy={cy} r={2.2} />
      <path
        d={`M${cx - 4} ${cy + 4} q4 3.5 8 0`}
        fill="none"
        stroke={INK}
        strokeWidth={2.6}
        strokeLinecap="round"
      />
      <ellipse cx={cx - w / 2 - 3} cy={cy + 4} rx={2.2} ry={1.3} fill={PINK} opacity={0.8} />
      <ellipse cx={cx + w / 2 + 3} cy={cy + 4} rx={2.2} ry={1.3} fill={PINK} opacity={0.8} />
    </g>
  );
}

/** a four-point sparkle */
function Sparkle({ x, y, r, fill = BUTTER }: { x: number; y: number; r: number; fill?: string }) {
  const k = r * 0.3;
  return (
    <path
      d={`M${x} ${y - r} L${x + k} ${y - k} L${x + r} ${y} L${x + k} ${y + k} L${x} ${y + r} L${x - k} ${y + k} L${x - r} ${y} L${x - k} ${y - k} Z`}
      fill={fill}
      stroke={INK}
      strokeWidth={2}
      strokeLinejoin="round"
    />
  );
}

function DietCoke() {
  const id = useId();
  return (
    <>
      <defs>
        <linearGradient id={`${id}can`} x1="0" x2="1">
          <stop offset="0" stopColor="#b9c0cd" />
          <stop offset="0.38" stopColor="#f6f7fb" />
          <stop offset="1" stopColor="#a9b1c1" />
        </linearGradient>
      </defs>
      <g stroke={INK} strokeWidth={3} strokeLinejoin="round">
        <path d="M19 15 H45 V53 a4 4 0 0 1 -4 4 H23 a4 4 0 0 1 -4 -4 Z" fill={`url(#${id}can)`} />
        <path d="M19 29 c7 -6 14 5 26 -3 v8 c-12 8 -19 -3 -26 3 Z" fill={PINK} />
        <ellipse cx={32} cy={15} rx={13} ry={4.5} fill="#eef1f7" />
        <path d="M29 13.5 h7" strokeWidth={2.6} strokeLinecap="round" />
        <circle cx={50} cy={9} r={2.4} fill={WHITE} strokeWidth={2} />
        <circle cx={54} cy={3.5} r={1.6} fill={WHITE} strokeWidth={1.8} />
        <circle cx={13} cy={7} r={1.8} fill={WHITE} strokeWidth={1.8} />
      </g>
      <Face cx={32} cy={44} />
    </>
  );
}

function Llm() {
  return (
    <>
      <path
        d="M10 14 a6 6 0 0 1 6 -6 H48 a6 6 0 0 1 6 6 V38 a6 6 0 0 1 -6 6 H28 L17 54 V44 H16 a6 6 0 0 1 -6 -6 Z"
        fill={WHITE}
        stroke={INK}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      {/* happy closed eyes, mid-thought */}
      <g fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round">
        <path d="M22 24 q3 -4 6 0" />
        <path d="M36 24 q3 -4 6 0" />
        <path d="M27 31 q5 5 10 0" />
      </g>
      <ellipse cx={20} cy={30} rx={2.4} ry={1.4} fill={PINK} opacity={0.8} />
      <ellipse cx={44} cy={30} rx={2.4} ry={1.4} fill={PINK} opacity={0.8} />
      <Sparkle x={53} y={9} r={8} />
      <Sparkle x={8} y={48} r={5} fill={MINT} />
    </>
  );
}

function Rag() {
  return (
    <>
      <g stroke={INK} strokeWidth={3} strokeLinejoin="round">
        <path d="M10 8 H32 L40 16 V50 H10 Z" fill={WHITE} />
        <path d="M32 8 V16 H40" fill="#e6eaff" />
      </g>
      <g stroke={INK} strokeWidth={2.4} strokeLinecap="round" opacity={0.55}>
        <path d="M16 22 H33" />
        <path d="M16 28 H29" />
        <path d="M16 34 H25" />
      </g>
      <path d="M48 47 L57 56" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <circle cx={40} cy={40} r={12} fill={BUTTER} stroke={INK} strokeWidth={3} />
      <circle cx={40} cy={40} r={8.5} fill={SKY} stroke={INK} strokeWidth={2} />
      <Face cx={40} cy={39} w={7} />
    </>
  );
}

/** a spiral eye: the model when it is very sure about something untrue */
function Swirl({ cx, cy }: { cx: number; cy: number }) {
  return (
    <path
      d={`M${cx} ${cy} m0 -1.5 a1.5 1.5 0 1 1 -1.5 1.5 a3 3 0 0 1 3 -3 a4.5 4.5 0 0 1 4.5 4.5 a6 6 0 0 1 -6 6`}
      fill="none"
      stroke={INK}
      strokeWidth={2.2}
      strokeLinecap="round"
    />
  );
}

function Hallucinate() {
  return (
    <>
      <g stroke={INK} strokeWidth={3} strokeLinejoin="round">
        <path d="M32 19 V10" strokeLinecap="round" />
        <circle cx={32} cy={8} r={4} fill={BUTTER} />
        <rect x={9} y={19} width={46} height={34} rx={10} fill={MINT} />
        <rect x={4} y={30} width={5} height={12} rx={2} fill={WHITE} />
        <rect x={55} y={30} width={5} height={12} rx={2} fill={WHITE} />
      </g>
      <circle cx={23} cy={33} r={7.5} fill={WHITE} stroke={INK} strokeWidth={2.4} />
      <circle cx={41} cy={33} r={7.5} fill={WHITE} stroke={INK} strokeWidth={2.4} />
      <Swirl cx={22.5} cy={33.5} />
      <Swirl cx={40.5} cy={33.5} />
      <path
        d="M22 46 q2.5 -3 5 0 t5 0 t5 0 t5 0"
        fill="none"
        stroke={INK}
        strokeWidth={2.6}
        strokeLinecap="round"
      />
      <Sparkle x={56} y={11} r={6} />
      <Sparkle x={8} y={13} r={4.5} fill={PINK} />
    </>
  );
}


/* ---------- me ----------
   Lakshya, drawn from their selfies: thick black hair with a fringe, strong
   brows, a big toothy grin, a short beard, and the navy V-neck with the
   white collar. Three expressions share one head. */

const SKIN = '#c98e64';
const SKIN_DARK = '#8a5636';
const HAIR = '#1c1622';
const BEARD = '#2b1d1a';
const SHIRT = '#283070';

type Mood = 'grin' | 'hmm';

function Me({ mood = 'grin' }: { mood?: Mood }) {
  return (
    <>
      {/* shirt, collar, neck */}
      <path
        d="M6 64 C7 55 16 51 26 51 L32 58 L38 51 C48 51 57 55 58 64 Z"
        fill={SHIRT}
        stroke={INK}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <path d="M26 46 V54 L32 59 L38 54 V46 Z" fill={SKIN} stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
      <path d="M25 51 L32 59.5 L39 51" fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M25 51 L32 59.5 L39 51" fill="none" stroke={WHITE} strokeWidth={3} strokeLinejoin="round" />

      {/* ears, then the face over them */}
      <circle cx={15.6} cy={34} r={3.8} fill={SKIN} stroke={INK} strokeWidth={2.6} />
      <circle cx={48.4} cy={34} r={3.8} fill={SKIN} stroke={INK} strokeWidth={2.6} />
      <ellipse cx={32} cy={33} rx={16.5} ry={18} fill={SKIN} stroke={INK} strokeWidth={3} />

      {/* short beard along the jaw */}
      <path
        d="M16.6 36 C17 46 23 51.2 32 51.2 C41 51.2 47 46 47.4 36 C45 43 41 45.6 37 45 C35 44.2 33.5 44.6 32 44.6 C30.5 44.6 29 44.2 27 45 C23 45.6 19 43 16.6 36 Z"
        fill={BEARD}
        opacity={0.5}
      />

      {/* the hair: a full top with a jagged fringe over the forehead */}
      <path
        d="M14.4 33 C11.6 19 19 9.6 31.5 9.4 C44 9.2 52.6 16 49.6 33 L47.2 27 L43.6 24.4 L40 26.4 L36.4 22.4 L32 25 L28 21.4 L23.4 25 L19.4 22.8 L17 28 Z"
        fill={HAIR}
        stroke={INK}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <path d="M21 15.6 q6 -3.6 13 -2.4" fill="none" stroke="#5b4f70" strokeWidth={2} strokeLinecap="round" />

      {/* brows: thick and dark; one goes up while thinking */}
      <g fill="none" stroke={HAIR} strokeWidth={3.2} strokeLinecap="round">
        <path d="M20.6 28.4 q4.4 -2.6 8.8 -0.6" />
        <path d={mood === 'hmm' ? 'M34.6 26.2 q4.4 -3.2 8.8 -0.6' : 'M34.6 27.8 q4.4 -2 8.8 0.6'} />
      </g>

      {/* eyes: looking at you when grinning, off to the side when thinking */}
      <g>
        <ellipse cx={mood === 'hmm' ? 26.4 : 25} cy={mood === 'hmm' ? 31.6 : 32.2} rx={2.3} ry={2.6} fill="#2a1a14" />
        <ellipse cx={mood === 'hmm' ? 41.4 : 39} cy={mood === 'hmm' ? 31.6 : 32.2} rx={2.3} ry={2.6} fill="#2a1a14" />
        <circle cx={mood === 'hmm' ? 27.2 : 25.8} cy={31.2} r={0.85} fill={WHITE} />
        <circle cx={mood === 'hmm' ? 42.2 : 39.8} cy={31.2} r={0.85} fill={WHITE} />
      </g>

      {/* nose and moustache */}
      <path d="M32.6 32.8 q2.2 3.4 -0.8 4.4" fill="none" stroke={SKIN_DARK} strokeWidth={2} strokeLinecap="round" />
      <path d="M26 39.4 q6 -2.6 12 0" fill="none" stroke={BEARD} strokeWidth={2.6} strokeLinecap="round" opacity={0.65} />

      {mood === 'grin' ? (
        <>
          {/* the big toothy grin */}
          <path
            d="M24.4 40.6 Q32 50 39.6 40.6 Q32 42.8 24.4 40.6 Z"
            fill={WHITE}
            stroke={INK}
            strokeWidth={2.4}
            strokeLinejoin="round"
          />
          <path d="M28 45.4 Q32 47.4 36 45.4" fill="none" stroke={PINK} strokeWidth={1.8} strokeLinecap="round" />
        </>
      ) : (
        <path d="M28.6 42.4 q4.6 1.6 8.6 -1" fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      )}

      <ellipse cx={20.2} cy={38.2} rx={2.6} ry={1.5} fill={PINK} opacity={0.55} />
      <ellipse cx={43.8} cy={38.2} rx={2.6} ry={1.5} fill={PINK} opacity={0.55} />

      {mood === 'hmm' && (
        /* a finger on the lip: thinking it over */
        <path
          d="M13 64 C14 56 19.6 49 25.6 44.2 a2.8 2.8 0 0 1 3.8 4 C25 52.4 22.4 58 22 64 Z"
          fill={SKIN}
          stroke={INK}
          strokeWidth={2.6}
          strokeLinejoin="round"
        />
      )}
    </>
  );
}

function MeCoke() {
  const id = useId();
  return (
    <>
      <Me mood="grin" />
      {/* a Diet Coke in hand */}
      <g transform="translate(41 33) rotate(12) scale(0.42)">
        <defs>
          <linearGradient id={`${id}mecan`} x1="0" x2="1">
            <stop offset="0" stopColor="#b9c0cd" />
            <stop offset="0.38" stopColor="#f6f7fb" />
            <stop offset="1" stopColor="#a9b1c1" />
          </linearGradient>
        </defs>
        <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
          <path d="M19 15 H45 V53 a4 4 0 0 1 -4 4 H23 a4 4 0 0 1 -4 -4 Z" fill={`url(#${id}mecan)`} />
          <path d="M19 29 c7 -6 14 5 26 -3 v8 c-12 8 -19 -3 -26 3 Z" fill={PINK} />
          <ellipse cx={32} cy={15} rx={13} ry={4.5} fill="#eef1f7" />
          {/* fingers wrapped round the can */}
          <rect x={12} y={38} width={40} height={16} rx={8} fill={SKIN} />
          <path d="M24 39 V53 M34 39 V53" stroke={SKIN_DARK} strokeWidth={3.4} strokeLinecap="round" />
        </g>
      </g>
    </>
  );
}

const DRAW: Record<EmojiName, () => React.JSX.Element> = {
  dietcoke: DietCoke,
  llm: Llm,
  rag: Rag,
  hallucinate: Hallucinate,
  me: () => <Me mood="grin" />,
  'me-coke': MeCoke,
  'me-hmm': () => <Me mood="hmm" />,
};

/** what each emoji shows, for screen readers when it stands alone */
export const EMOJI_LABEL: Record<EmojiName, string> = {
  dietcoke: 'A smiling Diet Coke can',
  llm: 'A happy chat bubble with sparkles',
  rag: 'A document under a smiling magnifying glass',
  hallucinate: 'A robot with spiral eyes, hallucinating',
  me: 'Lakshya, grinning',
  'me-coke': 'Lakshya, grinning with a Diet Coke',
  'me-hmm': 'Lakshya, finger on lip, thinking it over',
};

/**
 * One custom emoji. Decorative by default; pass `label` when the emoji is
 * the only thing carrying meaning.
 */
export function Emoji({
  name,
  size = 32,
  label,
  className,
}: {
  name: EmojiName;
  size?: number | string;
  label?: string;
  className?: string;
}) {
  const Draw = DRAW[name];
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      style={{ overflow: 'visible', flex: 'none' }}
    >
      <Draw />
    </svg>
  );
}
