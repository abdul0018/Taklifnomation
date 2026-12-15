import React from 'react';
import {AbsoluteFill, Easing, OffthreadVideo, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, CharReveal, CommentBox, CtaKeyword, FONT, GridBoard, HERO_BG, LightLeak, Sparks, clamp, src} from './kit';

/**
 * Style A2 "VOX style" quiz: the user's first reference look (orange hero / grid board / kinetic words / “LINK” CTA)
 * animated to the AUDIO of a short clip (e.g. Preppy asking "Qaysi biri to'g'ri? I do my homework yoki I make my homework?").
 * Every word lands on its spoken timestamp (seconds on the global timeline). Hard cuts between scenes.
 * Scenes: hero (hook + clip card) → question board → option A (punch word) → "YOKI" punch on orange →
 * option B → decide board (countdown) → verdict (✗ / ✓ + rules) → LINK CTA with a typed comment.
 * No drop shadows anywhere (user rule): crisp borders only.
 */

export type TW = {w: string; at: number; punch?: boolean; accent?: boolean};
export type VoxQuizProps = {
  clip: string;
  hook: {title: TW[]; sub: string; subAt: number; tags: {label: string; x: number; y: number; at: number}[]};
  question: {start: number; label: string; words: TW[]};
  options: {start: number; letter: string; words: TW[]}[];
  orWord: {start: number; text: string; at: number; q?: number};
  decide: {start: number; title: string; timerAt: number; timerEnd: number; correct: number; wrongAt: number; rightAt: number; rules: {k: string; v: string; at: number}[]};
  cta: {start: number; line1: string; line2: string; line2At: number; keyword: string; keywordAt: number; comment?: string; commentAt?: number};
  end: number;
};

const useG = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); return {f, fps, s: (x: number) => Math.round(x * fps)}; };

/** one word: drop in with fade+blur+scale (Style A), or punch (1.45→1, heavy blur, orange) */
const Word: React.FC<{t: TW; size: number; color?: string}> = ({t, size, color}) => {
  const {f, fps, s} = useG();
  const d = f - s(t.at);
  if (d < 0) return <span style={{display: 'inline-block', opacity: 0, fontSize: size, margin: '0 0.12em'}}>{t.w}</span>;
  const p = spring({frame: d, fps, config: t.punch ? {damping: 12, stiffness: 260, mass: 0.7} : {damping: 15, stiffness: 170, mass: 0.7}});
  const op = interpolate(d, [0, t.punch ? 3 : 5], [0, 1], clamp);
  const blur = interpolate(d, [0, t.punch ? 6 : 7], [t.punch ? 16 : 10, 0], clamp);
  const sc = t.punch ? interpolate(p, [0, 1], [1.45, 1]) : interpolate(p, [0, 1], [0.88, 1]);
  const dy = t.punch ? 0 : interpolate(p, [0, 1], [-0.45, 0]);
  return (
    <span style={{display: 'inline-block', margin: '0 0.12em', fontSize: size, color: color ?? (t.punch || t.accent ? C.orange : C.ink), opacity: op, filter: `blur(${blur}px)`, transform: `translateY(${dy}em) scale(${sc})`}}>{t.w}</span>
  );
};

const shakeAt = (f: number, at: number, amt = 16, len = 10) => {
  const d = f - at; if (d < 0 || d > len) return {x: 0, y: 0};
  const k = amt * (1 - d / len); return {x: (random(`sx${f}`) - 0.5) * 2 * k, y: (random(`sy${f}`) - 0.5) * 2 * k};
};

const Flash: React.FC<{at: number; strength?: number}> = ({at, strength = 0.7}) => {
  const {f} = useG(); const d = f - at; if (d < 0 || d > 6) return null;
  return <AbsoluteFill style={{background: '#fff', opacity: interpolate(d, [0, 6], [strength, 0], clamp)}} />;
};

/** the user's clip in a white-bordered card, time-synced to the global timeline, slow 1→1.06 zoom */
const ClipCard: React.FC<{clip: string; x: number; y: number; w: number; from: number; dur: number; enterAt?: number; border?: string}> = ({clip, x, y, w, from, dur, enterAt, border = C.white}) => {
  const {f, fps} = useG();
  const e = enterAt === undefined ? 1 : spring({frame: f - enterAt, fps, config: {damping: 14, stiffness: 170}});
  const z = interpolate(f - from, [0, dur], [1, 1.06], clamp);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: w, borderRadius: 40, overflow: 'hidden', border: `10px solid ${border}`, background: '#fff',
      transform: `scale(${interpolate(e, [0, 1], [0.7, 1])})`, opacity: interpolate(e, [0, 0.3], [0, 1], clamp)}}>
      {/* no Sequence/startFrom: the clip frame always equals the global frame, so it stays in sync with the audio */}
      <OffthreadVideo src={src(clip)} muted style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})`}} />
    </div>
  );
};

const Pill: React.FC<{label: string; x: number; y: number; at: number}> = ({label, x, y, at}) => {
  const {f, fps} = useG(); if (f < at) return null;
  const p = spring({frame: f - at, fps, config: {damping: 11, stiffness: 220}});
  return (
    <div style={{position: 'absolute', left: `${x}%`, top: `${y}%`, transform: `translate(-50%,-100%) scale(${p})`, transformOrigin: '50% 100%'}}>
      <div style={{background: C.white, color: C.ink, fontWeight: 800, fontSize: 46, padding: '6px 26px', borderRadius: 18, whiteSpace: 'nowrap'}}>{label}</div>
      <div style={{width: 0, height: 0, margin: '0 auto', borderLeft: '13px solid transparent', borderRight: '13px solid transparent', borderTop: `13px solid ${C.white}`}} />
    </div>
  );
};

const Letter: React.FC<{l: string; at: number; size?: number; fill?: string; color?: string}> = ({l, at, size = 120, fill = C.orange, color = C.white}) => {
  const {f, fps} = useG(); const p = f < at ? 0 : spring({frame: f - at, fps, config: {damping: 10, stiffness: 240}});
  return <div style={{width: size, height: size, borderRadius: size / 2, background: fill, color, fontWeight: 900, fontSize: size * 0.56, lineHeight: `${size}px`, textAlign: 'center', transform: `scale(${p})`, flexShrink: 0}}>{l}</div>;
};

export const VoxQuizReel: React.FC<VoxQuizProps> = (p) => {
  const {f, fps, s} = useG();
  const inRange = (a: number, b: number) => f >= s(a) && f < s(b);
  const [A, B] = p.options;
  const font: React.CSSProperties = {fontFamily: FONT, letterSpacing: '-0.03em'};

  // ---------- 1. hero ----------
  if (f < s(p.question.start)) {
    const dur = s(p.question.start);
    return (
      <AbsoluteFill style={{background: HERO_BG, ...font}}>
        <div style={{position: 'absolute', top: 170, width: '100%', textAlign: 'center', fontWeight: 900, color: C.white, lineHeight: 1}}>
          <div style={{display: 'flex', justifyContent: 'center', columnGap: '0.22em'}}>{p.hook.title.map((t, i) => <Word key={i} t={t} size={124} color={C.white} />)}</div>
          <CharReveal text={p.hook.sub} delay={s(p.hook.subAt)} perChar={1.2} style={{fontStyle: 'italic', fontWeight: 500, fontSize: 66, marginTop: 16, letterSpacing: '-0.01em'}} />
        </div>
        <ClipCard clip={p.clip} x={100} y={620} w={880} from={0} dur={dur} />
        {p.hook.tags.map((g, i) => <Pill key={i} label={g.label} x={g.x} y={g.y} at={s(g.at)} />)}
        <Flash at={0} strength={0.55} />
        <LightLeak dur={dur} frames={7} />
      </AbsoluteFill>
    );
  }

  // ---------- 2. question ----------
  if (inRange(p.question.start, A.start)) {
    const st = s(p.question.start);
    const lab = interpolate(f - st, [0, 6], [0, 1], clamp);
    return (
      <GridBoard>
        <AbsoluteFill style={font}>
          <div style={{position: 'absolute', top: 250, width: '100%', display: 'flex', justifyContent: 'center'}}>
            <div style={{background: C.orange, color: C.white, fontWeight: 700, fontSize: 50, padding: '6px 22px', borderRadius: 6, opacity: lab, transform: `translateY(${(1 - lab) * -20}px)`, letterSpacing: '-0.01em'}}>{p.question.label}</div>
          </div>
          <div style={{position: 'absolute', top: 380, width: '100%', textAlign: 'center', fontWeight: 900, lineHeight: 1.02}}>
            <div style={{display: 'flex', justifyContent: 'center', columnGap: '0.22em'}}>{p.question.words.slice(0, -1).map((t, i) => <Word key={i} t={t} size={150} />)}</div>
            <div style={{display: 'flex', justifyContent: 'center'}}><Word t={p.question.words[p.question.words.length - 1]} size={190} /></div>
          </div>
          <ClipCard clip={p.clip} x={210} y={900} w={660} from={st} dur={s(A.start) - st} border={C.ink} enterAt={st} />
        </AbsoluteFill>
      </GridBoard>
    );
  }

  // ---------- 3/5. options ----------
  const option = (o: typeof A) => {
    const st = s(o.start);
    const punch = o.words.find((w) => w.punch);
    const sh = punch ? shakeAt(f, s(punch.at), 14) : {x: 0, y: 0};
    return (
      <GridBoard>
        <AbsoluteFill style={{...font, transform: `translate(${sh.x}px, ${sh.y}px)`}}>
          <div style={{position: 'absolute', top: 230, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26}}>
            <Letter l={o.letter} at={st + 2} />
            <div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 58, color: C.ink, opacity: interpolate(f - st - 4, [0, 6], [0, 1], clamp), letterSpacing: '-0.01em'}}>variant</div>
          </div>
          <div style={{position: 'absolute', top: 360, height: 700, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontWeight: 900, lineHeight: 0.95}}>
            <div style={{display: 'flex'}}>{o.words.filter((w) => !w.punch).slice(0, 1).map((t, i) => <Word key={i} t={t} size={118} />)}</div>
            {punch && <div style={{display: 'flex', margin: '6px 0 2px'}}><Word t={punch} size={punch.w.length > 3 ? 290 : 340} /></div>}
            <div style={{display: 'flex', fontWeight: 800}}>{o.words.filter((w) => !w.punch).slice(1).map((t, i) => <Word key={i} t={t} size={118} />)}</div>
          </div>
          <ClipCard clip={p.clip} x={290} y={1100} w={500} from={st} dur={s(p.end)} border={C.ink} />
          {punch && <Flash at={s(punch.at)} strength={0.35} />}
        </AbsoluteFill>
      </GridBoard>
    );
  };
  if (inRange(A.start, p.orWord.start)) return option(A);

  // ---------- 4. YOKI punch on orange ----------
  if (inRange(p.orWord.start, B.start)) {
    const at = s(p.orWord.at); const d = f - at;
    const sc = d < 0 ? 0 : interpolate(spring({frame: d, fps, config: {damping: 11, stiffness: 260}}), [0, 1], [1.6, 1]);
    const sh = shakeAt(f, at, 22);
    const qa = s(p.orWord.q ?? p.orWord.at + 0.25);
    const q = f < qa ? 0 : spring({frame: f - qa, fps, config: {damping: 8, stiffness: 200}});
    return (
      <AbsoluteFill style={{background: HERO_BG, ...font, alignItems: 'center', justifyContent: 'center', transform: `translate(${sh.x}px, ${sh.y}px)`}}>
        <div style={{display: 'flex', alignItems: 'flex-end', fontWeight: 900, color: C.white, lineHeight: 1}}>
          <span style={{fontSize: 290, opacity: d < 0 ? 0 : interpolate(d, [0, 3], [0, 1], clamp), filter: `blur(${interpolate(d, [0, 6], [16, 0], clamp)}px)`, transform: `scale(${sc})`, display: 'inline-block'}}>{p.orWord.text}</span>
          <span style={{fontSize: 290, color: C.ink, display: 'inline-block', transform: `scale(${q}) rotate(${(1 - q) * 40}deg)`, marginLeft: 10}}>?</span>
        </div>
        <Flash at={at} strength={0.5} />
      </AbsoluteFill>
    );
  }
  if (inRange(B.start, p.decide.start)) return option(B);

  // ---------- 6/7. decide + verdict ----------
  if (inRange(p.decide.start, p.cta.start)) {
    const st = s(p.decide.start);
    const wA = s(p.decide.wrongAt), rA = s(p.decide.rightAt);
    const timerOn = f >= s(p.decide.timerAt) && f < wA;
    const left = Math.max(0, 3 - Math.floor(interpolate(f, [s(p.decide.timerAt), s(p.decide.timerEnd)], [0, 3], clamp)));
    const tp = spring({frame: f - s(p.decide.timerAt), fps, config: {damping: 12, stiffness: 220}});
    const beat = 1 + 0.08 * Math.abs(Math.sin(((f - s(p.decide.timerAt)) / fps) * Math.PI * 2));
    return (
      <GridBoard>
        <AbsoluteFill style={font}>
          <div style={{position: 'absolute', top: 200, width: '100%', display: 'flex', justifyContent: 'center', columnGap: '0.22em', fontWeight: 900}}>
            {p.decide.title.split(' ').map((w, i) => <Word key={i} t={{w, at: p.decide.start + 0.05 + i * 0.15, accent: i < 2}} size={104} />)}
          </div>
          {timerOn && (
            <div style={{position: 'absolute', top: 360, width: '100%', display: 'flex', justifyContent: 'center'}}>
              <div style={{width: 150, height: 150, borderRadius: 75, background: left <= 1 ? '#E53935' : C.ink, color: C.white, fontWeight: 900, fontSize: 96, lineHeight: '150px', textAlign: 'center', transform: `scale(${tp * beat})`}}>{left}</div>
            </div>
          )}
          {[A, B].map((o, i) => {
            const enter = spring({frame: f - st - 4 - i * 4, fps, config: {damping: 14, stiffness: 180}});
            const right = i === p.decide.correct;
            const won = right && f >= rA ? spring({frame: f - rA, fps, config: {damping: 10, stiffness: 200}}) : 0;
            const lost = !right && f >= wA;
            const strike = lost ? interpolate(f - wA, [0, 7], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)}) : 0;
            const sh = !right ? shakeAt(f, wA, 18, 12) : {x: 0, y: 0};
            const top = 560 + i * 250;
            return (
              <div key={i} style={{position: 'absolute', left: 70, width: 940, top, height: 200, borderRadius: 34, border: `5px solid ${C.ink}`,
                background: won > 0 ? C.orange : C.white, display: 'flex', alignItems: 'center', gap: 30, padding: '0 34px', boxSizing: 'border-box',
                opacity: interpolate(enter, [0, 0.4], [0, 1], clamp) * (lost ? 0.55 + 0.45 * (1 - strike) : 1),
                transform: `translate(${sh.x + (1 - enter) * (i ? 220 : -220)}px, ${sh.y}px) scale(${1 + 0.06 * Math.sin(Math.min(1, won) * Math.PI)})`}}>
                <Letter l={o.letter} at={st + 6 + i * 4} size={110} fill={won > 0 ? C.white : C.orange} color={won > 0 ? C.orange : C.white} />
                <div style={{fontWeight: 800, fontSize: 62, color: won > 0 ? C.white : C.ink, whiteSpace: 'nowrap', position: 'relative'}}>
                  {o.words.map((w, k) => <span key={k} style={{color: w.punch ? (won > 0 ? C.white : C.orange) : undefined, fontWeight: w.punch ? 900 : 800}}>{w.w}{k < o.words.length - 1 ? ' ' : ''}</span>)}
                  {lost && <span style={{position: 'absolute', left: '-3%', right: '-3%', top: '50%', height: 12, background: '#E53935', borderRadius: 6, transformOrigin: '0 50%', transform: `rotate(-3deg) scaleX(${strike})`}} />}
                </div>
                <div style={{marginLeft: 'auto', fontSize: 110, fontWeight: 900, lineHeight: 1, color: right ? C.white : '#E53935',
                  transform: `scale(${right ? won : lost ? spring({frame: f - wA, fps, config: {damping: 9, stiffness: 240}}) : 0})`}}>{right ? '✓' : '✗'}</div>
              </div>
            );
          })}
          <div style={{position: 'absolute', top: 1150, width: '100%'}}>
            {p.decide.rules.map((r, i) => {
              const d = f - s(r.at); const o = interpolate(d, [0, 6], [0, 1], clamp);
              return (
                <div key={i} style={{display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 22, marginBottom: 28, opacity: o, filter: `blur(${interpolate(d, [0, 7], [10, 0], clamp)}px)`, transform: `translateY(${(1 - o) * -24}px)`}}>
                  <span style={{fontWeight: 900, fontSize: 86, color: i === 0 ? C.orange : C.ink}}>{r.k}</span>
                  <span style={{fontWeight: 500, fontStyle: 'italic', fontSize: 58, color: C.ink, letterSpacing: '-0.01em'}}>{r.v}</span>
                </div>
              );
            })}
          </div>
          <Sparks at={rA} count={12} radius={420} />
          <Flash at={rA} strength={0.3} />
        </AbsoluteFill>
      </GridBoard>
    );
  }

  // ---------- 8. CTA ----------
  const st = s(p.cta.start);
  return (
    <GridBoard>
      <AbsoluteFill style={{...font, alignItems: 'center'}}>
        <div style={{position: 'absolute', top: 470, width: '100%', display: 'flex', justifyContent: 'center', columnGap: '0.22em', fontWeight: 800}}>
          {p.cta.line1.split(' ').map((w, i) => <Word key={i} t={{w, at: p.cta.start + 0.08 + i * 0.17}} size={100} />)}
        </div>
        <CharReveal text={p.cta.line2} delay={s(p.cta.line2At)} perChar={1.3} style={{position: 'absolute', top: 600, width: '100%', fontStyle: 'italic', fontWeight: 500, fontSize: 70, color: C.ink, letterSpacing: '-0.01em'}} />
        <div style={{position: 'absolute', top: 730, width: '100%', display: 'flex', justifyContent: 'center'}}><CtaKeyword text={p.cta.keyword} at={s(p.cta.keywordAt)} fontSize={250} /></div>
        <div style={{position: 'absolute', top: 640, left: 0, right: 0, height: 400}}><Sparks at={s(p.cta.keywordAt) - 2} count={10} radius={330} /></div>
        {p.cta.comment && <div style={{position: 'absolute', top: 1180, width: '100%', display: 'flex', justifyContent: 'center'}}><CommentBox text={p.cta.comment} at={s(p.cta.commentAt ?? p.cta.keywordAt + 0.8)} perChar={4} /></div>}
      </AbsoluteFill>
      <Flash at={st} strength={0.25} />
    </GridBoard>
  );
};

export const voxQuizDuration = (p: VoxQuizProps, fps: number) => Math.round(p.end * fps);
