import React from 'react';
import {Audio, Sequence, staticFile, useVideoConfig} from 'remotion';
import cues from './sfx-cues.json';

/* Sound effects from wyzowl/sfx-kit (CC0).
   Each cue: start = moment − the sound's sync point; db = −3 base, lowered by the
   sound's under_voiceover_db wherever it overlaps speech (see the kit's GUIDE.md). */
export const SfxLayer: React.FC = () => {
	const {fps} = useVideoConfig();
	return (
		<>
			{(cues as {moment: number; sound: string; start: number; db: number}[]).map((c, i) => (
				<Sequence key={i} from={Math.max(0, Math.round(c.start * fps))} name={`sfx ${c.sound} @${c.moment}s`} layout="none">
					<Audio src={staticFile(`sfx/${c.sound}.wav`)} volume={Math.pow(10, c.db / 20)} />
				</Sequence>
			))}
		</>
	);
};
