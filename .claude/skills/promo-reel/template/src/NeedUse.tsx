import React from 'react';
import {AbsoluteFill, Easing, Img, OffthreadVideo, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/montserrat/700.css';
import '@fontsource/montserrat/800.css';
import '@fontsource/montserrat/900.css';
import {clamp, src} from './kit';

/**
 * Style X: "Agar BU kerak bo'lsa → BUNDAN foydalan … Hammasi kerak bo'lsa → MANA BU" talking head.
 * Per item: the speaker raises a finger on one side and a white NEED card pops there (emoji + skill,
 * yellow "KERAK BO'LSA" tag). When they point to the other side, the APP card pops there (logo + name,
 * green "FOYDALAN" tag). Finale: a "Hammasi kerak bo'lsa?" pill, skill chips pop on both sides, then
 * all chips fly into one big brand card (Goprep.gg) where the speaker points.
 * Footage untouched (overlayOnly + ffmpeg composite); no shadows, thin outlines only.
 */

const FONT = "'Montserrat', 'Arial', sans-serif";
const CARD = 250;

export type NeedItem = {
  start: number;
  /** NEED card: an emoji, or a big band `score` (e.g. "5.0") in `color`. */
  need: {emoji?: string; score?: string; color?: string; text: string; at: number};
  app: {file: string; name: string; at: number; radius?: number; scale?: number};
};
export type NeedUseProps = {
  video: string;
  overlayOnly?: boolean;
  end: number;
  /** which side the NEED card sits on (screen side of the raised finger). */
  needSide?: 'left' | 'right';
  cardY?: number;
  needTag?: string;
  appTag?: string;
  items: NeedItem[];
  finale?: {
    start: number;
    title: string;
    chips: {emoji: string; text: string}[];
    chipsAt: number;
    brand?: {file: string; name: string; url?: string; at: number; y?: number};
    /** "obuna bo'l" ending: a red subscribe button (bell) pops at `at`, a finger taps it at `tapAt`
     *  and it turns grey with `doneText`. Chips fly into it. Use instead of `brand`. */
    cta?: {text: string; doneText?: string; at: number; tapAt?: number; y?: number};
  };
};

export const needUseDuration = (p: NeedUseProps, fps: number) => Math.round(p.end * fps);

const pop = (f: number, at: number, fps: number) =>
  f < at ? 0 : spring({frame: f - at, fps, config: {damping: 10, stiffness: 240, mass: 0.6}});

const Tag: React.FC<{text: string; color: string; textColor?: string}> = ({text, color, textColor = '#111'}) => (
  <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 26, letterSpacing: '0.03em', color: textColor, background: color,
    borderRadius: 14, padding: '6px 14px', marginBottom: 12, whiteSpace: 'nowrap'}}>{text}</div>
);

const Card: React.FC<{x: number; y: number; p: number; o: number; tag: string; tagColor: string; tagText?: string; children: React.ReactNode; label: string; ring?: number; ringColor?: string}> =
  ({x, y, p, o, tag, tagColor, tagText, children, label, ring = 0, ringColor = '#34C759'}) => {
    if (p <= 0.001) return null;
    return (
      <div style={{position: 'absolute', left: x - 170, top: y, width: 340, display: 'flex', flexDirection: 'column', alignItems: 'center',
        opacity: Math.min(1, p * 1.6) * (1 - o), transform: `translateY(${(1 - Math.min(1, p)) * 30}px) scale(${(0.6 + 0.4 * p) * (1 - 0.2 * o)})`, transformOrigin: '50% 60%'}}>
        <Tag text={tag} color={tagColor} textColor={tagText} />
        <div style={{position: 'relative'}}>
          {ring > 0 && ring < 1 && <div style={{position: 'absolute', inset: -10 - 44 * ring, borderRadius: 40 + 30 * ring, border: `${7 * (1 - ring)}px solid ${ringColor}`, opacity: 1 - ring}} />}
          <div style={{width: CARD, height: CARD, borderRadius: 34, background: '#fff', boxShadow: 'inset 0 0 0 2px rgba(0,0,0,.12)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, overflow: 'hidden'}}>
            {children}
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: label.length > 11 ? 24 : 30, color: '#111', textAlign: 'center', lineHeight: 1.05, padding: '0 10px'}}>{label}</div>
          </div>
        </div>
      </div>
    );
  };

export const NeedUseReel: React.FC<NeedUseProps> = (p) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = (t: number) => Math.round(t * fps);
  const Y = p.cardY ?? 600;
  const LX = 205, RX = 875;
  const needX = (p.needSide ?? 'left') === 'left' ? LX : RX;
  const appX = needX === LX ? RX : LX;
  const fin = p.finale;

  return (
    <AbsoluteFill style={{backgroundColor: p.overlayOnly ? 'transparent' : '#000'}}>
      {!p.overlayOnly && p.video && <OffthreadVideo src={src(p.video)} />}
      {p.items.map((it, i) => {
        const outAt = i < p.items.length - 1 ? s(p.items[i + 1].start) : fin ? s(fin.start) : s(p.end) + 1;
        if (f >= outAt + 6) return null;
        const o = interpolate(f, [outAt - 1, outAt + 5], [0, 1], clamp);
        const pn = pop(f, s(it.need.at), fps);
        const pa = pop(f, s(it.app.at), fps);
        const ring = interpolate(f, [s(it.app.at), s(it.app.at) + 14], [0, 1], clamp);
        const L = 150 * (it.app.scale ?? 1);
        return (
          <React.Fragment key={i}>
            <Card x={needX} y={Y} p={pn} o={o} tag={p.needTag ?? 'KERAK BO‘LSA'} tagColor="#FFD60A" label={it.need.text}>
              {it.need.score
                ? <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 116, lineHeight: 0.9, color: it.need.color ?? '#111', letterSpacing: '-0.03em'}}>{it.need.score}</div>
                : <Img src={src(it.need.emoji ?? '')} style={{width: 110, height: 110}} />}
            </Card>
            <Card x={appX} y={Y} p={pa} o={o} tag={p.appTag ?? 'FOYDALAN ✓'} tagColor="#34C759" tagText="#fff" label={it.app.name} ring={ring}>
              <Img src={src(it.app.file)} style={{width: L, height: L, objectFit: 'contain', borderRadius: it.app.radius ?? 30}} />
            </Card>
          </React.Fragment>
        );
      })}
      {fin && f >= s(fin.start) && (() => {
        const tp = pop(f, s(fin.start), fps);
        const endAt = fin.cta ? fin.cta.at : fin.brand ? fin.brand.at : p.end + 1;
        const bp = fin.brand ? pop(f, s(fin.brand.at), fps) : 0;
        const fly = interpolate(f, [s(endAt) - 6, s(endAt) + 4], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
        const BY = fin.cta ? fin.cta.y ?? 1080 : fin.brand?.y ?? 1080;
        const ring = interpolate(f, [s(endAt), s(endAt) + 16], [0, 1], clamp);
        const slots = [[LX, Y + 40], [LX, Y + 230], [RX, Y + 40], [RX, Y + 230]];
        return (
          <>
            <div style={{position: 'absolute', top: Y - 150, left: 0, right: 0, display: 'flex', justifyContent: 'center',
              opacity: Math.min(1, tp * 1.6), transform: `scale(${0.7 + 0.3 * tp})`}}>
              <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 52, color: '#111', background: '#fff', borderRadius: 28, padding: '14px 34px',
                boxShadow: 'inset 0 0 0 2px rgba(0,0,0,.12)'}}>{fin.title}</div>
            </div>
            {fin.chips.map((c, i) => {
              const cp = pop(f, s(fin.chipsAt) + i * 4, fps);
              if (cp <= 0.001 || fly >= 1) return null;
              const [x0, y0] = slots[i % 4];
              const x = x0 + (540 - x0) * fly, y = y0 + (BY + 120 - y0) * fly;
              return (
                <div key={i} style={{position: 'absolute', left: x - 170, top: y, width: 340, display: 'flex', justifyContent: 'center',
                  opacity: Math.min(1, cp * 1.6) * (1 - fly), transform: `scale(${(0.6 + 0.4 * cp) * (1 - 0.6 * fly)})`}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 12, background: '#fff', borderRadius: 26, padding: '14px 26px',
                    boxShadow: 'inset 0 0 0 2px rgba(0,0,0,.12)', fontFamily: FONT, fontWeight: 900, fontSize: 40, color: '#111', whiteSpace: 'nowrap'}}>
                    <Img src={src(c.emoji)} style={{width: 54, height: 54}} />{c.text}
                  </div>
                </div>
              );
            })}
            {fin.cta && f >= s(fin.cta.at) && (() => {
              const c = fin.cta!;
              const cp = pop(f, s(c.at), fps);
              const tapF = s(c.tapAt ?? c.at + 0.6);
              const hand = interpolate(f, [tapF - 10, tapF - 1], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
              const press = interpolate(f, [tapF - 1, tapF + 1, tapF + 5], [0, 1, 0], clamp);
              const done = f >= tapF;
              const tr = interpolate(f, [tapF, tapF + 16], [0, 1], clamp);
              const bell = done ? Math.sin((f - tapF) * 1.3) * 18 * Math.max(0, 1 - (f - tapF) / 24) : 0;
              return (
                <div style={{position: 'absolute', left: 0, right: 0, top: BY, display: 'flex', justifyContent: 'center',
                  opacity: Math.min(1, cp * 1.6), transform: `scale(${(0.5 + 0.5 * cp) * (1 - 0.06 * press)})`}}>
                  <div style={{position: 'relative'}}>
                    {ring > 0 && ring < 1 && <div style={{position: 'absolute', inset: -10 - 46 * ring, borderRadius: 70, border: `${8 * (1 - ring)}px solid #FF2D2D`, opacity: 1 - ring}} />}
                    {done && tr < 1 && <div style={{position: 'absolute', inset: -10 - 46 * tr, borderRadius: 70, border: `${8 * (1 - tr)}px solid #fff`, opacity: 1 - tr}} />}
                    <div style={{display: 'flex', alignItems: 'center', gap: 18, borderRadius: 60, padding: '26px 50px',
                      background: done ? '#EDEDED' : '#FF1E1E', boxShadow: done ? 'inset 0 0 0 3px rgba(0,0,0,.14)' : 'none',
                      fontFamily: FONT, fontWeight: 900, fontSize: 62, letterSpacing: '0.01em', color: done ? '#222' : '#fff', whiteSpace: 'nowrap'}}>
                      <Img src={src('emoji/1f514.svg')} style={{width: 70, height: 70, transform: `rotate(${bell}deg)`, transformOrigin: '50% 10%'}} />
                      {done ? c.doneText ?? 'OBUNA BO‘LINDI ✓' : c.text}
                    </div>
                    {hand > 0.001 && f < tapF + 18 && (
                      <Img src={src('emoji/1f446.svg')} style={{position: 'absolute', width: 120, height: 120, right: 30,
                        top: 70 + (1 - hand) * 160 + press * 12, opacity: Math.min(1, hand * 2) * interpolate(f, [tapF + 10, tapF + 18], [1, 0], clamp)}} />
                    )}
                  </div>
                </div>
              );
            })()}
            {fin.brand && bp > 0.001 && (
              <div style={{position: 'absolute', left: 0, right: 0, top: BY, display: 'flex', flexDirection: 'column', alignItems: 'center',
                opacity: Math.min(1, bp * 1.6), transform: `scale(${0.5 + 0.5 * bp})`, transformOrigin: '50% 50%'}}>
                <div style={{position: 'relative'}}>
                  {ring > 0 && ring < 1 && <div style={{position: 'absolute', inset: -12 - 60 * ring, borderRadius: 50 + 40 * ring, border: `${8 * (1 - ring)}px solid #34C759`, opacity: 1 - ring}} />}
                  <div style={{width: 300, height: 300, borderRadius: 44, background: '#fff', boxShadow: 'inset 0 0 0 3px #34C759',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
                    <Img src={src(fin.brand!.file)} style={{width: 190, height: 190, objectFit: 'contain'}} />
                    <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 36, color: '#111'}}>{fin.brand!.name}</div>
                  </div>
                </div>
              </div>
            )}
          </>
        );
      })()}
    </AbsoluteFill>
  );
};
