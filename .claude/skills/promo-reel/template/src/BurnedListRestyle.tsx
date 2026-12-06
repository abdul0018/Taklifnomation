import React from 'react';
import {AbsoluteFill, Easing, Img, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/fraunces/600.css';
import '@fontsource/fraunces/600-italic.css';
import '@fontsource/montserrat/700.css';
import {clamp} from './kit';

/**
 * Style U2: font/icon-only restyle of a list that is burned into the user's footage.
 * The old text is removed with a clean plate (tools/clean_plate.py: OpenCV inpaint of the first frame + item areas taken
 * from before they appeared, applied through a feathered text mask in ffmpeg); this overlay then re-sets the same list
 * in the same place: white Fraunces title with a gold italic accent, Montserrat 700 items, gold italic numerals,
 * real app icons / Twemoji. Same timing as the user's edit. Crisp thin dark stroke for legibility, no shadows.
 */

const SERIF = "'Fraunces', 'Georgia', serif";
const SANS = "'Montserrat', 'Arial', sans-serif";
const GOLD = '#F5C76B';
const STROKE: React.CSSProperties = {WebkitTextStroke: '5px rgba(25,18,12,.55)', paintOrder: 'stroke fill'};

if (typeof document !== 'undefined') {
  const h = delayRender('fonts');
  Promise.all(['600 60px Fraunces', 'italic 600 60px Fraunces', '700 60px Montserrat'].map((f) => document.fonts.load(f, 'Aa0‘'))).then(() => continueRender(h)).catch(() => continueRender(h));
}

export type BLItem = {text: string; at: number; y: number; icon?: string; iconRound?: boolean};
export type BurnedListProps = {title: string[]; titleIcon?: string; titleX: number; titleY: number; numX: number; textX: number; items: BLItem[]; end: number};

const useT = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); return {f, fps, s: (x: number) => Math.round(x * fps)}; };

export const BurnedListReel: React.FC<BurnedListProps> = (p) => {
  const {f, fps, s} = useT();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: p.titleX - 300, width: 600, top: p.titleY, textAlign: 'center', color: '#fff', ...STROKE}}>
        <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 52, lineHeight: 1.08}}>{p.title[0]}</div>
        <div style={{fontFamily: SERIF, fontWeight: 600, fontStyle: 'italic', fontSize: 54, lineHeight: 1.1, color: GOLD}}>
          {p.title[1]}{p.titleIcon && <Img src={staticFile(p.titleIcon)} style={{width: 48, height: 48, marginLeft: 10, verticalAlign: '-0.14em'}} />}
        </div>
      </div>
      {p.items.map((it, i) => {
        const a = s(it.at); const on = f >= a;
        const sp = on ? spring({frame: f - a, fps, config: {damping: 14, stiffness: 200, mass: 0.6}}) : 0;
        const w = on ? interpolate(f - a, [0, 10], [0, 1], {...clamp, easing: Easing.out(Easing.quad)}) : 0;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: p.numX, top: it.y, width: 50, textAlign: 'right', fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 40, lineHeight: 1, color: GOLD, ...STROKE}}>{i + 1}</div>
            {on && <div style={{position: 'absolute', left: p.textX, top: it.y + 4, right: 24, fontFamily: SANS, fontWeight: 700, fontSize: 28, lineHeight: 1.12, letterSpacing: '-0.01em', whiteSpace: 'nowrap', color: '#fff', ...STROKE,
              clipPath: `inset(-30% ${(1 - w) * 100}% -40% -2%)`, transform: `translateX(${(1 - sp) * 18}px)`}}>
              {it.text}
              {it.icon && <Img src={staticFile(it.icon)} style={{width: 34, height: 34, marginLeft: 8, verticalAlign: '-0.28em', borderRadius: it.iconRound ? 8 : 0}} />}
            </div>}
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

export const burnedListDuration = (p: BurnedListProps, fps: number) => Math.round(p.end * fps);
