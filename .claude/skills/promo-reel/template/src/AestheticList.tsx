import React from 'react';
import {AbsoluteFill, Easing, Img, OffthreadVideo, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/fraunces/500.css';
import '@fontsource/fraunces/600.css';
import '@fontsource/fraunces/500-italic.css';
import '@fontsource/fraunces/600-italic.css';
import '@fontsource/sacramento/400.css';
import {clamp, src} from './kit';

/**
 * Style U: aesthetic "journal list" restyle for a letterboxed talking-head edit (the user's own handmade list edit).
 * The black letterbox bars become a warm cream page; a serif title (Fraunces) sits in the top bar with a script accent
 * (Sacramento); an opaque cream card covers the old burned-in list on the right of the picture band, and the new list
 * writes in item by item as the speaker says it (italic terracotta numerals, hairline dividers, small brand icons).
 * The bottom bar carries a progress row and the brand signature. No shadows; the footage is untouched (composited in ffmpeg).
 */

const SERIF = "'Fraunces', 'Georgia', serif";
const SCRIPT = "'Sacramento', cursive";
const CREAM = '#F3ECE1'; const CARD = '#FBF7F0'; const INK = '#2E2621'; const TERRA = '#B5653E'; const LINE = '#DCCFBE'; const MUTED = '#8C7B6B';

if (typeof document !== 'undefined') {
  const h = delayRender('fonts');
  Promise.all(['500 60px Fraunces', '600 60px Fraunces', 'italic 500 60px Fraunces', 'italic 600 60px Fraunces', '400 60px Sacramento']
    .map((f) => document.fonts.load(f, 'Aa0‘'))).then(() => continueRender(h)).catch(() => continueRender(h));
}

export type ListItem = {text: string; at: number; icon?: string; emoji?: string};
export type AestheticListProps = {video: string; overlayOnly?: boolean; band: {y: number; h: number};
  card: {x: number; y: number; w: number; h: number}; eyebrow: string; title: string[]; accent?: string; items: ListItem[]; brand?: string; end: number};

const useT = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); return {f, fps, s: (x: number) => Math.round(x * fps)}; };
const ease = Easing.bezier(0.22, 1, 0.36, 1);

const Item: React.FC<{it: ListItem; i: number; active: boolean; h: number}> = ({it, i, active, h}) => {
  const {f, s} = useT();
  const a = s(it.at);
  const p = interpolate(f, [a, a + 12], [0, 1], {...clamp, easing: ease});
  const w = interpolate(f, [a + 2, a + 16], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
  const ul = interpolate(f, [a + 6, a + 18], [0, 1], {...clamp, easing: Easing.out(Easing.quad)});
  const shown = f >= a;
  return (
    <div style={{position: 'relative', height: h, display: 'flex', alignItems: 'center', gap: 18, borderTop: i === 0 ? 'none' : `1.5px solid ${LINE}`}}>
      <div style={{width: 52, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 46, color: shown ? TERRA : '#CDBFAE', textAlign: 'right', lineHeight: 1}}>{i + 1}</div>
      <div style={{flex: 1, position: 'relative', opacity: shown ? 1 : 0}}>
        <div style={{fontFamily: SERIF, fontWeight: 500, fontSize: 33, lineHeight: 1.15, color: INK, transform: `translateY(${(1 - p) * 14}px)`,
          clipPath: `inset(-20% ${(1 - w) * 100}% -30% 0)`}}>
          {it.text}
          {it.icon && <Img src={staticFile(it.icon)} style={{width: 40, height: 40, borderRadius: 10, objectFit: 'cover', marginLeft: 10, verticalAlign: '-0.28em'}} />}
          {it.emoji && <Img src={staticFile(it.emoji)} style={{width: 36, height: 36, marginLeft: 10, verticalAlign: '-0.22em'}} />}
        </div>
        {/* soft highlighter under the item being spoken */}
        <div style={{position: 'absolute', left: -6, bottom: -6, height: 12, width: '70%', borderRadius: 6, background: TERRA, opacity: active ? 0.22 : 0.0,
          transform: `scaleX(${ul})`, transformOrigin: '0 50%'}} />
      </div>
    </div>
  );
};

export const AestheticListReel: React.FC<AestheticListProps> = (p) => {
  const {f, fps, s} = useT();
  const n = p.items.length;
  let k = -1; p.items.forEach((it, i) => { if (f >= s(it.at)) k = i; });
  const pageIn = interpolate(f, [0, 10], [0, 1], {...clamp, easing: ease});
  const cardIn = spring({frame: f - 3, fps, config: {damping: 16, stiffness: 150}});
  const t1 = interpolate(f, [4, 18], [0, 1], {...clamp, easing: ease});
  const t2 = interpolate(f, [10, 24], [0, 1], {...clamp, easing: ease});
  const acc = interpolate(f, [16, 34], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
  const {band, card} = p;
  const pad = 34; const head = 0; const ih = (card.h - pad * 2 - head) / n;
  return (
    <AbsoluteFill style={{background: p.overlayOnly ? 'transparent' : '#000'}}>
      {!p.overlayOnly && <OffthreadVideo src={src(p.video)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} toneMapped={false} />}
      {/* cream page over the letterbox bars (never over the picture band) */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: band.y, background: CREAM, opacity: pageIn}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: band.y + band.h, bottom: 0, background: CREAM, opacity: pageIn}} />
      {/* hairline frame around the picture band */}
      <div style={{position: 'absolute', left: 28, right: 28, top: band.y - 16, height: band.h + 32, border: `1.5px solid ${LINE}`, borderRadius: 6, opacity: pageIn}} />
      {/* title block */}
      <div style={{position: 'absolute', left: 0, right: 0, top: band.y - 400, height: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', gap: 6}}>
        <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 24, letterSpacing: '0.34em', marginRight: '-0.34em', color: TERRA, textTransform: 'uppercase', opacity: t1}}>{p.eyebrow}</div>
        {p.title.map((l, i) => (
          <div key={i} style={{fontFamily: SERIF, fontWeight: 600, fontSize: 66, lineHeight: 1.08, color: INK, textAlign: 'center', whiteSpace: 'nowrap',
            opacity: i === 0 ? t1 : t2, transform: `translateY(${(1 - (i === 0 ? t1 : t2)) * 18}px)`}}>{l}</div>
        ))}
        {p.accent && <div style={{fontFamily: SCRIPT, fontSize: 74, lineHeight: 0.9, color: TERRA, marginTop: 2, clipPath: `inset(-30% ${(1 - acc) * 100}% -30% 0)`}}>{p.accent}</div>}
      </div>
      {/* list card covering the old burned-in list */}
      <div style={{position: 'absolute', left: card.x, top: card.y, width: card.w, height: card.h, borderRadius: 26, background: CARD, boxShadow: `inset 0 0 0 1.5px ${LINE}`,
        transform: `translateX(${(1 - cardIn) * 80}px)`, opacity: Math.min(1, cardIn * 1.6), padding: `${pad}px 30px ${pad}px 18px`, boxSizing: 'border-box'}}>
        {p.items.map((it, i) => <Item key={i} it={it} i={i} active={i === k} h={ih} />)}
      </div>
      {/* bottom: progress + signature */}
      <div style={{position: 'absolute', left: 0, right: 0, top: band.y + band.h + 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, opacity: pageIn}}>
        <div style={{display: 'flex', gap: 14, alignItems: 'center'}}>
          {p.items.map((_, i) => <div key={i} style={{width: i === k ? 46 : 14, height: 14, borderRadius: 7, background: i <= k ? TERRA : LINE}} />)}
        </div>
        <div style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 500, fontSize: 34, color: MUTED}}>{k >= 0 ? `${k + 1} / ${n}` : `0 / ${n}`}</div>
        {p.brand && <div style={{fontFamily: SCRIPT, fontSize: 70, color: INK, marginTop: 10}}>{p.brand}</div>}
      </div>
    </AbsoluteFill>
  );
};

export const aestheticListDuration = (p: AestheticListProps, fps: number) => Math.round(p.end * fps);
