import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, OffthreadVideo, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/montserrat/800.css';
import '@fontsource/montserrat/900.css';
import {clamp, src} from './kit';

/**
 * Style T: "app reveal" meme reel (reference: "Hazillashyabsanmi? 3 oyda A1 dan C1 ga chiqib bo'lmaydi" → app list).
 * Part 1: the user's clip with a white rounded hook box (black Montserrat 900, one red phrase, emoji).
 * Part 2: black screen. Each app logo spins in with a motion-blur trail, a reaction emoji (💀 / 🤯) pops under it,
 * then a white description box appears above (APP NAME in red + one line of what it does) while the logo greys out.
 * No shadows anywhere. Footage is shown untouched in part 1 (overlayOnly composites it pixel-exact in ffmpeg).
 */

const FONT = "'Montserrat', 'Arial', sans-serif";
if (typeof document !== 'undefined') {
  const h = delayRender('fonts');
  Promise.all(['900 60px Montserrat', '800 60px Montserrat'].map((f) => document.fonts.load(f, 'Aa‘'))).then(() => continueRender(h)).catch(() => continueRender(h));
}

export type RevealApp = {name: string; desc: string; logo: string; at: number; react: string; radius?: number; bg?: string};
export type AppRevealProps = {video: string; overlayOnly?: boolean; clipEnd: number; hook: {lines: string[]; y: number; emoji?: string[]}; apps: RevealApp[]; end: number; music?: string; sfx?: string};

const useT = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); return {f, fps, s: (x: number) => Math.round(x * fps)}; };

/** "plain *red* plain" → spans */
const Rich: React.FC<{t: string}> = ({t}) => <>{t.split(/(\*[^*]+\*)/).map((p, i) => p.startsWith('*') ? <span key={i} style={{color: '#E8204F'}}>{p.slice(1, -1)}</span> : <span key={i}>{p}</span>)}</>;

const Hook: React.FC<AppRevealProps['hook'] & {end: number}> = ({lines, y, emoji, end}) => {
  const {f, fps, s} = useT();
  const p = spring({frame: f - 2, fps, config: {damping: 12, stiffness: 220, mass: 0.6}});
  if (f >= s(end)) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: '#FFFFFF', borderRadius: 34, padding: '22px 34px', textAlign: 'center', fontFamily: FONT, fontWeight: 900, color: '#111', lineHeight: 1.18,
        transform: `scale(${interpolate(p, [0, 1], [0.6, 1])})`, opacity: Math.min(1, p * 2)}}>
        {lines.map((l, i) => <div key={i} style={{fontSize: i === 0 ? 46 : 52, whiteSpace: 'nowrap'}}>
          <Rich t={l} />{i === 0 && emoji?.map((e) => <Img key={e} src={staticFile(e)} style={{width: 50, height: 50, marginLeft: 6, verticalAlign: '-0.18em'}} />)}
        </div>)}
      </div>
    </div>
  );
};

const AppBeat: React.FC<{app: RevealApp; until: number}> = ({app, until}) => {
  const {f, fps, s} = useT();
  const a = s(app.at); const b = s(until);
  if (f < a || f >= b) return null;
  const t = f - a;
  const spin = interpolate(t, [0, 9], [1, 0], {...clamp, easing: Easing.out(Easing.cubic)});
  const sc = spring({frame: t, fps, config: {damping: 11, stiffness: 200, mass: 0.6}});
  const react = t >= 18 ? spring({frame: t - 18, fps, config: {damping: 9, stiffness: 260, mass: 0.5}}) : 0;
  const box = t >= 27 ? spring({frame: t - 27, fps, config: {damping: 13, stiffness: 240, mass: 0.6}}) : 0;
  const grey = interpolate(t, [27, 33], [0, 1], clamp);
  const S = 300;
  return (
    <AbsoluteFill>
      {/* motion-blur trail while spinning in */}
      {spin > 0.05 && [3, 2, 1].map((k) => (
        <div key={k} style={{position: 'absolute', left: 540 - S / 2 + k * 60 * spin, top: 960 - S / 2 - k * 40 * spin, width: S, height: S, opacity: 0.18 * spin,
          transform: `rotate(${(spin + k * 0.12) * 220}deg) scale(${0.6 + 0.4 * sc})`}}>
          <Img src={staticFile(app.logo)} style={{width: '100%', height: '100%', borderRadius: app.radius ?? 64, objectFit: 'cover', filter: 'blur(6px)'}} />
        </div>
      ))}
      <div style={{position: 'absolute', left: 540 - S / 2, top: 960 - S / 2, width: S, height: S, borderRadius: app.radius ?? 64, overflow: 'hidden', background: app.bg,
        transform: `rotate(${spin * 220}deg) scale(${0.6 + 0.4 * sc})`, filter: grey > 0 ? `grayscale(${grey}) brightness(${1 - 0.35 * grey})` : undefined}}>
        <Img src={staticFile(app.logo)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
      {react > 0 && <Img src={staticFile(app.react)} style={{position: 'absolute', left: 540 - 85, top: 1190, width: 170, height: 170,
        transform: `scale(${interpolate(react, [0, 1], [0.3, 1])}) rotate(${(1 - Math.min(1, react)) * -25 + Math.sin(t / 3) * 4}deg)`}} />}
      {box > 0 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center'}}>
          <div style={{width: 820, background: '#FFFFFF', borderRadius: 30, padding: '22px 26px', textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 36, lineHeight: 1.3, color: '#111',
            transform: `scale(${interpolate(box, [0, 1], [0.7, 1])})`, opacity: Math.min(1, box * 2), transformOrigin: '50% 100%'}}>
            <span style={{color: '#E8204F', fontWeight: 900}}>{app.name}</span> – {app.desc}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

export const AppRevealReel: React.FC<AppRevealProps> = (p) => {
  const {f, s} = useT();
  const inClip = f < s(p.clipEnd);
  return (
    <AbsoluteFill style={{background: p.overlayOnly ? (inClip ? 'transparent' : '#000') : '#000'}}>
      {!p.overlayOnly && inClip && <OffthreadVideo src={src(p.video)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} toneMapped={false} />}
      <Hook {...p.hook} end={p.clipEnd} />
      {p.apps.map((a, i) => <AppBeat key={i} app={a} until={p.apps[i + 1]?.at ?? p.end + 1} />)}
      {p.music && <Audio src={staticFile(p.music)} />}
      {p.sfx && <Audio src={staticFile(p.sfx)} />}
    </AbsoluteFill>
  );
};

export const appRevealDuration = (p: AppRevealProps, fps: number) => Math.round(p.end * fps);
