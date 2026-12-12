import React from 'react';
import {AbsoluteFill, Easing, Img, OffthreadVideo, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/playfair-display/500.css';
import '@fontsource/allura/400.css';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/700.css';
import {clamp} from './kit';

/**
 * Style V: "N essentials I actually use ♥" board, after a beige minimal product infographic.
 * A warm-cream card (no shadow, hairline border) in the clear lower part of the frame:
 * a serif title, a script line with a heart, then a 2x2 grid where each item = brown numbered circle,
 * bold skill name, the app name in brown, a small description, a thin hand-drawn curved arrow that draws
 * toward a white rounded app tile, and a bottom CTA pill with a link icon.
 * Item text + arrow appear on the skill word, the app tile pops on the app word.
 */

const SERIF = "'Playfair Display', 'Georgia', serif";
const SCRIPT = "'Allura', cursive";
const SANS = "'Montserrat', 'Arial', sans-serif";
const INK = '#3B2A1E';
const BROWN = '#7A5A3A';
const SOFT = '#6B5A4C';

if (typeof document !== 'undefined') {
  const h = delayRender('fonts');
  Promise.all(['500 60px "Playfair Display"', '400 60px Allura', '500 30px Montserrat', '700 30px Montserrat'].map((f) => document.fonts.load(f, 'Aa0♥')))
    .then(() => continueRender(h)).catch(() => continueRender(h));
}

export type EBItem = {name: string; app: string; desc: string; logo: string; at: number; appAt: number; logoScale?: number};
export type EssentialsProps = {
  video?: string; overlayOnly?: boolean;
  card: {x: number; y: number; w: number; h: number}; bg?: string;
  /** visual scale of the whole card (layout is authored at w=1000); card x/y are the on-screen top-left */
  scale?: number;
  title: string; script: string; cta: string;
  inAt?: number; items: EBItem[]; end: number;
};

const useT = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); return {f, fps, s: (x: number) => Math.round(x * fps)}; };

const Heart: React.FC<{size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{verticalAlign: '-0.05em', marginLeft: 10}}>
    <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3.1 4.5 6.8 4.5c2.1 0 3.6 1.1 5.2 3 1.6-1.9 3.1-3 5.2-3 3.7 0 5.9 3.7 4.4 7.2C19.5 16.4 12 21 12 21z" fill="#C9A98A" />
  </svg>
);

const LinkIcon: React.FC<{size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={INK} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign: '-0.2em', marginLeft: 12}}>
    <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" /><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
  </svg>
);

/** curved hand-drawn arrow, drawn by stroke-dashoffset; dir +1 points right, -1 points left */
const Arrow: React.FC<{p: number; dir: 1 | -1}> = ({p, dir}) => {
  const d = 'M6 10 C 20 40, 46 52, 74 44';
  const head = 'M62 34 L75 44 L60 52';
  const L = 90;
  return (
    <svg width={84} height={64} viewBox="0 0 84 64" style={{transform: dir < 0 ? 'scaleX(-1)' : undefined, overflow: 'visible'}}>
      <path d={d} fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - Math.min(1, p / 0.75))} />
      <path d={head} fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" opacity={p > 0.75 ? 1 : 0} />
    </svg>
  );
};

export const EssentialsReel: React.FC<EssentialsProps> = (p) => {
  const {f, fps, s} = useT();
  const {x, y, w, h} = p.card;
  const inA = s(p.inAt ?? 0.1);
  const cin = spring({frame: f - inA, fps, config: {damping: 18, stiffness: 140, mass: 0.8}});
  const tIn = interpolate(f - inA, [4, 16], [0, 1], clamp);
  const sIn = interpolate(f - inA, [10, 26], [0, 1], {...clamp, easing: Easing.out(Easing.quad)});
  const ctaIn = interpolate(f - inA, [14, 26], [0, 1], clamp);
  const colW = (w - 40) / 2;
  const gridTop = 210; const rowH = (h - gridTop - 130) / 2;
  const TILE = 176;
  return (
    <AbsoluteFill>
      {!p.overlayOnly && p.video && <OffthreadVideo src={staticFile(p.video)} />}
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `scale(${p.scale ?? 1})`, transformOrigin: '0 0'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, borderRadius: 34, background: p.bg ?? '#F3ECE3', border: '2px solid rgba(122,90,58,.22)',
        opacity: interpolate(cin, [0, 0.4], [0, 1], clamp), transform: `translateY(${(1 - cin) * 120}px) scale(${0.94 + 0.06 * cin})`, transformOrigin: '50% 100%', overflow: 'hidden'}}>
        <div style={{position: 'absolute', top: 34, width: '100%', textAlign: 'center', fontFamily: SERIF, fontWeight: 500, fontSize: 80, lineHeight: 1, color: INK, letterSpacing: '-0.01em',
          opacity: tIn, transform: `translateY(${(1 - tIn) * 16}px)`}}>{p.title}</div>
        <div style={{position: 'absolute', top: 118, width: '100%', textAlign: 'center', fontFamily: SCRIPT, fontSize: 76, lineHeight: 1, color: INK,
          clipPath: `inset(-20% ${(1 - sIn) * 100}% -20% 0)`}}>{p.script}<Heart size={50} /></div>

        {p.items.map((it, i) => {
          const col = i % 2; const row = Math.floor(i / 2);
          const cx = 20 + col * colW; const cy = gridTop + row * rowH;
          const a = s(it.at); const b = s(it.appAt);
          const on = f >= a;
          const num = on ? spring({frame: f - a, fps, config: {damping: 11, stiffness: 220, mass: 0.6}}) : 0;
          const txt = on ? interpolate(f - a, [2, 12], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)}) : 0;
          const arr = on ? interpolate(f - a, [6, 20], [0, 1], clamp) : 0;
          const tile = f >= b ? spring({frame: f - b, fps, config: {damping: 10, stiffness: 190, mass: 0.7}}) : 0;
          // left column: text left, tile right (arrow →). right column: tile left, text right (arrow ←).
          const textLeft = col === 0;
          const TW = 262;
          const textX = textLeft ? cx + 14 : cx + colW - 14 - TW;
          const tileX = textLeft ? cx + colW - TILE - 6 : cx + 6;
          const tileY = cy + (rowH - TILE) / 2 + 16;
          return (
            <React.Fragment key={i}>
              {/* tile slot (faint dashed) until revealed */}
              <div style={{position: 'absolute', left: tileX, top: tileY, width: TILE, height: TILE, borderRadius: 40, border: '2.5px dashed rgba(122,90,58,.28)', opacity: 1 - Math.min(1, tile * 2)}} />
              <div style={{position: 'absolute', left: tileX, top: tileY, width: TILE, height: TILE, borderRadius: 40, background: '#fff', border: '2px solid rgba(122,90,58,.20)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, tile * 2.5), transform: `scale(${0.3 + 0.7 * tile}) rotate(${(1 - tile) * (textLeft ? 12 : -12)}deg)`}}>
                <Img src={staticFile(it.logo)} style={{width: TILE * 0.62 * (it.logoScale ?? 1), height: TILE * 0.62 * (it.logoScale ?? 1), objectFit: 'contain', borderRadius: 18}} />
              </div>
              <div style={{position: 'absolute', left: textX, top: cy + 4, width: TW, textAlign: textLeft ? 'left' : 'right'}}>
                <div style={{display: 'flex', justifyContent: textLeft ? 'flex-start' : 'flex-end', height: 56}}>
                  <div style={{width: 52, height: 52, borderRadius: 26, background: BROWN, color: '#fff', fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: '52px', textAlign: 'center',
                    transform: `scale(${num})`}}>{i + 1}</div>
                </div>
                <div style={{opacity: txt, transform: `translateY(${(1 - txt) * 14}px)`}}>
                  <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 44, lineHeight: 1.12, color: INK, marginTop: 8, letterSpacing: '-0.01em'}}>{it.name}</div>
                  <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: 1.2, color: BROWN, marginTop: 2, opacity: f >= b ? 1 : 0.0}}>{it.app}</div>
                  <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 26, lineHeight: 1.26, color: SOFT, marginTop: 4}}>{it.desc}</div>
                </div>
              </div>
              <div style={{position: 'absolute', left: textLeft ? tileX - 92 : tileX + TILE + 8, top: tileY + TILE - 34}}><Arrow p={arr} dir={textLeft ? 1 : -1} /></div>
            </React.Fragment>
          );
        })}

        <div style={{position: 'absolute', left: 50, right: 50, bottom: 34, height: 82, borderRadius: 22, background: 'rgba(200,175,150,.55)', textAlign: 'center',
          fontFamily: SANS, fontWeight: 500, fontSize: 33, lineHeight: '82px', color: INK, opacity: ctaIn}}>{p.cta}<LinkIcon size={34} /></div>
      </div>
      </div>
    </AbsoluteFill>
  );
};

export const essentialsDuration = (p: EssentialsProps, fps: number) => Math.round(p.end * fps);
