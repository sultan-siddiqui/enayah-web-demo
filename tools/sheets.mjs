// Rebuilds the catalogue drawing sheets after products are added, removed or reordered.
// npm i sharp, then: node tools/sheets.mjs <site folder> <folder with one drawing per product>
import sharp from 'sharp';import {pathToFileURL} from 'url';
const [,,W,B]=process.argv;const {products,categories}=await import(pathToFileURL(W+'/tools/catalogue.mjs'));const S=286,C=6;
for(const c of Object.keys(categories)){const l=products.filter(p=>p.cat===c);
 const comp=await Promise.all(l.map(async(p,i)=>({input:await sharp(`${B}/${p.img}.webp`).resize(S,S,{fit:'contain',background:'#0000'}).png().toBuffer(),left:i%C*S,top:Math.floor(i/C)*S})));
 const r=await sharp({create:{width:C*S,height:Math.ceil(l.length/C)*S,channels:4,background:'#0000'}}).composite(comp).webp({quality:84,alphaQuality:90}).toFile(`${W}/assets/img/sheet-${c}.webp`);console.log(c,l.length,r.width+'x'+r.height,Math.round(r.size/1024)+'KB')}
