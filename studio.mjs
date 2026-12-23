// studio.mjs: font | potong | duotone | lembar | ekspor. Juga modul pembantu untuk menulis SVG berlapis.
import fs from 'fs';import path from 'path';import opentype from 'opentype.js';
const buf=p=>{const b=fs.readFileSync(p);return b.buffer.slice(b.byteOffset,b.byteOffset+b.length)};
const fonts=()=>fs.existsSync('font')?fs.readdirSync('font').filter(f=>/\.ttf$/.test(f)).map(f=>{const o=opentype.parse(buf('font/'+f)),n=o.names.windows||o.names,g=k=>n[k]?.en;return{file:'font/'+f,o,fam:g('preferredFamily')||g('fontFamily'),wt:o.tables.os2.usWeightClass,ps:g('postScriptName')}}):[];
let F;const cari=(fam,wt)=>{F??=fonts();const x=F.find(f=>f.fam===fam&&f.wt==wt);if(!x)throw Error(`Font "${fam}" ${wt} tidak ada. Tersedia: ${F.map(f=>f.fam+' '+f.wt).join(', ')}`);return x};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
// kotak teks, ukuran font agar pas selebar w, elemen teks, layer, gambar, simpan
export const kotak=(t,z,fam,wt=400)=>cari(fam,wt).o.getPath(t,0,0,z).getBoundingBox();
export const pas=(t,w,fam,wt=400)=>{const b=kotak(t,1000,fam,wt);return w/(b.x2-b.x1)*1000};
export const teks=(nama,t,x,y,z,fam,wt,isi,rata='start',lain='')=>(cari(fam,wt),`<text inkscape:label="${esc(nama)}" x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" font-family="${fam}" font-weight="${wt}" font-size="${+z.toFixed(1)}" fill="${isi}" text-anchor="${rata}" ${lain}>${esc(t)}</text>`);
export const layer=(nama,isi,lain='',blend='normal')=>`<g id="L-${nama.toLowerCase().replace(/[^a-z0-9]+/g,'-')}" inkscape:groupmode="layer" inkscape:label="${esc(nama)}" style="mix-blend-mode:${blend}" ${lain}>${isi}</g>\n`;
export const gambar=(p,x,y,w,h,lain='')=>`<image x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" href="data:image/${/\.jpe?g$/i.test(p)?'jpeg':'png'};base64,${fs.readFileSync(p).toString('base64')}" ${lain}/>`;
export const simpan=(p,W,H,isi,defs='')=>{fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,`<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">\n<defs>${defs}</defs>\n${isi}</svg>`)};
const kanvas=()=>import('@napi-rs/canvas');
const piksel=async(p,w)=>{const{createCanvas,loadImage}=await kanvas(),i=await loadImage(p),h=Math.round(i.height*w/i.width),c=createCanvas(w,h),x=c.getContext('2d');x.drawImage(i,0,0,w,h);return{c,x,w,h,d:x.getImageData(0,0,w,h)}};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const terang=(d,i)=>(d[i]*.299+d[i+1]*.587+d[i+2]*.114)/255;
// ratakan terang-gelap foto supaya objek gelap tetap berdetail
const nada=m=>{const v=[];for(let i=0;i<m.d.data.length;i+=4)if(m.d.data[i+3]>127)v.push(terang(m.d.data,i));v.sort((a,b)=>a-b);const q=p=>v[Math.floor(p*(v.length-1))]??0,a=q(.03),b=Math.max(q(.97),a+.05),t=Math.min(.95,Math.max(.05,(q(.5)-a)/(b-a))),g=Math.log(.5)/Math.log(t);return i=>Math.min(1,Math.max(0,(terang(m.d.data,i)-a)/(b-a)))**g};
// foto -> lingkaran vektor. Latar transparan diabaikan.
export async function halftone(p,x0,y0,w,{jarak=12,isi='#111111',kontras=1.3}={}){const n=Math.round(w/jarak),m=await piksel(p,n*2),f=nada(m),r=jarak*.72;let s='';for(let v=0,j=0;v<m.h;v+=2,j++)for(let u=j%2;u<m.w;u+=2){const i=(v*m.w+u)*4,a=m.d.data[i+3]/255;if(a<.5)continue;const g=Math.min(1,Math.max(0,((1-f(i))-.5)*kontras+.5)),q=Math.sqrt(g)*r;if(q>.7)s+=`<circle cx="${(x0+u*jarak/2).toFixed(1)}" cy="${(y0+v*jarak/2).toFixed(1)}" r="${q.toFixed(1)}"/>`}return`<g fill="${isi}">${s}</g>`}
// foto -> dua warna (gelap, terang)
export async function duotone(p,out,gelap,cerah){const{loadImage}=await kanvas(),i=await loadImage(p),m=await piksel(p,i.width),a=hex(gelap),b=hex(cerah),f=nada(m);for(let k=0;k<m.d.data.length;k+=4){const t=f(k);for(let c=0;c<3;c++)m.d.data[k+c]=a[c]+(b[c]-a[c])*t}m.x.putImageData(m.d,0,0);fs.writeFileSync(out,m.c.toBuffer('image/png'))}
export async function potong(p,out){const{removeBackground}=await import('@imgly/background-removal-node');const t=/\.jpe?g$/i.test(p)?'image/jpeg':'image/png',b=Buffer.from(await(await removeBackground(new Blob([fs.readFileSync(p)],{type:t}),{model:'medium'})).arrayBuffer());
 const{createCanvas,loadImage}=await kanvas(),i=await loadImage(b),c=createCanvas(i.width,i.height),x=c.getContext('2d');x.drawImage(i,0,0);const d=x.getImageData(0,0,c.width,c.height),A=d.data;let x0=c.width,y0=c.height,x1=0,y1=0;
 for(let k=3;k<A.length;k+=4){A[k]=Math.min(255,Math.max(0,(A[k]-90)*255/140));if(A[k]>20){const u=(k>>2)%c.width,v=Math.floor((k>>2)/c.width);x0=Math.min(x0,u);x1=Math.max(x1,u);y0=Math.min(y0,v);y1=Math.max(y1,v)}}
 if(x1<=x0)throw Error('Objek tidak ditemukan di foto');x.putImageData(d,0,0);const w=x1-x0+1,h=y1-y0+1,o=createCanvas(w,h);o.getContext('2d').drawImage(c,x0,y0,w,h,0,0,w,h);fs.writeFileSync(out,o.toBuffer('image/png'));console.log(`${out}: ${w}x${h} piksel`)}
// SVG berlapis -> PNG, JPG, PSD, lalu PSD dibaca ulang dan dibandingkan
export async function ekspor(src,S=2){
 const{Resvg}=await import('@resvg/resvg-js'),{DOMParser,XMLSerializer}=await import('@xmldom/xmldom'),{createCanvas,loadImage}=await kanvas(),{initializeCanvas,writePsdBuffer,readPsd}=await import('ag-psd');initializeCanvas(createCanvas);
 const base=src.replace(/\.svg$/,'');let raw=fs.readFileSync(src,'utf8').replace(/<style id="font">[\s\S]*?<\/style>\n?/,'');F=fonts();
 const root=new DOMParser().parseFromString(raw,'text/xml').documentElement,ser=new XMLSerializer(),els=n=>[...n.childNodes].filter(x=>x.nodeType===1);
 const W=+root.getAttribute('width'),H=+root.getAttribute('height'),PW=Math.round(W*S),PH=Math.round(H*S),peringatan=[];
 const render=x=>new Resvg(x,{fitTo:{mode:'width',value:PW},font:{fontFiles:F.map(f=>f.file),loadSystemFonts:false}}).render().asPng();
 const ke=async png=>{const c=createCanvas(PW,PH);c.getContext('2d').drawImage(await loadImage(png),0,0);return c};
 const defs=els(root).filter(e=>e.tagName==='defs').map(e=>ser.serializeToString(e)).join('');
 const satu=n=>ke(render(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs}${ser.serializeToString(n)}</svg>`));
 const children=[],dipakai=new Set();
 for(const g of els(root).filter(e=>e.getAttribute('inkscape:groupmode')==='layer')){const name=g.getAttribute('inkscape:label'),blendMode=(/mix-blend-mode:\s*([\w-]+)/.exec(g.getAttribute('style'))||[])[1]?.replace('-',' ')||'normal',kids=els(g);g.removeAttribute('style');
  if(kids.length&&kids.every(k=>k.tagName==='text')){const sub=[];for(const t of kids){const at=k=>t.getAttribute(k)||'',f=cari(at('font-family'),at('font-weight')),z=+at('font-size'),X=+at('x'),Y=+at('y');dipakai.add(f);
    const m=/rotate\(\s*(-?[\d.]+)(?:[\s,]+(-?[\d.]+)[\s,]+(-?[\d.]+))?/.exec(at('transform')),a=(m?+m[1]:0)*Math.PI/180,rx=m?+(m[2]??0):X,ry=m?+(m[3]??0):Y,co=Math.cos(a),si=Math.sin(a),px=rx+(X-rx)*co-(Y-ry)*si,py=ry+(X-rx)*si+(Y-ry)*co;
    const b=f.o.getPath(t.textContent,0,0,z).getBoundingBox(),w=b.x2-b.x1,kiri=at('text-anchor')==='middle'?X-w/2:at('text-anchor')==='end'?X-w:X,tepi=Math.min(W,H)*.025;
    if(!m&&(kiri<tepi||kiri+w>W-tepi||Y+b.y1<tepi||Y+b.y2>H-tepi))peringatan.push(`"${t.textContent}" terlalu dekat tepi atau terpotong`);if(z<Math.min(W,H)*.022)peringatan.push(`"${t.textContent}" terlalu kecil (${z})`);
    const c=hex(at('fill'));sub.push({name:at('inkscape:label'),blendMode,canvas:await satu(t),text:{text:t.textContent,transform:[co,si,-si,co,px*S,py*S],antiAlias:'smooth',style:{font:{name:f.ps},fontSize:z*S,fillColor:{r:c[0],g:c[1],b:c[2]},tracking:Math.round((+at('letter-spacing')||0)/z*1000)},paragraphStyle:{justification:{end:'right',middle:'center'}[at('text-anchor')]||'left'}}})}
   children.push({name,opened:true,blendMode:'pass through',children:sub})}
  else children.push({name,blendMode,canvas:await satu(g)})}
 const png=render(raw),rata=createCanvas(PW,PH),cx=rata.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,PW,PH);cx.drawImage(await loadImage(png),0,0);
 fs.writeFileSync(base+'.png',png);fs.writeFileSync(base+'.jpg',rata.toBuffer('image/jpeg',92));
 const dpi=PW>=2400?300:72;fs.writeFileSync(base+'.psd',writePsdBuffer({width:PW,height:PH,canvas:rata,children,imageResources:{resolutionInfo:{horizontalResolution:dpi,verticalResolution:dpi,horizontalResolutionUnit:'PPI',verticalResolutionUnit:'PPI',widthUnit:'Inches',heightUnit:'Inches'}}},{trimImageData:true,noBackground:true,generateThumbnail:true}));
 fs.writeFileSync(src,raw.replace(/(<svg[^>]*>)/,`$1\n<style id="font">${[...dipakai].map(f=>`@font-face{font-family:"${f.fam}";font-weight:${f.wt};src:url(data:font/ttf;base64,${fs.readFileSync(f.file).toString('base64')})}`).join('')}</style>`));
 const psd=readPsd(fs.readFileSync(base+'.psd')),u=createCanvas(PW,PH),k=u.getContext('2d');let nt=0;const gb=l=>l.forEach(q=>{if(q.children)return gb(q.children);if(q.text)nt++;if(q.canvas){k.globalCompositeOperation=q.blendMode==='normal'?'source-over':q.blendMode.replace(' ','-');k.drawImage(q.canvas,q.left,q.top)}});gb(psd.children);
 const A=k.getImageData(0,0,PW,PH).data,B=cx.getImageData(0,0,PW,PH).data;let beda=0,n=0;for(let i=0;i<A.length;i+=52){beda+=Math.abs(A[i]-B[i]);n++}
 console.log(`${path.basename(base)}: ${PW}x${PH}, ${psd.children.length} layer, ${nt} teks, selisih PSD dan PNG ${(beda/n).toFixed(2)} dari 255`);peringatan.forEach(p=>console.log('  PERIKSA '+p));}
// beberapa PNG -> satu lembar perbandingan, label dari nama file
export async function lembar(out,...p){const{createCanvas,loadImage,GlobalFonts}=await kanvas(),f=fonts(),b=f.find(x=>x.fam==='Poppins')||f[0];if(b)GlobalFonts.registerFromPath(b.file,'Label');const k=Math.min(p.length,p.length>6?4:3),w=600,g=30,t=60,im=[];for(const q of p)im.push(await loadImage(q));const h=Math.max(...im.map(i=>Math.round(i.height*w/i.width))),c=createCanvas(k*(w+g)+g,Math.ceil(p.length/k)*(h+t+g)+g),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.fillStyle='#111';x.font='30px Label';im.forEach((i,n)=>{const X=g+n%k*(w+g),Y=g+Math.floor(n/k)*(h+t+g);x.drawImage(i,X,Y,w,i.height*w/i.width);x.fillText(path.basename(p[n],'.png').replace(/-/g,' '),X,Y+h+42)});fs.writeFileSync(out,c.toBuffer('image/png'));console.log(`${out}: ${p.length} desain`)}
if(process.argv[1]&&path.basename(process.argv[1])==='studio.mjs'){const[,,c,...a]=process.argv;
 if(c==='font'){fs.mkdirSync('font',{recursive:true});for(const q of a){const[pk,g]=q.split(':'),d=`node_modules/@expo-google-fonts/${pk}`;let ok=0;for(const s of fs.readdirSync(d))if((!g||s===g)&&fs.statSync(`${d}/${s}`).isDirectory())for(const f of fs.readdirSync(`${d}/${s}`))if(/\.ttf$/.test(f)){fs.copyFileSync(`${d}/${s}/${f}`,'font/'+f);ok++}if(!ok)console.log('Tidak ketemu:',q);for(const l of ['LICENSE_FONT','LICENSE'])if(fs.existsSync(`${d}/${l}`)){fs.copyFileSync(`${d}/${l}`,`font/LISENSI-${pk}.txt`);break}}console.log(fonts().map(f=>`${f.fam} ${f.wt}`).join('\n'))}
 else if(c==='potong')await potong(a[0],a[1]);else if(c==='duotone')await duotone(...a);else if(c==='ekspor')await ekspor(a[0],+(a[1]||2));else if(c==='lembar')await lembar(...a);else console.log('font | potong | duotone | lembar | ekspor')}
