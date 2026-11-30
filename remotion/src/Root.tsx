import React from 'react';
import {Composition, staticFile} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {Main, END} from './Main';

const fonts: [string, string, string, string?][] = [
	['Anek', 'anek-bangla-bengali-500-normal.woff2', '500', 'U+0951-0952,U+0964-0965,U+0980-09FE,U+200C-200D,U+25CC'],
	['Anek', 'anek-bangla-bengali-600-normal.woff2', '600', 'U+0951-0952,U+0964-0965,U+0980-09FE,U+200C-200D,U+25CC'],
	['Anek', 'anek-bangla-bengali-700-normal.woff2', '700', 'U+0951-0952,U+0964-0965,U+0980-09FE,U+200C-200D,U+25CC'],
	['Anek', 'anek-bangla-bengali-800-normal.woff2', '800', 'U+0951-0952,U+0964-0965,U+0980-09FE,U+200C-200D,U+25CC'],
	['Anek', 'anek-bangla-latin-500-normal.woff2', '500', 'U+0000-00FF,U+2000-206F,U+20AC'],
	['Anek', 'anek-bangla-latin-600-normal.woff2', '600', 'U+0000-00FF,U+2000-206F,U+20AC'],
	['Anek', 'anek-bangla-latin-700-normal.woff2', '700', 'U+0000-00FF,U+2000-206F,U+20AC'],
	['Anek', 'anek-bangla-latin-800-normal.woff2', '800', 'U+0000-00FF,U+2000-206F,U+20AC'],
	['Hind', 'HindSiliguri-Regular.ttf', '400'], ['Hind', 'HindSiliguri-SemiBold.ttf', '600'], ['Hind', 'HindSiliguri-Bold.ttf', '700'],
	['Inter', 'inter-latin-400-normal.woff2', '400'], ['Inter', 'inter-latin-500-normal.woff2', '500'], ['Inter', 'inter-latin-600-normal.woff2', '600'],
	['Inter', 'inter-latin-700-normal.woff2', '700'], ['Inter', 'inter-latin-800-normal.woff2', '800'],
	['Mono', 'jetbrains-mono-latin-500-normal.woff2', '500'], ['Mono', 'jetbrains-mono-latin-700-normal.woff2', '700'],
];
fonts.forEach(([family, file, weight, unicodeRange]) => loadFont({family, url: staticFile('fonts/' + file), weight, unicodeRange} as any));
loadFont({family: 'Serif', url: staticFile('fonts/instrument-serif-latin-400-normal.woff2'), style: 'normal'});
loadFont({family: 'Serif', url: staticFile('fonts/instrument-serif-latin-400-italic.woff2'), style: 'italic'});

export const Root: React.FC = () => (
	<Composition id="Hunt" component={Main} durationInFrames={Math.round(END * 30)} fps={30} width={1080} height={1920} />
);
