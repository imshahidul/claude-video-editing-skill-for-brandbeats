import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {TransitionSeries, linearTiming, springTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {SceneStart} from './ui';
import * as S from './Scenes';
import {SfxLayer} from './Sfx';

/* scene boundaries (seconds), snapped to pauses in the voiceover */
export const CUTS = [0, 12.35, 16.13, 19.37, 30.35, 40.6, 44.97, 54.57, 62.08, 65.15, 74.41, 80.64, 90.53, 104.28, 109.76, 116.73];
export const END = 122.04;
const SCENES = [S.S1, S.S2, S.S3, S.S4, S.S5, S.S6, S.S7, S.S8, S.S9, S.S10, S.S11, S.S12, S.S13, S.S14, S.S15, S.S16];
const TR = 14; // transition length in frames
const pres = [fade(), slide({direction: 'from-bottom'}), fade(), wipe({direction: 'from-left'}), fade(), slide({direction: 'from-right'}), fade(), fade(), slide({direction: 'from-bottom'}), fade(), wipe({direction: 'from-right'}), fade(), slide({direction: 'from-bottom'}), fade(), fade()];

const Bg: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / 30;
	return (
		<AbsoluteFill style={{background: '#F6F1EA'}}>
			<div style={{position: 'absolute', width: 1100, height: 1100, borderRadius: '50%', background: 'radial-gradient(closest-side,rgba(200,240,60,.42),rgba(200,240,60,0))', transform: `translate(${420 + Math.sin(t * 0.21) * 180}px,${-300 + Math.cos(t * 0.17) * 160}px)`}} />
			<div style={{position: 'absolute', width: 1000, height: 1000, borderRadius: '50%', background: 'radial-gradient(closest-side,rgba(200,240,60,.30),rgba(200,240,60,0))', transform: `translate(${-420 + Math.cos(t * 0.19) * 160}px,${1180 + Math.sin(t * 0.23) * 180}px)`}} />
			<div style={{position: 'absolute', width: 800, height: 800, borderRadius: '50%', background: 'radial-gradient(closest-side,rgba(255,255,255,.9),rgba(255,255,255,0))', transform: `translate(${140 + Math.sin(t * 0.13) * 220}px,${600 + Math.cos(t * 0.11) * 260}px)`}} />
		</AbsoluteFill>
	);
};
const Grain: React.FC = () => (
	<AbsoluteFill style={{pointerEvents: 'none', opacity: 0.05, backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)'/%3E%3C/svg%3E\")"}} />
);

export const Main: React.FC = () => {
	const {fps} = useVideoConfig();
	const bounds = [...CUTS, END].map((s) => Math.round(s * fps));
	return (
		<AbsoluteFill>
			<Bg />
			<TransitionSeries>
				{SCENES.map((Sc, i) => {
					const len = bounds[i + 1] - bounds[i] + (i < SCENES.length - 1 ? TR : 0);
					return (
						<React.Fragment key={i}>
							<TransitionSeries.Sequence durationInFrames={len}>
								<SceneStart.Provider value={CUTS[i]}><Sc /></SceneStart.Provider>
							</TransitionSeries.Sequence>
							{i < SCENES.length - 1 && <TransitionSeries.Transition presentation={pres[i] as any} timing={linearTiming({durationInFrames: TR})} />}
						</React.Fragment>
					);
				})}
			</TransitionSeries>
			<Grain />
			<Audio src={staticFile('vo.mp3')} />
			<SfxLayer />
		</AbsoluteFill>
	);
};
