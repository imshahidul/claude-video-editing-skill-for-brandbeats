import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';
import path from 'path';
const serveUrl=await bundle({entryPoint:path.resolve('src/index.ts')});
const opts={serveUrl,id:'Hunt',browserExecutable:'/usr/bin/google-chrome'};
const composition=await selectComposition(opts);
await renderMedia({...opts,composition,codec:'wav',concurrency:2,outputLocation:'out/mix.wav',onProgress:({progress})=>{}});
console.log('done');
