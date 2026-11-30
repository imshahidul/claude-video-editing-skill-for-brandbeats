import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

export const C = {
	paper: '#F6F1EA', ink: '#1D1A17', lime: '#C8F03C', lime2: '#EAF9B8', limeD: '#9BC21B', mut: '#857E74',
	red: '#E5484D', green: '#16A34A', amber: '#F59E0B', violet: '#5B4BFF', line: '#ECE6DC', sand: '#F1ECE3',
};
export const F = {bn: 'Anek, Hind, sans-serif', ui: 'Inter, Hind, sans-serif', serif: 'Serif, serif', mono: 'Mono, monospace'};

/* ---------- time helpers: everything is written in absolute seconds of the voiceover ---------- */
export const SceneStart = createContext(0);
export const useT = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return useContext(SceneStart) + f / fps;
};
export const useSpring = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const s0 = useContext(SceneStart);
	return (t0: number, cfg: Record<string, number> = {}) =>
		spring({frame: f - (t0 - s0) * fps, fps, config: {damping: 15, stiffness: 120, mass: 0.8, ...cfg}});
};
export const ramp = (T: number, a: number, d: number, ease = Easing.out(Easing.cubic)) =>
	interpolate(T, [a, a + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
const BN = '০১২৩৪৫৬৭৮৯';
export const bn = (s: string | number) => String(s).replace(/\d/g, (d) => BN[+d]);
export const fmt = (n: number) => Math.round(n).toLocaleString('en-IN');

/* ---------- primitives ---------- */
type Box = {x?: number; y?: number; w?: number; h?: number; style?: React.CSSProperties; children?: React.ReactNode};
export const Abs: React.FC<Box> = ({x = 0, y = 0, w, h, style, children}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...style}}>{children}</div>
);
export const cardStyle: React.CSSProperties = {
	background: '#fff', borderRadius: 36,
	boxShadow: '0 40px 90px -24px rgba(70,58,25,.28), 0 0 0 1.5px rgba(40,32,10,.05)',
};
export const Card: React.FC<Box> = (p) => <Abs {...p} style={{...cardStyle, ...p.style}} />;
export const Pill: React.FC<{bg?: string; color?: string; size?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({bg = '#fff', color = C.ink, size = 30, style, children}) => (
	<span style={{display: 'inline-flex', alignItems: 'center', gap: 12, padding: `${size * 0.45}px ${size * 0.9}px`, borderRadius: 999, background: bg, color, font: `600 ${size}px ${F.ui}`, whiteSpace: 'nowrap', boxShadow: bg === '#fff' ? '0 14px 40px -12px rgba(70,58,25,.3),0 0 0 1.5px rgba(40,32,10,.05)' : 'none', ...style}}>{children}</span>
);
export const Chip: React.FC<{bg: string; color: string; size?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({bg, color, size = 22, children, style}) => (
	<span style={{display: 'inline-flex', alignItems: 'center', gap: 8, padding: `${size * 0.28}px ${size * 0.7}px`, borderRadius: 999, background: bg, color, font: `600 ${size}px ${F.ui}`, whiteSpace: 'nowrap', ...style}}>{children}</span>
);

const P: Record<string, string> = {
	globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.2 3.6 3.2 14.4 0 18M12 3c-3.2 3.6-3.2 14.4 0 18"/>',
	chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 10h8M8 13h5"/>',
	eye: '<path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
	eyeOff: '<path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0112 5c6.2 0 10 7 10 7a17 17 0 01-3.2 4M6.3 6.3C3.7 8 2 12 2 12s3.8 7 10 7c1.7 0 3.2-.5 4.5-1.2"/>',
	user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7.5 8-7.5s8 3.1 8 7.5"/>',
	users: '<circle cx="9" cy="8" r="3.6"/><path d="M2.5 20c0-3.8 2.9-6.5 6.5-6.5s6.5 2.7 6.5 6.5"/><path d="M16 4.5a3.5 3.5 0 010 7M21.5 20c0-3-1.7-5.4-4.5-6.2"/>',
	cart: '<path d="M2.5 4h2.5l2.2 11h11l2.3-8H6"/><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/>',
	check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
	x: '<path d="M6 6l12 12M18 6L6 18"/>',
	wifiOff: '<path d="M3 3l18 18"/><path d="M8.5 16.5a5 5 0 017 0M5 12.6a10 10 0 015-2.5M19 12.6a10 10 0 00-3-2M2 8.8a15 15 0 014.5-2.7M22 8.8A15 15 0 0011 5.1"/><circle cx="12" cy="20" r="1" fill="currentColor"/>',
	refresh: '<path d="M4 12a8 8 0 0114-5.3L20 9"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 01-14 5.3L4 15"/><path d="M4 20v-5h5"/>',
	target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/>',
	cross: '<circle cx="12" cy="12" r="8"/><path d="M12 1.5v5M12 17.5v5M1.5 12h5M17.5 12h5"/>',
	phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 005 5L15 12l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z"/>',
	wa: '<path d="M4 20.5l1.4-4.2A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4-1z"/><path d="M9 8.5c0 3.5 2.6 6.3 6 6.5l1-1.6-2-1-1 .8c-1-.5-1.9-1.4-2.4-2.4l.8-1-1-2z"/>',
	sms: '<rect x="3" y="4" width="18" height="13" rx="3"/><path d="M8 21l3-4"/><path d="M7.5 10.5h.01M12 10.5h.01M16.5 10.5h.01"/>',
	spark: '<path d="M12 2.5l2.2 6.8 7.3 2.7-7.3 2.7L12 21.5l-2.2-6.8L2.5 12l7.3-2.7z"/>',
	box: '<path d="M12 2.5l8.5 4.7v9.6L12 21.5l-8.5-4.7V7.2z"/><path d="M3.5 7.2L12 12l8.5-4.8M12 12v9.5"/>',
	trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
	mega: '<path d="M3 10v4h4l9 5V5L7 10z"/><path d="M19 9a4 4 0 010 6"/>',
	back: '<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 010 10h-3"/>',
	exit: '<path d="M10 4H5v16h5"/><path d="M14 8l4 4-4 4M18 12H9"/>',
	search: '<circle cx="11" cy="11" r="7"/><path d="M20.5 20.5L16 16"/>',
	cursor: '<path d="M4 3l7 18 2.5-7.5L21 11z"/>',
	brain: '<path d="M9 4a3 3 0 00-3 3 3 3 0 00-2 5 3 3 0 002 5 3 3 0 006 1V5a2 2 0 00-3-1zM15 4a3 3 0 013 3 3 3 0 012 5 3 3 0 01-2 5 3 3 0 01-6 1"/>',
	money: '<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/>',
	comment: '<path d="M4 5h16v11H9l-5 4z"/>',
	arrowR: '<path d="M4 12h15M13 5l7 7-7 7"/>',
	lock: '<rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 018 0v3"/>',
	bell: '<path d="M6 16v-5a6 6 0 0112 0v5l2 2H4z"/><path d="M10 21h4"/>',
};
export const Icon: React.FC<{n: string; s?: number; sw?: number; color?: string; style?: React.CSSProperties}> = ({n, s = 40, sw = 1.9, color = 'currentColor', style}) => (
	<svg viewBox="0 0 24 24" width={s} height={s} style={{fill: 'none', stroke: color, strokeWidth: sw, strokeLinecap: 'round', strokeLinejoin: 'round', flex: 'none', ...style}} dangerouslySetInnerHTML={{__html: P[n]}} />
);
export const Tile: React.FC<{s?: number; bg?: string; color?: string; r?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({s = 90, bg = C.lime, color = C.ink, r, children, style}) => (
	<div style={{width: s, height: s, borderRadius: r ?? s * 0.3, background: bg, color, display: 'grid', placeItems: 'center', flex: 'none', ...style}}>{children}</div>
);
export const Logo: React.FC<{s?: number; bg?: string; fg?: string}> = ({s = 120, bg = C.ink, fg = C.lime}) => (
	<svg viewBox="0 0 100 100" width={s} height={s} style={{flex: 'none'}}>
		<rect width="100" height="100" rx="28" fill={bg} />
		<rect x="24" y="44" width="12" height="32" rx="6" fill={fg} />
		<rect x="44" y="30" width="12" height="46" rx="6" fill={fg} />
		<rect x="64" y="20" width="12" height="56" rx="6" fill={fg} />
	</svg>
);
export const Av: React.FC<{t: string; c: string; s?: number}> = ({t, c, s = 64}) => (
	<div style={{width: s, height: s, borderRadius: '50%', background: c, color: '#fff', display: 'grid', placeItems: 'center', font: `700 ${s * 0.42}px ${F.ui}`, flex: 'none'}}>{t}</div>
);
export const Pic: React.FC<{src: string; h: number; style?: React.CSSProperties}> = ({src, h, style}) => <Img src={staticFile('img/' + src)} style={{height: h, display: 'block', ...style}} />;

/* ---------- motion wrappers ---------- */
type InProps = {at: number; out?: number; y?: number; x?: number; s?: number; r?: number; blur?: number; cfg?: Record<string, number>; style?: React.CSSProperties; children?: React.ReactNode};
export const In: React.FC<InProps> = ({at, out, y = 60, x = 0, s = 1, r = 0, blur = 0, cfg, style, children}) => {
	const sp = useSpring();
	const T = useT();
	const p = sp(at, cfg);
	const o = out === undefined ? 0 : ramp(T, out, 0.4, Easing.in(Easing.cubic));
	return (
		<div style={{transform: `translate(${(1 - p) * x}px,${(1 - p) * y - o * 50}px) scale(${mix(s, 1, p)}) rotate(${(1 - p) * r}deg)`, opacity: Math.min(1, p * 1.4) * (1 - o), filter: blur ? `blur(${(1 - Math.min(1, p)) * blur + o * 10}px)` : undefined, ...style}}>{children}</div>
	);
};
export const Pop: React.FC<InProps> = (p) => <In y={20} s={0.55} cfg={{damping: 11, stiffness: 160}} {...p} />;

/* kinetic headline: [[x]] lime marker, ~~x~~ red strike, {{x}} red word */
export const K: React.FC<{text: string; at: number; size?: number; color?: string; weight?: number; st?: number; strikeAt?: number; out?: number; style?: React.CSSProperties; dark?: boolean}> = ({text, at, size = 96, color = C.ink, weight = 700, st = 0.07, strikeAt, out, style, dark}) => {
	const sp = useSpring();
	const T = useT();
	const toks: {w: string; k: 'n' | 'm' | 's' | 'r'}[] = [];
	text.split(/(\[\[.+?\]\]|~~.+?~~|\{\{.+?\}\})/).forEach((seg) => {
		if (!seg) return;
		if (seg.startsWith('[[')) toks.push({w: seg.slice(2, -2), k: 'm'});
		else if (seg.startsWith('~~')) toks.push({w: seg.slice(2, -2), k: 's'});
		else if (seg.startsWith('{{')) toks.push({w: seg.slice(2, -2), k: 'r'});
		else seg.split(' ').filter(Boolean).forEach((w) => toks.push({w, k: 'n'}));
	});
	const o = out === undefined ? 0 : ramp(T, out, 0.4, Easing.in(Easing.cubic));
	return (
		<div style={{font: `${weight} ${size}px ${F.bn}`, color, lineHeight: 1.18, letterSpacing: '-0.01em', textAlign: 'center', opacity: 1 - o, transform: `translateY(${-o * 60}px)`, filter: o ? `blur(${o * 10}px)` : undefined, ...style}}>
			{toks.map((t, i) => {
				const p = sp(at + i * st, {damping: 16, stiffness: 140});
				const mk = ramp(T, at + 0.25 + i * st, 0.5, Easing.inOut(Easing.cubic));
				const sk = strikeAt === undefined ? 0 : ramp(T, strikeAt, 0.35, Easing.inOut(Easing.cubic));
				return (
					<span key={i} style={{display: 'inline-block', whiteSpace: 'pre', position: 'relative', margin: '0 0.12em', transform: `translateY(${(1 - p) * 70}px)`, opacity: Math.min(1, p * 1.3), filter: `blur(${(1 - Math.min(1, p)) * 10}px)`, color: t.k === 'r' ? C.red : t.k === 'm' && dark ? C.ink : undefined, zIndex: 0}}>
						{t.k === 'm' && <i style={{position: 'absolute', left: '-0.12em', right: '-0.12em', top: '0.12em', bottom: '0.02em', background: C.lime, borderRadius: '0.18em', zIndex: -1, transform: `scaleX(${mk})`, transformOrigin: 'left'}} />}
						{t.w}
						{t.k === 's' && <b style={{position: 'absolute', left: '-4%', width: '108%', top: '52%', height: '0.09em', background: C.red, borderRadius: 9, transform: `scaleX(${sk})`, transformOrigin: 'left'}} />}
					</span>
				);
			})}
		</div>
	);
};
export const Count: React.FC<{from: number; to: number; at: number; dur: number; f?: (v: number) => string}> = ({from, to, at, dur, f = (v) => bn(fmt(v))}) => {
	const T = useT();
	return <>{f(mix(from, to, ramp(T, at, dur)))}</>;
};
const seg = (s: string) => [...new (Intl as any).Segmenter('bn', {granularity: 'grapheme'}).segment(s)].map((x: any) => x.segment);
export const Type: React.FC<{text: string; at: number; cps?: number; caret?: boolean}> = ({text, at, cps = 18, caret}) => {
	const T = useT();
	const g = seg(text);
	const n = Math.floor(Math.max(0, Math.min(g.length, (T - at) * cps)));
	return (
		<>
			{g.slice(0, n).join('')}
			{caret && <span style={{display: 'inline-block', width: 3, height: '1em', background: C.ink, verticalAlign: '-0.15em', marginLeft: 2, opacity: Math.sin(T * 10) > 0 ? 1 : 0}} />}
		</>
	);
};
export const Center: React.FC<{y: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({y, children, style}) => (
	<Abs x={0} y={y} w={1080} style={{textAlign: 'center', ...style}}>{children}</Abs>
);
/* slow camera push that every light scene sits in */
export const Cam: React.FC<{from: number; to: number; push?: number; children?: React.ReactNode}> = ({from, to, push = 1.04, children}) => {
	const T = useT();
	const k = interpolate(T, [from, to], [1, push], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return <AbsoluteFill style={{transform: `scale(${k})`}}>{children}</AbsoluteFill>;
};
export const Dark: React.FC<{children?: React.ReactNode}> = ({children}) => (
	<AbsoluteFill style={{background: 'radial-gradient(900px 900px at 50% 42%,#26301a 0%,#121610 55%,#0c0e0b 100%)', color: '#fff'}}>{children}</AbsoluteFill>
);
export const Cursor: React.FC<{x: number; y: number; s?: number; press?: number}> = ({x, y, s = 80, press = 0}) => (
	<Abs x={x} y={y} style={{transform: `scale(${1 - press * 0.15})`, transformOrigin: 'top left'}}>
		<svg viewBox="0 0 24 24" width={s} height={s}><path d="M4 3l7 18 2.5-7.5L21 11z" fill={C.ink} stroke="#fff" strokeWidth={1.5} /></svg>
	</Abs>
);
