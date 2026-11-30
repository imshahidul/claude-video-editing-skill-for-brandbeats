import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {Abs, Av, C, Cam, Card, cardStyle, Center, Chip, Count, Cursor, Dark, F, Icon, In, K, Logo, mix, Pic, Pill, Pop, ramp, Tile, Type, bn, fmt, useSpring, useT} from './ui';

const AVC = ['#7C5CFF', '#F97316', '#0EA5E9', '#E5484D', '#16A34A', '#D946EF', '#14B8A6', '#EAB308'];
const clamp = (x: number) => Math.max(0, Math.min(1, x));

/* phone frame with the Solène-style store inside */
const Phone: React.FC<{x: number; y: number; w?: number; children?: React.ReactNode; dim?: number}> = ({x, y, w = 580, children, dim = 0}) => {
	const k = w / 580;
	return (
		<Abs x={x} y={y} w={w} h={1220 * k} style={{borderRadius: 84 * k, background: '#111', padding: 14 * k, boxShadow: '0 60px 120px -30px rgba(40,30,10,.55)'}}>
			<div style={{position: 'absolute', left: 14 * k, top: 14 * k, width: 552 * k, height: 1192 * k, borderRadius: 70 * k, overflow: 'hidden'}}>
				<div style={{width: 552, height: 1192, transform: `scale(${k})`, transformOrigin: '0 0', position: 'relative', background: '#E9DFD0'}}>
					{children}
					<div style={{position: 'absolute', inset: 0, background: `rgba(20,18,15,${dim * 0.55})`}} />
				</div>
			</div>
			<Abs x={215 * k} y={30 * k} w={150 * k} h={40 * k} style={{borderRadius: 20 * k, background: '#111'}} />
		</Abs>
	);
};
const StoreTop: React.FC = () => (
	<>
		<div style={{position: 'absolute', inset: 0, background: 'radial-gradient(60% 50% at 50% 45%,rgba(255,255,255,.65),transparent 72%)'}} />
		<div style={{position: 'absolute', left: 34, right: 34, top: 76, display: 'flex', justifyContent: 'space-between', font: `600 20px ${F.ui}`, letterSpacing: '.28em'}}>
			<span>ORLENE</span><span style={{letterSpacing: '.1em'}}>BAG (1)</span>
		</div>
	</>
);

/* ============ S1 visitor drops off at checkout  0 - 12.35 ============ */
export const S1: React.FC = () => {
	const T = useT();
	const toCheckout = ramp(T, 4.6, 0.7, Easing.inOut(Easing.cubic));
	const cx = T < 7.3 ? 900 : T < 9.4 ? mix(900, 300, ramp(T, 7.3, 1.2, Easing.inOut(Easing.cubic))) : mix(300, 980, ramp(T, 9.5, 0.9, Easing.inOut(Easing.cubic)));
	const cy = T < 7.3 ? 1500 : T < 9.4 ? mix(1500, 1290, ramp(T, 7.3, 1.2, Easing.inOut(Easing.cubic))) : mix(1290, 300, ramp(T, 9.5, 0.9, Easing.inOut(Easing.cubic)));
	const glow = T > 7.1 ? 0.5 + 0.5 * Math.sin(T * 7) : 0;
	return (
		<Cam from={0} to={12.4}>
			<Center y={95}><K text="প্রতিদিন কতজন কাস্টমার" at={0.1} size={76} /></Center>
			<Center y={190}><K text="[[এভাবে]] চলে যায়?" at={0.9} size={76} /></Center>
			<In at={0.2} y={500} r={6}>
				<Phone x={250} y={330} dim={ramp(T, 10.0, 0.5)}>
					<StoreTop />
					{/* product page */}
					<div style={{position: 'absolute', inset: 0, transform: `translateX(${-toCheckout * 552}px)`}}>
						<div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', font: `italic 112px ${F.serif}`, lineHeight: 0.92}}>Tailored<br />for the city.</div>
						<div style={{position: 'absolute', left: 126, top: 380, width: 300, display: 'flex', justifyContent: 'center'}}><Pic src="b_teal_c.png" h={560} /></div>
						<div style={{position: 'absolute', left: 34, right: 34, bottom: 46}}>
							<div style={{font: `500 18px ${F.mono}`, letterSpacing: '.1em'}}>BLAZER 08 · TEAL</div>
							<div style={{font: `52px ${F.serif}`, marginTop: 6}}>৳2,499</div>
							<div style={{marginTop: 16}}><Pill bg={C.ink} color="#fff" size={24} style={{width: '100%', justifyContent: 'center'}}>Order now</Pill></div>
						</div>
					</div>
					{/* checkout */}
					<div style={{position: 'absolute', inset: 0, transform: `translateX(${(1 - toCheckout) * 552}px)`, padding: '150px 34px 0'}}>
						<div style={{font: `italic 92px ${F.serif}`}}>Checkout</div>
						<div style={{display: 'flex', gap: 16, alignItems: 'center', background: '#fff', borderRadius: 20, padding: 14, marginTop: 20}}>
							<div style={{width: 90, height: 90, borderRadius: 14, background: '#F3EEE6', display: 'grid', placeItems: 'center'}}><Pic src="b_teal_c.png" h={80} /></div>
							<div style={{font: `600 22px ${F.ui}`}}>Blazer 08 · L<br /><span style={{fontWeight: 800}}>৳2,499</span></div>
						</div>
						{[['নাম', 'রাকিব হাসান', 5.0], ['ফোন', '01712-••••12', 5.9], ['ঠিকানা', 'মিরপুর ১০, ঢাকা', 6.6]].map(([l, v, a], i) => (
							<div key={i} style={{marginTop: 20}}>
								<div style={{font: `600 18px ${F.ui}`, color: '#6f685f', letterSpacing: '.06em'}}>{l}</div>
								<div style={{background: '#fff', borderRadius: 16, padding: '16px 18px', marginTop: 6, font: `600 26px ${F.ui}`, minHeight: 64, boxShadow: '0 0 0 2px #E2D8C8'}}><Type text={v as string} at={a as number} cps={16} /></div>
							</div>
						))}
						<div style={{marginTop: 34, borderRadius: 999, background: C.ink, color: '#fff', textAlign: 'center', padding: '24px 0', font: `700 30px ${F.ui}`, boxShadow: `0 0 0 ${glow * 10}px rgba(200,240,60,.7)`}}>Purchase · ৳2,559</div>
					</div>
					<div style={{position: 'absolute', left: 0, right: 0, top: 520, textAlign: 'center', color: '#fff', font: `700 44px ${F.ui}`, opacity: ramp(T, 10.2, 0.4)}}>✕ Tab closed</div>
				</Phone>
			</In>
			<Abs x={20} y={820}><Pop at={3.3}><Pill size={30}><Icon n="eye" s={30} /> <span style={{fontFamily: F.bn}}>প্রোডাক্ট দেখলো</span></Pill></Pop></Abs>
			<Abs x={640} y={1060}><Pop at={5.2}><Pill bg={C.lime} size={30}><Icon n="check" s={30} sw={2.6} /> <span style={{fontFamily: F.bn}}>নাম-নাম্বার দিলো</span></Pill></Pop></Abs>
			<Abs x={30} y={1600}><Pop at={7.2}><Pill bg={C.ink} color="#fff" size={28}>Purchase / Proceed to Checkout</Pill></Pop></Abs>
			<Abs x={560} y={1600}><Pop at={9.8}><Pill bg={C.red} color="#fff" size={30}><Icon n="x" s={28} sw={2.6} /> <span style={{fontFamily: F.bn}}>ক্লিক করলো না</span></Pill></Pop></Abs>
			<div style={{opacity: T > 7.2 && T < 10.6 ? 1 : 0}}><Cursor x={cx} y={cy} /></div>
			<Center y={1720}><K text="বের হয়ে {{গেলো}}" at={10.3} size={96} /></Center>
		</Cam>
	);
};

/* ============ S2 2 out of 10  12.35 - 16.13 ============ */
export const S2: React.FC = () => {
	const T = useT();
	const lost = [3, 8];
	return (
		<Cam from={12.35} to={16.2}>
			<Center y={150}><K text="ধরেন, ১০ জনের মধ্যে" at={12.45} size={78} color={C.mut} weight={600} /></Center>
			<Center y={260}><K text="অন্তত [[২ জন]]" at={13.4} size={120} /></Center>
			{Array.from({length: 10}, (_, i) => {
				const isL = lost.includes(i);
				const turn = ramp(T, 14.2 + i * 0.05, 0.3);
				const leave = isL ? ramp(T, 15.0, 0.9, Easing.in(Easing.cubic)) : 0;
				return (
					<Abs key={i} x={60 + (i % 5) * 196} y={600 + Math.floor(i / 5) * 360}>
						<Pop at={12.6 + i * 0.07}>
							<div style={{...cardStyle, width: 176, height: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, transform: `translateY(${-leave * 200}px)`, opacity: 1 - leave * 0.8, background: isL ? mix(0, 1, turn) > 0.5 ? '#FFF1F1' : '#fff' : '#fff', border: isL && turn > 0.5 ? `3px dashed ${C.red}` : '3px solid transparent'}}>
								<Tile s={110} r={55} bg={isL ? (turn > 0.5 ? '#FDE2E2' : C.sand) : turn > 0.5 ? C.lime : C.sand} color={isL && turn > 0.5 ? C.red : C.ink}><Icon n="user" s={64} /></Tile>
								<div style={{height: 44}}>{turn > 0.5 && (isL ? <Chip bg={C.red} color="#fff" size={24}>?</Chip> : <Chip bg="#E7F8EE" color={C.green} size={22}>✓ কিনলো</Chip>)}</div>
							</div>
						</Pop>
					</Abs>
				);
			})}
			<Center y={1420}><In at={14.4}><Pill bg={C.ink} color="#fff" size={40}><span style={{color: C.lime, fontFamily: F.bn}}>৮ জন কিনলো</span> · <span style={{color: '#FCA5A5', fontFamily: F.bn}}>২ জন চলে গেলো</span></Pill></In></Center>
		</Cam>
	);
};

/* ============ S3 where did they go (dark)  16.13 - 19.37 ============ */
export const S3: React.FC = () => {
	const T = useT();
	return (
		<Dark>
			<Abs x={140} y={420} w={800} h={800} style={{borderRadius: '50%', border: '2px solid rgba(200,240,60,.35)'}} />
			<Abs x={290} y={570} w={500} h={500} style={{borderRadius: '50%', border: '2px solid rgba(200,240,60,.25)'}} />
			<Abs x={140} y={420} w={800} h={800} style={{borderRadius: '50%', background: `conic-gradient(from ${T * 140}deg, rgba(200,240,60,.45), rgba(200,240,60,0) 22%)`}} />
			{[[330, 640], [640, 860]].map(([x, y], i) => (
				<Abs key={i} x={x} y={y}><Pop at={16.4 + i * 0.25}>
					<div style={{width: 130, height: 130, borderRadius: '50%', border: '4px dashed rgba(255,255,255,.6)', display: 'grid', placeItems: 'center', color: 'rgba(255,255,255,.7)', transform: `translate(${Math.sin(T * 2 + i) * 14}px,${Math.cos(T * 1.7 + i) * 10}px)`, opacity: 0.5 + 0.5 * Math.sin(T * 3 + i)}}>
						<Icon n="user" s={70} />
					</div>
				</Pop></Abs>
			))}
			<Center y={1340}><K text="এই ২ জন" at={16.3} size={84} color="#cfc8bb" weight={600} /></Center>
			<Center y={1450}><K text="[[কোথায় গেলো?]]" at={17.0} size={130} color="#fff" dark /></Center>
		</Dark>
	);
};

/* ============ S4 reasons  19.37 - 30.35 ============ */
export const S4: React.FC = () => {
	const T = useT();
	const rs = [
		{at: 19.5, ic: 'wifiOff', t: 'হয়তো নেটে সমস্যা', sub: 'পেজ লোড হলো না', c: '#0EA5E9'},
		{at: 22.75, ic: 'refresh', t: 'হঠাৎ মাইন্ড চেঞ্জ', sub: '“পরে নিবো…”', c: '#F97316'},
		{at: 24.8, ic: 'check', t: 'ভাবছে অর্ডার হয়ে গেছে', sub: 'আসলে কনফার্মই হয়নি', c: '#7C5CFF'},
	];
	const press = T > 28.0 && T < 28.25 ? 1 : 0;
	const cy = mix(1700, 1380, ramp(T, 27.4, 0.8, Easing.inOut(Easing.cubic)));
	return (
		<Cam from={19.37} to={30.4}>
			<Center y={110}><K text="কেন চলে গেলো?" at={19.45} size={84} /></Center>
			{rs.map((r, i) => (
				<Abs key={i} x={70} y={290 + i * 300}><In at={r.at} x={-300} y={0}>
					<div style={{...cardStyle, width: 940, height: 260, display: 'flex', alignItems: 'center', gap: 34, padding: '0 40px', opacity: T > rs[Math.min(2, i + 1)].at + 0.2 && i < 2 ? 0.55 : 1}}>
						<Tile s={160} r={46} bg={r.c} color="#fff"><Icon n={r.ic} s={96} sw={1.8} /></Tile>
						<div>
							<div style={{font: `700 54px ${F.bn}`}}>{r.t}</div>
							<div style={{font: `500 34px ${F.bn}`, color: C.mut, marginTop: 6}}>{r.sub}</div>
						</div>
						<div style={{marginLeft: 'auto', font: `700 30px ${F.mono}`, color: '#b0a89b', alignSelf: 'flex-start', marginTop: 30}}>0{i + 1}</div>
					</div>
				</In></Abs>
			))}
			<Center y={1260}><In at={27.3}>
				<div style={{display: 'inline-block', position: 'relative'}}>
					<div style={{borderRadius: 999, background: C.ink, color: '#fff', padding: '34px 90px', font: `800 54px ${F.ui}`, boxShadow: `0 0 0 ${8 + Math.sin(T * 6) * 6}px rgba(200,240,60,.5)`}}>Purchase</div>
				</div>
			</In></Center>
			<div style={{opacity: T > 27.4 ? 1 - ramp(T, 29.2, 0.4) : 0}}><Cursor x={640} y={cy} press={press} /></div>
			<Center y={1500}><In at={28.6} s={2} y={0}><div style={{display: 'inline-block', transform: 'rotate(-4deg)', border: `8px solid ${C.red}`, color: C.red, borderRadius: 24, padding: '8px 40px', font: `800 76px ${F.bn}`}}>ক্লিকই করেনি</div></In></Center>
		</Cam>
	);
};

/* ============ S5 lost forever (dark)  30.35 - 40.6 ============ */
export const S5: React.FC = () => {
	const T = useT();
	const dis = ramp(T, 32.6, 1.0, Easing.in(Easing.cubic));
	const ph2 = ramp(T, 35.3, 0.4);
	return (
		<Dark>
			<div style={{opacity: 1 - ph2}}>
				<Center y={200}><K text="বেশিরভাগ ওয়েবসাইটে" at={30.5} size={76} color="#cfc8bb" weight={600} /></Center>
				<Abs x={190} y={520}><In at={30.8}>
					<div style={{...cardStyle, width: 700, padding: 40, color: C.ink, opacity: 1 - dis, filter: `blur(${dis * 20}px)`, transform: `translateX(${dis * 300}px) scale(${1 - dis * 0.3})`}}>
						<div style={{display: 'flex', gap: 24, alignItems: 'center'}}><Av t="R" c="#7C5CFF" s={110} /><div><div style={{font: `700 46px ${F.bn}`}}>রাকিব হাসান</div><div style={{font: `500 28px ${F.mono}`, color: C.mut}}>01712-••••12</div></div></div>
						<div style={{display: 'flex', gap: 20, alignItems: 'center', marginTop: 26, background: C.sand, borderRadius: 24, padding: 18}}><Pic src="b_teal_c.png" h={110} /><div style={{font: `700 30px ${F.ui}`}}>Blazer 08<br /><span style={{color: C.mut, fontWeight: 500}}>কার্টে ছিল</span></div></div>
					</div>
				</In></Abs>
				<Center y={1180}><K text="একবার বের হয়ে গেলে," at={31.8} size={70} color="#cfc8bb" weight={600} /></Center>
				<Center y={1300}><K text="ব্যস, [[শেষ।]]" at={33.5} size={150} color="#fff" dark /></Center>
			</div>
			<div style={{opacity: ph2}}>
				<Abs x={140} y={330}><In at={35.4}>
					<div style={{width: 800, borderRadius: 36, background: '#1d211a', border: '2px solid #2e3528', padding: 40}}>
						<div style={{font: `800 46px ${F.ui}`}}>Orders</div>
						{[['Placed', '৮'], ['Incomplete', '—'], ['হারানো কাস্টমার', '?']].map(([l, v], i) => (
							<div key={i} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '28px 0', borderTop: i ? '2px solid #2e3528' : undefined, marginTop: i ? 0 : 20}}>
								<span style={{font: `600 38px ${F.bn}`, color: '#cfc8bb'}}>{l}</span><span style={{font: `800 56px ${F.ui}`, color: i ? '#6b7280' : '#fff'}}>{v}</span>
							</div>
						))}
					</div>
				</In></Abs>
				<Abs x={440} y={940}><Pop at={36.6}><Tile s={200} r={100} bg="#2a2f25" color="#9ca3af"><Icon n="eyeOff" s={120} sw={1.6} /></Tile></Pop></Abs>
				<Center y={1250}><K text="আপনি জানতেও পারলেন না" at={35.6} size={80} color="#fff" /></Center>
				<Center y={1370}><K text="একজন কাস্টমার [[চলে গেছে]]" at={37.2} size={80} color="#fff" dark /></Center>
			</div>
		</Dark>
	);
};

/* ============ S6 not on our watch  40.6 - 44.97 ============ */
export const S6: React.FC = () => {
	const T = useT();
	const catchP = ramp(T, 41.7, 0.8, Easing.out(Easing.back(1.6)));
	const gx = mix(560, 860, ramp(T, 40.6, 1.1)) - catchP * 320;
	return (
		<Cam from={40.6} to={45}>
			<Center y={170}><K text="কিন্তু Brand Beats OS-এ" at={40.7} size={78} color={C.mut} weight={600} /></Center>
			<Center y={280}><K text="[[হারিয়ে যেতে]] দিচ্ছি না" at={42.0} size={100} /></Center>
			<Abs x={gx - 120} y={760} w={240} h={240} style={{borderRadius: '50%', display: 'grid', placeItems: 'center', background: catchP > 0.2 ? '#7C5CFF' : 'transparent', border: catchP > 0.2 ? 'none' : '5px dashed #b0a89b', color: catchP > 0.2 ? '#fff' : '#b0a89b'}}>
				<Icon n="user" s={140} />
			</Abs>
			<Abs x={gx - 220} y={660} w={440} h={440} style={{borderRadius: '50%', border: `14px solid ${C.lime}`, transform: `scale(${mix(2.4, 1, catchP)})`, opacity: clamp(catchP * 2), boxShadow: '0 0 80px rgba(200,240,60,.6)'}} />
			<Abs x={gx + 120} y={640} style={{opacity: catchP}}><Logo s={110} /></Abs>
			<Center y={1200}><Pop at={42.6}><Pill bg={C.ink} color="#fff" size={40}><span style={{color: C.lime}}>●</span> <span style={{fontFamily: F.bn}}>কাস্টমার ধরা পড়েছে</span></Pill></Pop></Center>
			<Abs x={850} y={760} style={{opacity: 1 - catchP, color: '#b0a89b'}}><Icon n="exit" s={140} sw={1.6} /></Abs>
		</Cam>
	);
};

/* ============ S7 incomplete captured  44.97 - 54.57 ============ */
export const S7: React.FC = () => {
	const T = useT();
	const steps = [
		{at: 45.2, t: 'প্রোডাক্ট দেখলো', ok: true, ic: 'eye'},
		{at: 47.5, t: 'নাম-নাম্বার দিলো', ok: true, ic: 'user'},
		{at: 49.4, t: 'Checkout Complete করলো না', ok: false, ic: 'cart'},
	];
	const inc = T > 52.0 ? 1 : 0;
	return (
		<Cam from={44.97} to={54.6}>
			<Center y={100}><K text="চেকআউট শেষ না করলেও?" at={45.05} size={74} /></Center>
			<Abs x={168} y={360} w={6} h={560} style={{background: '#D6CFC2', borderRadius: 3}} />
			{steps.map((s, i) => (
				<Abs key={i} x={70} y={240 + i * 250}><In at={s.at} x={-200} y={0}>
					<div style={{...cardStyle, width: 940, height: 210, display: 'flex', alignItems: 'center', gap: 30, padding: '0 34px', boxShadow: s.ok ? cardStyle.boxShadow : `0 0 0 4px ${C.red}, 0 30px 70px -24px rgba(229,72,77,.45)`, background: s.ok ? '#fff' : '#FFF6F6'}}>
						<Tile s={130} r={40} bg={s.ok ? C.lime : C.red} color={s.ok ? C.ink : '#fff'}><Icon n={s.ok ? 'check' : 'x'} s={74} sw={2.6} /></Tile>
						<div style={{font: `700 ${s.ok ? 52 : 46}px ${F.bn}`}}>{s.t}</div>
						<Icon n={s.ic} s={54} color="#b0a89b" style={{marginLeft: 'auto'}} />
					</div>
				</In></Abs>
			))}
			<Center y={1010}><K text="সিস্টেম [[ধরে রাখবে]]" at={51.75} size={86} /></Center>
			<Abs x={50} y={1180}><In at={51.9} y={200}>
				<div style={{...cardStyle, width: 980, padding: '30px 30px 34px', background: '#FBF9F5'}}>
					<div style={{font: `800 46px ${F.ui}`, padding: '0 8px'}}>Orders</div>
					<div style={{display: 'flex', gap: 22, padding: '18px 8px', font: `600 24px ${F.ui}`}}>
						<span>All Order</span><span style={{color: C.red, fontFamily: F.bn}}>ডুপ্লিকেট (20)</span><span>POS</span>
						<span style={{background: inc ? C.lime : 'transparent', padding: '6px 14px', borderRadius: 12, color: C.ink, transform: `scale(${1 + (T > 52 && T < 52.4 ? 0.12 : 0)})`}}>Incomplete ({inc})</span>
						<span style={{color: '#7C3AED'}}>Placed</span>
					</div>
					<In at={52.3} y={-80}>
						<div style={{background: '#fff', borderRadius: 24, padding: 24, display: 'flex', alignItems: 'center', gap: 20, boxShadow: `0 0 0 4px ${C.lime}`}}>
							<Av t="R" c="#7C5CFF" s={76} />
							<div style={{flex: 1}}><div style={{font: `700 32px ${F.bn}`}}>রাকিব হাসান</div><div style={{font: `500 24px ${F.mono}`, color: C.mut}}>01712-••••12</div></div>
							<div style={{width: 80, height: 80, borderRadius: 16, background: C.sand, display: 'grid', placeItems: 'center'}}><Pic src="b_teal_c.png" h={72} /></div>
							<Chip bg="#FEF3C7" color="#B45309" size={24}>Incomplete</Chip>
						</div>
					</In>
				</div>
			</In></Abs>
		</Cam>
	);
};

/* ============ S8 who / what / where  54.57 - 62.08 ============ */
export const S8: React.FC = () => {
	const T = useT();
	const rows = [
		{n: 'রাকিব হাসান', p: '01712-••••12', img: 'b_teal_c.png', prod: 'Blazer 08', stop: 2, c: '#7C5CFF'},
		{n: 'সুমাইয়া', p: '01818-••••41', img: 'b_lav_c.png', prod: 'Blazer 05', stop: 1, c: '#D946EF'},
		{n: 'তানভীর', p: '01999-••••07', img: 'perf_card.png', prod: 'Perfume', stop: 2, c: '#F97316'},
	];
	const hl = (a: number) => ramp(T, a, 0.4);
	const glow = (a: number, b: number) => (T > a && T < b ? `0 0 0 5px ${C.lime}` : 'none');
	return (
		<Cam from={54.57} to={62.1}>
			<Center y={100}><K text="সব [[দেখতে পারবেন]]" at={54.7} size={86} /></Center>
			<Abs x={50} y={250} w={980} style={{display: 'flex', justifyContent: 'space-around'}}>
				{[['কে', 54.9], ['কোন প্রোডাক্ট', 58.6], ['কোথায় থেমেছে', 60.6]].map(([l, a], i) => (
					<Pop key={i} at={a as number}><Pill bg={T > (a as number) ? C.ink : '#fff'} color={T > (a as number) ? C.lime : C.ink} size={34}><span style={{fontFamily: F.bn}}>{l}</span></Pill></Pop>
				))}
			</Abs>
			<Abs x={50} y={380}><In at={54.8} y={120}>
				<div style={{...cardStyle, width: 980, padding: 30, background: '#FBF9F5'}}>
					<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 8px 10px'}}>
						<div style={{font: `800 46px ${F.ui}`}}>Incomplete Orders</div><Chip bg="#FEF3C7" color="#B45309" size={26}>৩ জন</Chip>
					</div>
					{rows.map((r, i) => (
						<div key={i} style={{background: '#fff', borderRadius: 26, padding: 26, marginTop: 20, boxShadow: '0 0 0 2px #EFE9DF'}}>
							<div style={{display: 'flex', alignItems: 'center', gap: 18, borderRadius: 18, padding: 6, boxShadow: glow(54.9, 58.5)}}>
								<Av t={r.n[0]} c={r.c} s={80} /><div style={{flex: 1}}><div style={{font: `700 36px ${F.bn}`}}>{r.n}</div><div style={{font: `500 26px ${F.mono}`, color: C.mut}}>{r.p}</div></div>
								<div style={{display: 'flex', alignItems: 'center', gap: 14, borderRadius: 18, padding: '6px 14px', boxShadow: glow(58.6, 60.5), background: hl(58.6) > 0.5 ? '#F4FCD9' : 'transparent'}}>
									<div style={{width: 84, height: 84, borderRadius: 16, background: C.sand, display: 'grid', placeItems: 'center', overflow: 'hidden'}}><Pic src={r.img} h={78} /></div>
									<span style={{font: `700 26px ${F.ui}`}}>{r.prod}</span>
								</div>
							</div>
							<div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 20, borderRadius: 18, padding: 10, boxShadow: glow(60.6, 62.2)}}>
								{['প্রোডাক্ট', 'তথ্য', 'চেকআউট'].map((s, k) => (
									<React.Fragment key={k}>
										<div style={{display: 'flex', alignItems: 'center', gap: 8, font: `600 26px ${F.bn}`, color: k < r.stop ? C.green : k === r.stop ? C.red : '#b0a89b'}}>
											<div style={{width: 40, height: 40, borderRadius: 20, display: 'grid', placeItems: 'center', background: k < r.stop ? C.green : k === r.stop ? C.red : C.line, color: '#fff'}}><Icon n={k < r.stop ? 'check' : k === r.stop ? 'x' : 'check'} s={24} sw={3} /></div>{s}
										</div>
										{k < 2 && <div style={{flex: 1, height: 5, borderRadius: 3, background: k < r.stop ? C.green : C.line}} />}
									</React.Fragment>
								))}
								{T > 60.6 && <Chip bg={C.red} color="#fff" size={22} style={{marginLeft: 12, opacity: hl(60.7)}}>এখানে থেমেছে</Chip>}
							</div>
						</div>
					))}
				</div>
			</In></Abs>
		</Cam>
	);
};

/* ============ S9 Customer HUNT (dark)  62.08 - 65.15 ============ */
export const S9: React.FC = () => {
	const T = useT();
	const lock = ramp(T, 62.6, 0.8, Easing.out(Easing.back(1.4)));
	return (
		<Dark>
			<Abs x={390} y={560} w={300} h={300} style={{borderRadius: '50%', background: '#7C5CFF', display: 'grid', placeItems: 'center', color: '#fff'}}><Icon n="user" s={170} /></Abs>
			<Abs x={240} y={410} w={600} h={600} style={{transform: `scale(${mix(2.2, 1, lock)}) rotate(${(1 - lock) * 120 + T * 8}deg)`, opacity: clamp(lock * 2), color: C.lime}}>
				<svg viewBox="0 0 24 24" width={600} height={600} style={{fill: 'none', stroke: C.lime, strokeWidth: 0.35}}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="6.5" strokeDasharray="1 1" /><path d="M12 0.5v6M12 17.5v6M0.5 12h6M17.5 12h6" strokeWidth={0.6} /></svg>
			</Abs>
			<Center y={1050}><Pop at={63.3}><Chip bg={C.lime} color={C.ink} size={30} style={{fontFamily: F.mono}}>● TARGET LOCKED</Chip></Pop></Center>
			<Center y={1200}><K text="এখানেই শুরু হবে" at={62.2} size={66} color="#cfc8bb" weight={600} /></Center>
			<Center y={1300}><In at={63.0} y={80} blur={14}><div style={{font: `800 150px ${F.ui}`, letterSpacing: '-.04em', lineHeight: 1}}>Customer<br /><span style={{color: C.lime}}>HUNT</span></div></In></Center>
		</Dark>
	);
};

/* ============ S10 reach out again  65.15 - 74.41 ============ */
export const S10: React.FC = () => {
	const T = useT();
	const sp = useSpring();
	const cur = ramp(T, 67.9, 0.8, Easing.inOut(Easing.cubic));
	return (
		<Cam from={65.15} to={74.5}>
			<Center y={100}><K text="আবার [[যোগাযোগ]] করা যাবে" at={65.3} size={80} /></Center>
			<Abs x={70} y={250}><In at={65.5}>
				<div style={{...cardStyle, width: 940, padding: 30, display: 'flex', alignItems: 'center', gap: 24}}>
					<Av t="R" c="#7C5CFF" s={100} /><div style={{flex: 1}}><div style={{font: `700 42px ${F.bn}`}}>রাকিব হাসান</div><div style={{font: `500 28px ${F.mono}`, color: C.mut}}>01712-••••12 · Blazer 08</div></div>
					<Chip bg="#FEF3C7" color="#B45309" size={24}>Incomplete</Chip>
				</div>
			</In></Abs>
			<Abs x={70} y={490} w={940} style={{display: 'flex', gap: 26}}>
				{[['phone', 'Call', '#0EA5E9'], ['wa', 'WhatsApp', '#25D366'], ['sms', 'SMS', '#7C5CFF']].map(([ic, l, c], i) => (
					<div key={i} style={{flex: 1}}><Pop at={66.3 + i * 0.2}>
						<div style={{...cardStyle, height: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, boxShadow: i === 1 && T > 68.8 ? `0 0 0 5px ${C.lime}, 0 30px 60px -20px rgba(120,160,20,.5)` : cardStyle.boxShadow, transform: `scale(${i === 1 && T > 68.7 && T < 68.95 ? 0.94 : 1})`}}>
							<Tile s={96} r={30} bg={c} color="#fff"><Icon n={ic} s={56} sw={2} /></Tile><div style={{font: `700 30px ${F.ui}`}}>{l}</div>
						</div>
					</Pop></div>
				))}
			</Abs>
			<div style={{opacity: T > 67.8 && T < 69.6 ? 1 : 0}}><Cursor x={mix(900, 560, cur)} y={mix(900, 600, cur)} press={T > 68.7 && T < 68.95 ? 1 : 0} /></div>
			<Abs x={70} y={760}><In at={69.3} y={200}>
				<div style={{...cardStyle, width: 940, height: 900, overflow: 'hidden', background: '#EFE7DC'}}>
					<div style={{background: '#075E54', color: '#fff', padding: '28px 32px', display: 'flex', alignItems: 'center', gap: 18}}><Av t="R" c="#7C5CFF" s={72} /><div><div style={{font: `700 34px ${F.bn}`}}>রাকিব হাসান</div><div style={{font: `400 22px ${F.ui}`, opacity: 0.8}}>online</div></div></div>
					<div style={{padding: 34, display: 'flex', flexDirection: 'column', alignItems: 'flex-end'}}>
						<div style={{background: '#D9FDD3', borderRadius: '26px 26px 6px 26px', padding: '26px 30px', maxWidth: 780, font: `500 36px ${F.bn}`, lineHeight: 1.5, minHeight: 120, opacity: sp(69.9)}}>
							<Type text="আসসালামু আলাইকুম রাকিব ভাই 👋 আপনার Blazer অর্ডারটা কি কোনো সমস্যার কারণে সম্পূর্ণ করতে পারেননি?" at={70.1} cps={24} />
							<div style={{font: `500 20px ${F.ui}`, color: '#53bdeb', textAlign: 'right', marginTop: 8, opacity: ramp(T, 73.4, 0.3)}}>10:42 ✓✓</div>
						</div>
					</div>
				</div>
			</In></Abs>
		</Cam>
	);
};

/* ============ S11 AI completes the order  74.41 - 80.64 ============ */
export const S11: React.FC = () => {
	const T = useT();
	const done = T > 78.4;
	return (
		<Cam from={74.41} to={80.7}>
			<Center y={100}><K text="দরকার হলে [[Brand Beats AI]]" at={74.55} size={78} /></Center>
			<Abs x={70} y={260}><In at={74.7}>
				<div style={{...cardStyle, width: 940, padding: 34}}>
					<div style={{display: 'flex', alignItems: 'center', gap: 18, paddingBottom: 20, borderBottom: '2px solid #F0EBE2'}}>
						<Av t="R" c="#7C5CFF" s={76} /><div style={{flex: 1}}><div style={{font: `700 34px ${F.bn}`}}>রাকিব হাসান</div><div style={{font: `400 22px ${F.ui}`, color: C.mut}}>WhatsApp · AI ON</div></div>
						<Chip bg={done ? '#E7F8EE' : '#FEF3C7'} color={done ? C.green : '#B45309'} size={26} style={{transform: `scale(${T > 78.4 && T < 78.7 ? 1.2 : 1})`}}>{done ? '✓ Placed' : 'Incomplete'}</Chip>
					</div>
					<div style={{display: 'flex', flexDirection: 'column', gap: 24, marginTop: 28}}>
						<In at={75.4} x={-60} y={0}><div style={{background: C.sand, borderRadius: '30px 30px 30px 8px', padding: '22px 28px', font: `500 36px ${F.ui}`, alignSelf: 'flex-start', display: 'inline-block'}}>net e problem hoyechilo 😅</div></In>
						<In at={76.4} x={60} y={0}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-end'}}>
							<div style={{background: C.ink, color: '#fff', borderRadius: '30px 30px 8px 30px', padding: '24px 30px', font: `500 34px ${F.bn}`, lineHeight: 1.5, maxWidth: 780}}>কোনো সমস্যা নেই! আপনার L সাইজের Blazer অর্ডারটা আমি কনফার্ম করে দিচ্ছি <span style={{color: C.lime}}>✓</span></div>
							<div style={{marginTop: 10, font: `500 22px ${F.ui}`, color: C.mut}}><Chip bg={C.lime} color={C.ink} size={18}>AI</Chip> Brand Beats AI</div>
						</div></In>
						<In at={77.6} x={-60} y={0}><div style={{background: C.sand, borderRadius: '30px 30px 30px 8px', padding: '22px 28px', font: `500 36px ${F.ui}`, display: 'inline-block'}}>ok vai, thanks 👍</div></In>
					</div>
				</div>
			</In></Abs>
			<Center y={1260}><Pop at={78.6}><Pill bg={C.ink} color="#fff" size={52}><span style={{color: C.lime}}>Recovered</span> +৳২,৪৯৯</Pill></Pop></Center>
			<Center y={1480}><K text="অর্ডার [[Complete]]" at={78.9} size={110} /></Center>
		</Cam>
	);
};

/* ============ S12 two strategies  80.64 - 90.53 ============ */
export const S12: React.FC = () => {
	const T = useT();
	const loop = ramp(T, 85.6, 1.8, Easing.inOut(Easing.cubic));
	const a = Math.PI * (1 - loop) * 1.2 + 0.2;
	return (
		<Cam from={80.64} to={90.6}>
			<Center y={110}><K text="শুধু নতুন কাস্টমার আনা না" at={80.8} size={76} /></Center>
			<Abs x={70} y={290}><In at={81.3} x={-250} y={0}>
				<div style={{...cardStyle, width: 940, height: 520, padding: 40}}>
					<div style={{display: 'flex', alignItems: 'center', gap: 24}}><Tile s={110} r={32} bg="#E3EEFF" color="#2563EB"><Icon n="mega" s={64} /></Tile><div style={{font: `700 50px ${F.bn}`}}>নতুন কাস্টমার আনা</div></div>
					<div style={{font: `500 30px ${F.bn}`, color: C.mut, marginTop: 20}}>অ্যাডে টাকা খরচ</div>
					<div style={{font: `800 110px ${F.ui}`, color: C.red, marginTop: 10}}><Count from={0} to={15000} at={81.8} dur={2.6} f={(v) => '−৳' + bn(fmt(v))} /></div>
					{[0, 1, 2, 3].map((k) => {
						const p = ((T - 81.6) * 0.8 + k / 4) % 1;
						return <Abs key={k} x={720 + k * 40} y={260 - p * 220} style={{opacity: T > 81.6 ? 1 - p : 0, color: C.green}}><Icon n="money" s={70} /></Abs>;
					})}
				</div>
			</In></Abs>
			<Abs x={70} y={860}><In at={84.6} x={250} y={0}>
				<div style={{...cardStyle, width: 940, height: 560, padding: 40, background: 'linear-gradient(160deg,#F2FCD3,#fff 70%)', boxShadow: `0 0 0 5px ${C.lime}, 0 40px 90px -24px rgba(120,160,20,.5)`}}>
					<div style={{display: 'flex', alignItems: 'center', gap: 24}}><Tile s={110} r={32}><Icon n="back" s={64} /></Tile><div style={{font: `700 46px ${F.bn}`, lineHeight: 1.2}}>হারিয়ে যাওয়া কাস্টমারকে<br />ফিরিয়ে আনা</div></div>
					<svg width={860} height={300} style={{position: 'absolute', left: 40, top: 220}}><path d="M760 230 C 760 40, 120 40, 120 200" fill="none" stroke={C.limeD} strokeWidth={6} strokeDasharray="4 14" strokeLinecap="round" /></svg>
					<Abs x={40 + 440 + Math.cos(a) * 320 - 50} y={220 + 230 - Math.sin(a) * 190 - 50}><Av t="R" c="#7C5CFF" s={100} /></Abs>
					<Abs x={110} y={420}><Tile s={110} r={30} bg={C.ink} color={C.lime}><Icon n="cart" s={62} /></Tile></Abs>
				</div>
			</In></Abs>
			<Center y={1520}><K text="দুটোই, [[একসাথে]]" at={87.6} size={96} /></Center>
		</Cam>
	);
};

/* ============ S13 the 100 visitors math  90.53 - 104.28 ============ */
export const S13: React.FC = () => {
	const T = useT();
	const sp = useSpring();
	const amber = (i: number) => [2, 7, 13, 18, 21, 26, 34, 39, 45, 48, 52, 57, 63, 66, 71, 74, 82, 85, 91, 97].indexOf(i);
	const fly = ramp(T, 100.5, 1.4, Easing.inOut(Easing.cubic));
	return (
		<Cam from={90.53} to={104.3} push={1.02}>
			<Abs x={0} y={90} w={1080} style={{textAlign: 'center'}}>
				<div style={{opacity: 1 - ramp(T, 95.3, 0.3)}}><K text="অ্যাডে [[১০০ জন]] আসলো" at={90.7} size={80} /></div>
			</Abs>
			<Abs x={0} y={90} w={1080} style={{textAlign: 'center', opacity: ramp(T, 95.4, 0.3)}}><K text="কাউকেই {{Hunt}} না করলে?" at={95.4} size={80} /></Abs>
			{Array.from({length: 100}, (_, i) => {
				const j = amber(i);
				const isA = j >= 0;
				const p = sp(90.9 + i * 0.02, {damping: 12, stiffness: 180});
				const turn = isA ? ramp(T, 93.3 + j * 0.04, 0.3) : 0;
				const x0 = 130 + (i % 10) * 84, y0 = 250 + Math.floor(i / 10) * 84;
				const x1 = 120 + (j % 10) * 86, y1 = 1560 + Math.floor(j / 10) * 90;
				const f = isA ? clamp((fly - j * 0.015) * 1.3) : 0;
				return (
					<Abs key={i} x={mix(x0, x1, Easing.inOut(Easing.cubic)(f))} y={mix(y0, y1, Easing.inOut(Easing.cubic)(f))} w={64} h={64} style={{borderRadius: 32, transform: `scale(${p})`, background: isA ? (turn > 0.5 ? C.amber : C.lime) : T > 100.5 ? '#E2DCD1' : C.lime, color: C.ink, display: 'grid', placeItems: 'center', opacity: isA && f > 0.99 ? 0.6 : 1}}>
						<Icon n="user" s={38} sw={2} />
					</Abs>
				);
			})}
			<Abs x={70} y={1130}><Pop at={93.2}><Pill bg={C.amber} color={C.ink} size={36}><span style={{fontFamily: F.bn}}>২০ জন নাম-নাম্বার দিয়ে চলে গেলো</span></Pill></Pop></Abs>
			<Abs x={70} y={1250}><In at={98.0}>
				<div style={{...cardStyle, width: 940, padding: '24px 36px', display: 'flex', alignItems: 'center', gap: 24}}>
					<Tile s={90} r={28} bg="#FDE2E2" color={C.red}><Icon n="money" s={54} /></Tile>
					<div style={{font: `600 34px ${F.bn}`, flex: 1}}>অ্যাডের টাকা খরচ হলো</div>
					<div style={{font: `800 62px ${F.ui}`, color: C.red}}><Count from={0} to={10000} at={98.3} dur={1.8} f={(v) => '৳' + bn(fmt(v))} /></div>
				</div>
			</In></Abs>
			<Abs x={90} y={1520} w={900} h={250} style={{borderRadius: 36, border: `4px dashed ${C.amber}`, opacity: ramp(T, 100.3, 0.4)}} />
			<Center y={1790}><K text="কাস্টমারগুলো পড়ে রইলো ওয়েবসাইটেই" at={101.0} size={56} color={C.mut} weight={600} /></Center>
		</Cam>
	);
};

/* ============ S14 not just manage, hunt  104.28 - 109.76 ============ */
export const S14: React.FC = () => {
	const T = useT();
	return (
		<Cam from={104.28} to={109.8}>
			<Center y={300}><Pop at={104.4}><div style={{display: 'inline-flex', alignItems: 'center', gap: 24}}><Logo s={110} /><span style={{font: `800 84px ${F.ui}`, letterSpacing: '-.03em'}}>Brand Beats OS</span></div></Pop></Center>
			<Abs x={90} y={560}><In at={104.8} x={-200} y={0}>
				<div style={{...cardStyle, width: 900, height: 240, display: 'flex', alignItems: 'center', gap: 30, padding: '0 40px', opacity: T > 107.1 ? 0.6 : 1}}>
					<Tile s={140} r={40} bg={C.sand}><Icon n="box" s={84} /></Tile><div style={{font: `700 58px ${F.bn}`}}>শুধু অর্ডার ম্যানেজ না</div>
				</div>
			</In></Abs>
			<Abs x={90} y={880}><In at={107.1} x={200} y={0}>
				<div style={{...cardStyle, width: 900, height: 360, display: 'flex', alignItems: 'center', gap: 34, padding: '0 40px', background: C.ink, color: '#fff', boxShadow: `0 0 0 6px ${C.lime}, 0 40px 90px -20px rgba(120,160,20,.6)`}}>
					<div style={{transform: `rotate(${T * 40}deg)`, color: C.lime}}><Icon n="cross" s={170} sw={1.5} /></div>
					<div><div style={{font: `600 44px ${F.bn}`, color: '#cfc8bb'}}>হারিয়ে যাওয়া অর্ডারও</div><div style={{font: `800 110px ${F.ui}`, color: C.lime, letterSpacing: '-.03em'}}>HUNT</div></div>
				</div>
			</In></Abs>
			<Center y={1380}><K text="করে [[ফিরিয়ে আনে]]" at={108.0} size={96} /></Center>
		</Cam>
	);
};

/* ============ S15 comment HUNT  109.76 - 116.73 ============ */
export const S15: React.FC = () => {
	const T = useT();
	return (
		<Cam from={109.76} to={116.8}>
			<Center y={100}><K text="কতজন চলে যাচ্ছে জানতে চান?" at={110.0} size={70} /></Center>
			<Abs x={70} y={260}><In at={110.4} y={120}>
				<div style={{...cardStyle, width: 940, padding: 36}}>
					<div style={{display: 'flex', alignItems: 'center', gap: 16}}><Logo s={76} /><div><div style={{font: `800 32px ${F.ui}`}}>Brand Beats</div><div style={{font: `400 22px ${F.ui}`, color: C.mut}}>Sponsored · 🌐</div></div></div>
					<div style={{font: `700 46px ${F.bn}`, marginTop: 24, lineHeight: 1.3}}>আপনার ওয়েবসাইটে কতজন অর্ডার Complete না করেই চলে যাচ্ছে?</div>
					<div style={{display: 'flex', gap: 34, marginTop: 24, paddingTop: 20, borderTop: '2px solid #F0EBE2', font: `500 26px ${F.ui}`, color: '#6f685f'}}><span>👍 Like</span><span style={{color: C.ink, fontWeight: 700}}>💬 Comment</span><span>↗ Share</span></div>
					<div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 24}}>
						{[['R', '#7C5CFF', 'Rafi', 112.2], ['S', '#F97316', 'Sadia', 112.8], ['N', '#16A34A', 'Nayeem', 113.4]].map(([t, c, n, a], i) => (
							<In key={i} at={a as number} x={-60} y={0}><div style={{display: 'flex', gap: 14, alignItems: 'center'}}><Av t={t as string} c={c as string} s={64} /><div style={{background: C.sand, borderRadius: 26, padding: '14px 24px', font: `500 30px ${F.ui}`}}><b style={{fontSize: 22}}>{n}</b><br /><b style={{color: C.ink}}>HUNT</b></div></div></In>
						))}
						<div style={{display: 'flex', gap: 14, alignItems: 'center'}}><Av t="আ" c={C.ink} s={64} /><div style={{flex: 1, border: `4px solid ${C.lime}`, borderRadius: 34, padding: '18px 26px', font: `800 38px ${F.ui}`, minHeight: 80}}><Type text="HUNT" at={114.3} cps={6} caret /></div></div>
					</div>
				</div>
			</In></Abs>
			<Center y={1460}><In at={114.7} s={2} y={0}><div style={{display: 'inline-block', transform: 'rotate(-4deg)', background: C.lime, borderRadius: 30, padding: '16px 60px', font: `800 150px ${F.ui}`, letterSpacing: '-.03em', boxShadow: '0 30px 80px -20px rgba(120,160,20,.7)'}}>“HUNT”</div></In></Center>
			<Center y={1720}><K text="কমেন্টে লিখুন" at={115.0} size={76} /></Center>
		</Cam>
	);
};

/* ============ S16 end card  116.73 - end ============ */
export const S16: React.FC = () => {
	const T = useT();
	return (
		<AbsoluteFill>
			<Abs x={140} y={420} w={800} h={800} style={{borderRadius: '50%', background: 'radial-gradient(closest-side,rgba(200,240,60,.75),rgba(200,240,60,0))', transform: `scale(${1 + Math.sin(T * 1.6) * 0.06})`}} />
			<Center y={220}><K text="আমরা দেখাবো কীভাবে" at={116.85} size={70} color={C.mut} weight={600} /></Center>
			<Center y={320}><K text="এদের [[আবার ধরবেন]]" at={117.6} size={96} /></Center>
			<Center y={620}><Pop at={118.6}><Logo s={280} /></Pop></Center>
			<Center y={960}><In at={119.0} blur={12}><span style={{font: `800 120px ${F.ui}`, letterSpacing: '-.035em'}}>Brand Beats</span> <Pill bg={C.lime} size={84} style={{verticalAlign: 14, padding: '2px 28px', fontWeight: 800}}>OS</Pill></In></Center>
			<Center y={1160}><K text="হারানো অর্ডারও Hunt করে" at={119.6} size={56} color={C.mut} weight={600} /></Center>
			<Center y={1330}><Pop at={120.2}><Pill bg={C.ink} color="#fff" size={44}>Create. <span style={{color: C.lime}}>Connect.</span> Grow.</Pill></Pop></Center>
			<Center y={1500}><In at={120.6}><span style={{font: `500 36px ${F.mono}`, color: '#6f685f'}}>brandbeats.agency</span></In></Center>
		</AbsoluteFill>
	);
};
