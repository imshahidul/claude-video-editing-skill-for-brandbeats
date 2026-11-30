import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';
import path from 'path';
const serveUrl=await bundle({entryPoint:path.resolve('src/index.ts')});
const opts={serveUrl,id:'Hunt',browserExecutable:'/usr/bin/google-chrome'};
const composition=await selectComposition(opts);
let last=0;
await renderMedia({...opts,composition,codec:'h264',crf:18,x264Preset:'veryfast',jpegQuality:92,concurrency:2,audioBitrate:'192k',
 outputLocation:'out/Brand_Beats_OS_Customer_Hunt.mp4',
 onProgress:({progress})=>{if(progress-last>=0.1){last=progress;console.log(Math.round(progress*100)+'%',new Date().toISOString().slice(11,19))}}});
console.log('done');
