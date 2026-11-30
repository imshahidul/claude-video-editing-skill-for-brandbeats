import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const times=process.argv.slice(3).map(Number), dir=process.argv[2];
const serveUrl=await bundle({entryPoint:path.resolve('src/index.ts')});
const opts={serveUrl,id:'Hunt',browserExecutable:'/usr/bin/google-chrome',chromiumOptions:{gl:'swangle'}};
const composition=await selectComposition(opts);
for(const t of times){await renderStill({...opts,composition,frame:Math.round(t*30),output:`${dir}/f_${t}.jpg`,imageFormat:'jpeg',jpegQuality:85});}
console.log('ok');
