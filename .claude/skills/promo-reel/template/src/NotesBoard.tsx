import React from 'react';
import {AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/caveat/700.css';
import '@fontsource/patrick-hand/400.css';
import {clamp} from './kit';

/**
 * Style W: hand-written study-notes page ("Sentences and its kinds" infographic look), synced to a clip's audio.
 * Cream ruled paper, Caveat marker title with a pink wavy underline, Patrick Hand body, coloured hand-drawn boxes
 * (wobbly SVG outlines that draw on), leaf doodles, a pink ribbon banner, numbered coloured cards with
 * ✓ / ✗ verdict stamps, rule boxes (one with a spiral binding), a quote cloud and a pill CTA.
 * The user's clip sits in a hand-drawn frame and plays its own audio (muxed in ffmpeg).
 */

const HEAD = "'Caveat', cursive";
const HAND = "'Patrick Hand', 'Comic Sans MS', cursive";
const INK = '#1F2240';

if (typeof document !== 'undefined') {
  const h = delayRender('fonts');
  Promise.all(['700 60px Caveat', '400 40px "Patrick Hand"'].map((f) => document.fonts.load(f, 'Aa0‘’✓✗'))).then(() => continueRender(h)).catch(() => continueRender(h));
}

export type NBCard = {sentence: string; key: string; tr: string; color: string; at: number; ok: boolean};
export type NBRule = {title: string; color: string; items: string[]; at: number; spiral?: boolean};
export type NotesProps = {
  title: string; teacher: string; cloud: string;
  clip?: string; clipAt: number; clipLabel: string;
  quoteTitle: string; quote: {text: string; at: number; color?: string; mark?: string}[];
  /** optional hand-written prompt in the empty lower half after the audio (fades out when the rules arrive) */
  hint?: {text: string; at: number; out: number};
  banner: {text: string; at: number};
  cards: NBCard[]; orWord: {text: string; at: number}; verdictAt: number;
  rules: NBRule[];
  footer: {text: string; pill: string; logo?: string; at: number; bottom: string};
  end: number;
};

const useT = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); return {f, fps, s: (x: number) => Math.round(x * fps)}; };
const write = (f: number, a: number, len: number) => interpolate(f - a, [0, Math.max(6, len)], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});

/** wobbly hand-drawn rounded rectangle that draws on */
const HandBox: React.FC<{w: number; h: number; color: string; p: number; r?: number; sw?: number; dash?: boolean; seed?: number}> = ({w, h, color, p, r = 22, sw = 3.2, dash, seed = 1}) => {
  const j = (k: number) => Math.sin(seed * 12.9898 + k * 78.233) * 2.2;
  const d = `M${r + j(1)} ${2 + j(2)} L${w - r + j(3)} ${2 + j(4)} Q${w - 2} ${2} ${w - 2 + j(5)} ${r} L${w - 2 + j(6)} ${h - r} Q${w - 2} ${h - 2} ${w - r} ${h - 2 + j(7)} L${r + j(8)} ${h - 2 + j(9)} Q${2} ${h - 2} ${2 + j(10)} ${h - r} L${2 + j(11)} ${r} Q${2} ${2} ${r + j(1)} ${2 + j(2)}`;
  const L = 2 * (w + h);
  return (
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <path d={d} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray={dash ? '10 9' : L} strokeDashoffset={dash ? 0 : L * (1 - p)} opacity={dash ? p : 1} />
    </svg>
  );
};

const Leaf: React.FC<{p: number; flip?: boolean; size?: number; color?: string}> = ({p, flip, size = 150, color = '#4E7A3A'}) => {
  const L = 260;
  const leaves = [[30, 120, -40], [48, 92, -30], [64, 66, -22], [80, 42, -14], [40, 106, 40], [58, 80, 34], [74, 56, 28], [90, 30, 22]];
  return (
    <svg width={size} height={size} viewBox="0 0 150 150" style={{transform: flip ? 'scaleX(-1)' : undefined, overflow: 'visible'}}>
      <path d="M18 140 C 40 100, 70 60, 112 10" fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - Math.min(1, p * 1.6))} />
      {leaves.map(([x, y, rot], i) => {
        const q = interpolate(p, [0.25 + i * 0.07, 0.45 + i * 0.07], [0, 1], clamp);
        return <ellipse key={i} cx={x} cy={y} rx={13 * q} ry={6 * q} transform={`rotate(${rot} ${x} ${y})`} fill="none" stroke={color} strokeWidth={2.6} />;
      })}
    </svg>
  );
};

const Sprig: React.FC<{p: number; flip?: boolean}> = ({p, flip}) => (
  <svg width={90} height={36} viewBox="0 0 90 36" style={{transform: flip ? 'scaleX(-1)' : undefined}}>
    <path d="M4 18 L86 18" stroke="#4E7A3A" strokeWidth={2.6} strokeLinecap="round" strokeDasharray={90} strokeDashoffset={90 * (1 - p)} />
    {[20, 38, 56, 72].map((x, i) => <g key={i} opacity={p > 0.3 + i * 0.15 ? 1 : 0}>
      <ellipse cx={x} cy={11} rx={8} ry={4} transform={`rotate(-30 ${x} 11)`} fill="none" stroke="#4E7A3A" strokeWidth={2.2} />
      <ellipse cx={x} cy={25} rx={8} ry={4} transform={`rotate(30 ${x} 25)`} fill="none" stroke="#4E7A3A" strokeWidth={2.2} />
    </g>)}
  </svg>
);

const Wavy: React.FC<{w: number; p: number; color: string}> = ({w, p, color}) => {
  let d = 'M2 10'; for (let x = 0; x < w; x += 24) d += ` q 6 -9 12 0 t 12 0`;
  return <svg width={w} height={20}><path d={d} fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" strokeDasharray={w * 1.6} strokeDashoffset={w * 1.6 * (1 - p)} /></svg>;
};

const Stamp: React.FC<{ok: boolean; sp: number}> = ({ok, sp}) => (
  <div style={{position: 'absolute', right: -18, top: -26, width: 112, height: 112, borderRadius: 56, border: `5px solid ${ok ? '#2E8B57' : '#D32F2F'}`, background: '#FFFDF8',
    display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${sp}) rotate(${(1 - sp) * -40 + (ok ? -8 : 8)}deg)`, opacity: sp > 0.02 ? 1 : 0}}>
    <svg width={64} height={64} viewBox="0 0 64 64">
      {ok ? <path d="M10 34 L26 50 L54 14" fill="none" stroke="#2E8B57" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        : <><path d="M14 14 L50 50" stroke="#D32F2F" strokeWidth={9} strokeLinecap="round" /><path d="M50 14 L14 50" stroke="#D32F2F" strokeWidth={9} strokeLinecap="round" /></>}
    </svg>
  </div>
);

/** text that writes on left-to-right (clip reveal) */
const W: React.FC<{p: number; style?: React.CSSProperties; children: React.ReactNode}> = ({p, style, children}) => (
  <div style={{...style, clipPath: `inset(-25% ${(1 - p) * 100}% -35% -2%)`}}>{children}</div>
);

export const NotesReel: React.FC<NotesProps> = (p) => {
  const {f, fps, s} = useT();
  const sp = (at: number, cfg = {damping: 12, stiffness: 190, mass: 0.6}) => (f >= s(at) ? spring({frame: f - s(at), fps, config: cfg}) : 0);
  const ruled: React.CSSProperties = {backgroundColor: '#FBF5EE', backgroundImage: 'repeating-linear-gradient(to bottom, transparent 0 45px, rgba(150,170,205,.32) 45px 47px)'};

  // header
  const tP = write(f, s(0.05), 16); const uP = write(f, s(0.35), 12); const teachP = write(f, s(0.55), 14);
  const cloudP = sp(0.7); const leafP = write(f, s(0.1), 30);
  // clip
  const cP = write(f, s(p.clipAt), 18); const cS = sp(p.clipAt + 0.1, {damping: 15, stiffness: 160, mass: 0.7});
  // quote box
  const qP = write(f, s(p.clipAt + 0.25), 18);
  const bP = sp(p.banner.at);
  const vS = (i: number) => sp(p.verdictAt + i * 0.5);

  return (
    <AbsoluteFill style={{...ruled, color: INK}}>
      {/* header */}
      <div style={{position: 'absolute', left: 14, top: 24}}><Leaf p={leafP} size={140} /></div>
      <div style={{position: 'absolute', left: 150, top: 26, width: 600, textAlign: 'center'}}>
        <W p={tP} style={{fontFamily: HEAD, fontWeight: 700, fontSize: 132, lineHeight: 1}}>{p.title}</W>
        <div style={{display: 'flex', justifyContent: 'center', marginTop: -4}}><Wavy w={470} p={uP} color="#E86AA6" /></div>
        <W p={teachP} style={{fontFamily: HAND, fontSize: 42, color: '#2A5BA8', marginTop: 10}}>{p.teacher} <span style={{color: '#E0457B'}}>♡</span></W>
      </div>
      <div style={{position: 'absolute', right: 26, top: 34, width: 250, height: 196, transform: `scale(${cloudP}) rotate(3deg)`, opacity: cloudP > 0.02 ? 1 : 0}}>
        <svg width={250} height={196} viewBox="0 0 250 196" style={{position: 'absolute'}}>
          <path d="M40 30 q20 -28 50 -12 q22 -22 50 -4 q30 -18 52 8 q36 4 34 40 q22 26 -2 52 q6 36 -34 40 q-20 30 -52 12 q-26 22 -52 2 q-36 10 -46 -24 q-34 -10 -24 -44 q-22 -30 10 -52 q-2 -30 14 -18z"
            fill="#FFFDF9" stroke="#C2549A" strokeWidth={3} />
        </svg>
        <div style={{position: 'absolute', inset: '34px 30px 30px 34px', fontFamily: HAND, fontSize: 31, lineHeight: 1.14, textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div>{p.cloud} <span style={{color: '#E0457B'}}>♥</span></div>
        </div>
      </div>

      {/* clip in a hand-drawn frame */}
      <div style={{position: 'absolute', left: 48, top: 300, width: 480}}>
        <W p={write(f, s(p.clipAt), 10)} style={{fontFamily: HAND, fontSize: 40, color: '#6B3FA0'}}><span style={{color: '#7B4FC0'}}>★</span> <span style={{borderBottom: '3px solid #6B3FA0'}}>{p.clipLabel}</span></W>
        <div style={{position: 'relative', width: 480, height: 480, marginTop: 14}}>
          <HandBox w={480} h={480} color="#2A5BA8" p={cP} seed={3} />
          <div style={{position: 'absolute', left: 10, top: 10, width: 460, height: 460, borderRadius: 16, overflow: 'hidden', opacity: cS, transform: `scale(${0.9 + 0.1 * cS})`}}>
            {p.clip && <Sequence from={0}><OffthreadVideo src={staticFile(p.clip)} muted style={{width: 460, height: 460}} /></Sequence>}
          </div>
        </div>
      </div>

      {/* quote box (spoken words write on with the audio) */}
      <div style={{position: 'absolute', left: 560, top: 360, width: 476, height: 434}}>
        <HandBox w={476} h={434} color="#2E7D4F" p={qP} seed={7} />
        <W p={write(f, s(p.clipAt + 0.3), 10)} style={{position: 'absolute', left: 0, right: 0, top: -30, textAlign: 'center'}}>
          <span style={{fontFamily: HAND, fontSize: 40, color: '#2E7D4F', background: '#FBF5EE', padding: '0 14px'}}>{p.quoteTitle}</span>
        </W>
        <div style={{position: 'absolute', left: 28, right: 24, top: 46}}>
          {p.quote.map((q, i) => {
            const on = write(f, s(q.at), Math.round(q.text.length * 1.3));
            return <W key={i} p={on} style={{fontFamily: HAND, fontSize: i === 0 ? 54 : 44, lineHeight: 1.3, color: q.color ?? INK, marginBottom: 6}}>
              {q.mark && <span style={{color: '#2E7D4F', marginRight: 10}}>{q.mark}</span>}{q.text}</W>;
          })}
        </div>
        {/* "is speaking" dots while audio plays */}
        <div style={{position: 'absolute', left: 30, bottom: 22, fontFamily: HAND, fontSize: 30, color: '#9A8FA8', opacity: f >= s(p.clipAt) && f < s(p.verdictAt - 0.3) ? 1 : 0}}>
          🎙 Preppy is speaking{'.'.repeat(1 + (Math.floor(f / 8) % 3))}
        </div>
      </div>

      {/* banner */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 838, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16, opacity: bP > 0.02 ? 1 : 0}}>
        <Sprig p={bP} />
        <div style={{position: 'relative', transform: `scale(${0.6 + 0.4 * bP})`}}>
          <svg width={560} height={92} viewBox="0 0 560 92" style={{position: 'absolute', left: 0, top: 0}}>
            <path d="M4 46 L34 4 L526 4 L556 46 L526 88 L34 88 Z" fill="#FCE6EF" stroke="#D6336C" strokeWidth={3} strokeLinejoin="round" />
          </svg>
          <div style={{position: 'relative', width: 560, height: 92, lineHeight: '92px', textAlign: 'center', fontFamily: HAND, fontSize: 52, color: '#C2185B'}}>{p.banner.text}</div>
        </div>
        <Sprig p={bP} flip />
      </div>

      {/* cards */}
      {p.cards.map((c, i) => {
        const a = s(c.at); const cs = sp(c.at); const box = write(f, a, 14); const txt = write(f, a + 4, 16);
        const x = i === 0 ? 48 : 572; const v = vS(i);
        const dim = f >= s(p.verdictAt + i * 0.5) && !c.ok ? 0.55 : 1;
        const parts = c.sentence.split(c.key);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: 966, width: 460, height: 420, opacity: cs > 0.01 ? 1 : 0, transform: `translateY(${(1 - cs) * 30}px)`}}>
            <HandBox w={460} h={420} color={c.color} p={box} seed={11 + i} />
            <div style={{position: 'absolute', left: 28, top: 22, display: 'flex', alignItems: 'center', gap: 12, fontFamily: HAND, fontSize: 40, color: c.color}}>
              <span style={{width: 50, height: 50, borderRadius: 25, border: `3px solid ${c.color}`, textAlign: 'center', lineHeight: '46px', fontSize: 34}}>{i + 1}</span>
              <span>{c.ok ? 'Variant A' : 'Variant B'}</span>
            </div>
            <W p={txt} style={{position: 'absolute', left: 28, right: 24, top: 100, fontFamily: HAND, fontSize: 56, lineHeight: 1.12, opacity: dim}}>
              {parts[0]}<span style={{color: c.color, borderBottom: `4px solid ${c.color}`}}>{c.key}</span>{parts[1]}
            </W>
            <W p={write(f, a + 12, 14)} style={{position: 'absolute', left: 28, right: 24, top: 248, fontFamily: HAND, fontSize: 32, color: '#6B6478', opacity: dim}}>{c.tr}</W>
            <div style={{position: 'absolute', left: 28, right: 28, bottom: 24, height: 70}}>
              <HandBox w={404} h={70} color={c.color} p={write(f, a + 10, 12)} r={30} sw={2.6} dash seed={21 + i} />
              <div style={{position: 'absolute', inset: 0, textAlign: 'center', lineHeight: '70px', fontFamily: HAND, fontSize: 36,
                color: v > 0.3 ? (c.ok ? '#2E8B57' : '#D32F2F') : '#9A8FA8'}}>
                {v > 0.3 ? (c.ok ? 'To‘g‘ri ✓' : 'Noto‘g‘ri ✗') : 'Javob: ?'}
              </div>
            </div>
            <Stamp ok={c.ok} sp={v} />
          </div>
        );
      })}
      {/* "yoki" between cards */}
      {(() => { const o = sp(p.orWord.at); return (
        <div style={{position: 'absolute', left: 540 - 46, top: 1130, width: 92, height: 92, borderRadius: 46, background: '#FFF4D6', border: '3px solid #E0A82E', textAlign: 'center', lineHeight: '86px',
          fontFamily: HAND, fontSize: 38, color: '#B7791F', transform: `scale(${o}) rotate(${(1 - o) * 30}deg)`, opacity: o > 0.02 ? 1 : 0}}>{p.orWord.text}</div>); })()}

      {p.hint && (() => { const hp = write(f, s(p.hint.at), 18); const out = interpolate(f, [s(p.hint.out) - 6, s(p.hint.out)], [1, 0], clamp); return (
        <W p={hp} style={{position: 'absolute', left: 0, right: 0, top: 1520, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 84, color: '#6B3FA0', opacity: out,
          transform: `rotate(-3deg) scale(${1 + 0.03 * Math.sin(f / 5)})`}}>{p.hint.text}</W>); })()}

      {/* rules */}
      {p.rules.map((r, i) => {
        const a = s(r.at); const box = write(f, a, 14); const x = i === 0 ? 48 : 572;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: 1428, width: 460, height: 330, opacity: f >= a ? 1 : 0}}>
            <HandBox w={460} h={330} color={r.color} p={box} seed={31 + i} />
            {r.spiral && <div style={{position: 'absolute', left: -14, top: 26, display: 'flex', flexDirection: 'column', gap: 22}}>
              {Array.from({length: 8}).map((_, k) => <div key={k} style={{width: 30, height: 12, borderRadius: 6, border: '3px solid #555', background: '#FBF5EE', opacity: interpolate(f - a, [k, k + 4], [0, 1], clamp)}} />)}
            </div>}
            <W p={write(f, a + 3, 10)} style={{position: 'absolute', left: 30, right: 20, top: 18, fontFamily: HAND, fontSize: 44, color: r.color}}>
              <span style={{borderBottom: `3px solid ${r.color}`}}>{r.title}</span>
            </W>
            {r.items.map((it, k) => (
              <W key={k} p={write(f, a + 10 + k * 5, 10)} style={{position: 'absolute', left: 34, right: 16, top: 92 + k * 56, fontFamily: HAND, fontSize: 37}}>
                <span style={{color: r.color, marginRight: 12}}>•</span>{it}
              </W>
            ))}
          </div>
        );
      })}

      {/* footer */}
      {(() => { const fo = sp(p.footer.at); return (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1786, opacity: fo > 0.02 ? 1 : 0}}>
          <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, transform: `scale(${0.7 + 0.3 * fo})`}}>
            <span style={{fontFamily: HAND, fontSize: 38}}>{p.footer.text} <span style={{color: '#7B4FC0'}}>↷</span></span>
            <span style={{display: 'inline-flex', alignItems: 'center', gap: 12, background: '#E9473F', color: '#fff', borderRadius: 18, padding: '8px 24px 8px 12px', fontFamily: HAND, fontSize: 42}}>
              {p.footer.logo && <span style={{width: 50, height: 50, borderRadius: 12, background: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}><Img src={staticFile(p.footer.logo)} style={{width: 44, height: 44}} /></span>}
              {p.footer.pill}
            </span>
          </div>
          <div style={{textAlign: 'center', fontFamily: HAND, fontSize: 32, color: '#2A3A7A', marginTop: 16}}>
            <span style={{color: '#7B4FC0'}}>☆</span> {p.footer.bottom} <span style={{color: '#7B4FC0'}}>☆</span></div>
        </div>); })()}
    </AbsoluteFill>
  );
};

export const notesDuration = (p: NotesProps, fps: number) => Math.round(p.end * fps);
