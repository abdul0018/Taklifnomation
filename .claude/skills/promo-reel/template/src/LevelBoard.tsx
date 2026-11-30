import React from 'react';
import {AbsoluteFill, Easing, Img, OffthreadVideo, continueRender, delayRender, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/montserrat/800.css';
import '@fontsource/montserrat/900.css';
import {clamp, src} from './kit';

/**
 * Style H2: "IELTS LEVEL UP" staircase board for band-ladder takes ("IELTS besh — Duolingo, olti — …").
 * All levels start LOCKED (grey, padlock, "?.?") so the viewer waits for the next one. A level unlocks only after
 * the speaker says its score: the row flips open, takes its colour, the number counts up from the previous level,
 * the side meter climbs, then the resource logo slides in with its name. The top level gets a gold burst.
 * No shadows: crisp outlines only. overlayOnly renders graphics on transparent for the colour-exact ffmpeg composite.
 */

const FONT = "'Montserrat', 'Arial', sans-serif";
if (typeof document !== 'undefined') {
  const h = delayRender('fonts');
  Promise.all(['900 60px Montserrat', '800 60px Montserrat'].map((f) => document.fonts.load(f, 'Aa0.'))).then(() => continueRender(h)).catch(() => continueRender(h));
}

export type Level = {score: string; at: number; color: string; resource: {at: number; img: string; name: string; imgH?: number}};
export type LevelBoardProps = {video: string; overlayOnly?: boolean; title?: string; top?: number; levels: Level[]; end: number};

const useT = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); return {f, fps, s: (x: number) => Math.round(x * fps)}; };
const W = 900; const RH = 118; const GAP = 12; const HEAD = 96; const STEP = 34; // staircase indent per level

const Lock: React.FC<{size?: number}> = ({size = 40}) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d="M7 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="#8A9099" strokeWidth={2.6} strokeLinecap="round" />
    <rect x={4} y={10} width={16} height={11} rx={3} fill="#8A9099" /><circle cx={12} cy={15.5} r={1.8} fill="#E9ECEF" /></svg>
);

const Row: React.FC<{lv: Level; i: number; prev?: Level; n: number; top: boolean}> = ({lv, i, prev, n, top}) => {
  const {f, fps, s} = useT();
  const inP = spring({frame: f - 4 - (n - 1 - i) * 3, fps, config: {damping: 15, stiffness: 160}});
  const a = s(lv.at);
  const on = f >= a;
  const flip = on ? spring({frame: f - a, fps, config: {damping: 11, stiffness: 200, mass: 0.6}}) : 0;
  const pop = on ? spring({frame: f - a, fps, config: {damping: 8, stiffness: 260, mass: 0.5}}) : 0;
  // count up from the previous level (e.g. 5.0 -> 6.0) over 10 frames
  const target = parseFloat(lv.score); const from = prev ? parseFloat(prev.score) : Math.max(0, target - 1);
  const cnt = on ? interpolate(f - a, [0, 10], [from, target], {...clamp, easing: Easing.out(Easing.cubic)}) : 0;
  const ra = s(lv.resource.at); const rp = f >= ra ? spring({frame: f - ra, fps, config: {damping: 11, stiffness: 230, mass: 0.6}}) : 0;
  const nameP = f >= ra ? interpolate(f - ra, [4, 12], [0, 1], clamp) : 0;
  const x = i * STEP; // staircase: each higher level steps further right
  const y = HEAD + (n - 1 - i) * (RH + GAP);
  const ring = on ? interpolate(f - a, [0, 16], [0, 1], clamp) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W - (n - 1) * STEP, height: RH, opacity: Math.min(1, inP * 1.5),
      transform: `translateX(${(1 - inP) * -300}px)`}}>
      {/* unlock ring */}
      {on && ring < 1 && <div style={{position: 'absolute', inset: -6 - 26 * ring, borderRadius: 30 + 20 * ring, border: `${6 * (1 - ring)}px solid ${lv.color}`, opacity: 1 - ring}} />}
      <div style={{position: 'absolute', inset: 0, borderRadius: 28, overflow: 'hidden', transformOrigin: '50% 50%', transform: `perspective(900px) rotateX(${on ? (1 - Math.min(1, flip)) * 85 : 0}deg)`,
        background: on ? '#FFFFFF' : 'rgba(233,236,239,.92)', boxShadow: on ? `inset 0 0 0 4px ${lv.color}` : 'inset 0 0 0 2px rgba(0,0,0,.12)'}}>
        {/* coloured score block */}
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 250, background: on ? lv.color : '#CED4DA', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10}}>
          {on ? <>
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 30, color: 'rgba(255,255,255,.92)', letterSpacing: '0.04em', marginTop: 6}}>IELTS</div>
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 70, color: '#FFFFFF', lineHeight: 1, transform: `scale(${interpolate(pop, [0, 1], [1.35, 1])})`, WebkitTextStroke: '2px rgba(0,0,0,.25)'}}>{cnt.toFixed(1)}</div>
          </> : <>
            <Lock size={42} />
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 60, color: '#8A9099', lineHeight: 1}}>?.?</div>
          </>}
        </div>
        {/* resource */}
        <div style={{position: 'absolute', left: 280, right: 20, top: 0, bottom: 0, display: 'flex', alignItems: 'center', gap: 22}}>
          {rp > 0 ? <>
            <div style={{width: 88, height: 88, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateX(${(1 - rp) * 220}px) scale(${rp}) rotate(${(1 - rp) * 20}deg)`}}>
              <Img src={staticFile(lv.resource.img)} style={{maxWidth: 88, maxHeight: lv.resource.imgH ?? 88, width: 'auto', height: 'auto', borderRadius: 18}} />
            </div>
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: lv.resource.name.length > 10 ? 44 : 52, color: '#121417', letterSpacing: '-0.01em', whiteSpace: 'nowrap',
              clipPath: `inset(-20% ${(1 - nameP) * 100}% -20% 0)`}}>{lv.resource.name}</div>
          </> : <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: on ? '#ADB5BD' : '#ADB5BD', letterSpacing: '0.06em'}}>{on ? '. . .' : 'LOCKED'}</div>}
        </div>
      </div>
      {/* gold burst on the top level */}
      {top && rp > 0 && f - ra < 26 && Array.from({length: 14}).map((_, k) => {
        const ang = (k / 14) * Math.PI * 2 + random(`a${k}`) * 0.4; const d = interpolate(f - ra, [0, 22], [30, 190 + 60 * random(`d${k}`)], {...clamp, easing: Easing.out(Easing.quad)});
        return <div key={k} style={{position: 'absolute', left: W / 2 - 60 + Math.cos(ang) * d, top: RH / 2 + Math.sin(ang) * d * 0.7, width: 14, height: 14, borderRadius: k % 3 ? 7 : 2,
          background: ['#FFD60A', '#34C759', '#FF9F0A', '#FFFFFF'][k % 4], transform: `rotate(${(f - ra) * 15 + k * 30}deg)`, opacity: interpolate(f - ra, [14, 26], [1, 0], clamp)}} />;
      })}
    </div>
  );
};

const Meter: React.FC<{levels: Level[]}> = ({levels}) => {
  const {f, fps, s} = useT();
  const n = levels.length; const H = n * (RH + GAP) - GAP;
  let k = 0; levels.forEach((l, i) => { if (f >= s(l.at)) k = i + 1; });
  const last = k > 0 ? s(levels[k - 1].at) : 0;
  const prevFill = k > 1 ? (k - 1) / n : 0; const fill = k / n;
  const p = k > 0 ? spring({frame: f - last, fps, config: {damping: 12, stiffness: 140}}) : 0;
  const cur = prevFill + (fill - prevFill) * Math.min(1, p);
  const col = k > 0 ? levels[k - 1].color : '#CED4DA';
  return (
    <div style={{position: 'absolute', right: -64, top: HEAD, width: 34, height: H, borderRadius: 17, background: 'rgba(233,236,239,.92)', boxShadow: 'inset 0 0 0 2px rgba(0,0,0,.12)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 4, right: 4, bottom: 4, height: `calc(${cur * 100}% - 8px)`, borderRadius: 13, background: col}} />
    </div>
  );
};

export const LevelBoardReel: React.FC<LevelBoardProps> = (p) => {
  const {f, fps, s} = useT();
  const n = p.levels.length;
  const hp = spring({frame: f, fps, config: {damping: 12, stiffness: 200}});
  let k = 0; p.levels.forEach((l, i) => { if (f >= s(l.at)) k = i + 1; });
  const lastAt = k > 0 ? s(p.levels[k - 1].at) : -100;
  const bump = 1 + 0.04 * Math.sin(Math.min(1, (f - lastAt) / 8) * Math.PI) * (f - lastAt < 8 ? 1 : 0);
  return (
    <AbsoluteFill style={{background: p.overlayOnly ? 'transparent' : '#000'}}>
      {!p.overlayOnly && <OffthreadVideo src={src(p.video)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} toneMapped={false} />}
      <div style={{position: 'absolute', left: (1080 - W) / 2 - 20, top: p.top ?? 1000, width: W, height: HEAD + n * (RH + GAP), transform: `scale(${bump})`, transformOrigin: '50% 100%'}}>
        {/* header: title pill + live level counter */}
        <div style={{position: 'absolute', left: 0, top: 0, height: 74, display: 'flex', alignItems: 'center', gap: 16, transform: `scale(${hp})`, transformOrigin: '0 50%'}}>
          <div style={{padding: '0 26px', height: 74, borderRadius: 37, background: '#121417', display: 'flex', alignItems: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 40, color: '#FFFFFF', letterSpacing: '0.02em'}}>{p.title ?? 'IELTS LEVEL UP'}</div>
          <div style={{height: 74, padding: '0 22px', borderRadius: 37, background: '#FFFFFF', boxShadow: 'inset 0 0 0 3px #121417', display: 'flex', alignItems: 'center', gap: 8, fontFamily: FONT, fontWeight: 900, fontSize: 38, color: '#121417'}}>
            {Array.from({length: n}).map((_, i) => <div key={i} style={{width: 22, height: 22, borderRadius: 11, background: i < k ? p.levels[i].color : '#DEE2E6', transform: `scale(${i === k - 1 ? 1 + 0.4 * Math.max(0, 1 - (f - lastAt) / 10) : 1})`}} />)}
            <span style={{marginLeft: 8}}>{k}/{n}</span>
          </div>
        </div>
        {p.levels.map((lv, i) => <Row key={i} lv={lv} i={i} prev={p.levels[i - 1]} n={n} top={i === n - 1} />)}
        <Meter levels={p.levels} />
      </div>
    </AbsoluteFill>
  );
};

export const levelBoardDuration = (p: LevelBoardProps, fps: number) => Math.round(p.end * fps);
