#!/usr/bin/env node
// Plano, https://github.com/rck1996/Plano. Copyright (c) 2026 Erick Beltrán. Licencia MIT.
// Plano: genera y mantiene el mapa de un proyecto. Un solo archivo, sin dependencias. Node 18 o superior.
// Todo corre en tu equipo: no usa red ni llama a ninguna IA.
import fs from 'node:fs';import path from 'node:path';import {execFileSync} from 'node:child_process';import {fileURLToPath} from 'node:url';
const APP=__APP__;
__BLUEPRINT__
let args=process.argv.slice(2),LG='';const GH=args.includes('--github');args=args.filter(a=>a!=='--github');args=args.filter((a,i)=>{const m=a.match(/^--(?:lang|idioma)(?:=(\w+))?$/);if(m){LG=m[1]||args[i+1]||'?';return false}return!/^--(lang|idioma)$/.test(args[i-1]||'')});if(LG&&!/^(es|en)$/.test(LG)){console.error('--lang es | en');process.exit(1)}
const t=(a,b)=>LG==='en'?b:a,YO=fileURLToPath(import.meta.url);
const git=(...a)=>{try{return execFileSync('git',a,{encoding:'utf8',stdio:['ignore','pipe','ignore'],maxBuffer:1<<28}).trimEnd()}catch{return null}};
const ROOT=git('rev-parse','--show-toplevel')||process.cwd();process.chdir(ROOT);
let DOC='',CUR={};const DIR='.plano',MAPA=DIR+'/mapa.json',SVG=DIR+'/blueprint.svg',SVG2=DIR+'/codigo.svg';
const say=(...a)=>console.log(...a),fail=t=>{console.error(t);process.exit(1)};
const tok=t=>Math.round((typeof t==='number'?t:t.length)/4);
const read=f=>{try{return fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n')}catch{return null}}; // igual en Windows, Mac y Linux
// el nombre no depende de cómo se llame la carpeta en cada computador
const NOMBRE=(()=>{try{return JSON.parse(read(MAPA)).proyecto}catch{}return(git('config','--get','remote.origin.url')||'').replace(/[\\/]+$/,'').replace(/\.git$/,'').split(/[\\/:]/).pop()||path.basename(ROOT)})();
const write=(f,t)=>{if(read(f)===t)return false;fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,t);return true};

/* ---------- 1. Leer el proyecto ---------- */
const tiene=x=>/^\s*(```)?plano\s*$/m.test(x||'');
function detecta(){ // idioma de las personas: README y, si no basta, los comentarios
  const w=(re,x)=>(x.match(re)||[]).length,es=/(?<![\wáéíóúñ])(que|para|los|las|una|con|del|por|el|es|cómo|se|este|esta)(?![\wáéíóúñ])/gi,en=/\b(the|and|to|of|is|with|for|this|that|you|are|it|from|if)\b/gi;
  let x=(read('README.md')||read('readme.md')||read('README.rst')||read('README')||'').replace(/```[\s\S]*?```|<[^>]+>|https?:\S+/g,' '),a=w(es,x),b=w(en,x);
  if(a+b<15)for(const f of files().filter(f=>LANG[path.extname(f).slice(1).toLowerCase()]).slice(0,150)){const c=((read(f)||'').slice(0,2e5).match(/^\s*(?:\/\/|#|\*|--|\/\*|"{3}).*$/gm)||[]).join('\n')+((read(f)||'').match(/<html[^>]*lang="?(es|en)/i)?.[1]==='es'?' que para los las una':'');a+=w(es,c);b+=w(en,c)}
  return a||b?(a>=b?'es':'en'):/^es/i.test(process.env.LANG||'')?'es':'en'}
const NOM={es:'ARQUITECTURA.md',en:'ARCHITECTURE.md'};
function idioma(){let p=null;try{p=JSON.parse(read(MAPA))}catch{}
  const old=p?p.doc||NOM.es:tiene(read(NOM.es))?NOM.es:tiene(read(NOM.en))?NOM.en:null,was=p?p.idioma||'es':old?(old===NOM.es?'es':'en'):null;
  LG=LG||was||detecta();DOC=old&&was===LG?old:read(NOM[LG])!==null&&!tiene(read(NOM[LG]))?'PLANO.md':NOM[LG];
  return{old,was}}
function traduce({old,was}){ // cambio de idioma: conserva lo escrito y traduce solo los títulos que puso Plano
  if(!old||was===LG||read(old)===null)return;const P=[['# Arquitectura de ','# Architecture of '],['## Servicios','## Services'],['## Mapa','## Map'],['## Decisiones','## Decisions'],['## Pendientes y riesgos','## Open questions and risks']];
  let x=read(old);for(const p of P){const[a,b]=LG==='en'?p:[p[1],p[0]];x=x.split('\n').map(l=>a.endsWith(' ')?l.startsWith(a)?b+l.slice(a.length):l:l.trim()===a?b:l).join('\n')}
  if(old!==DOC)fs.rmSync(old);fs.writeFileSync(DOC,x)}
const LANG={js:'js',mjs:'js',cjs:'js',jsx:'js',ts:'js',tsx:'js',vue:'js',svelte:'js',py:'py',kt:'jvm',kts:'jvm',java:'jvm',rs:'rs',sql:'sql',html:'html',htm:'html',json:'adf',ipynb:'nb',gd:'gd',tscn:'gd',go:'go'};
const SKIPD=/(^|\/)(node_modules|dist|build|out|vendor|target|\.git|\.plano|\.venv|venv|__pycache__|coverage|\.next|\.gradle)\//,SKIP=/^plano\.mjs$|\.min\.|\.d\.ts$|\.gradle\.kts$|(^|\/)(package|package-lock|tsconfig[^/]*|composer)\.json$/;
const uniq=a=>[...new Set(a)];let TODO;const files=()=>todo().filter(f=>!SKIP.test(f));
function todo(){if(TODO)return TODO;
  const l=git('-c','core.quotePath=false','ls-files','-co','--exclude-standard');if(l!==null)return TODO=uniq(l.split('\n')).filter(f=>f&&!SKIPD.test(f)&&fs.existsSync(f));
  const o=[],w=d=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=d==='.'?e.name:d+'/'+e.name;if(SKIPD.test(p+(e.isDirectory()?'/':''))||e.isSymbolicLink())continue;e.isDirectory()?w(p):o.push(p)}};w('.');return TODO=o}
const all=(re,s)=>[...s.matchAll(re)].map(m=>m.slice(1).find(x=>x!==undefined));
const plainC=s=>s.replace(/\/\*[\s\S]*?\*\//g,' ').replace(/(^|[^:"'`\\])\/\/[^\n]*/g,'$1');
function intro(t,lang){ // primera frase útil del comentario inicial
  let m=lang==='py'||lang==='nb'?t.match(/^(?:#![^\n]*\n|#[^\n]*coding[^\n]*\n|\s)*(?:"""|''')\s*([^\n]+)/)||t.match(/^(?:#![^\n]*\n)?#\s*([^\n!]+)/):lang==='gd'?t.match(/^(?:(?:@tool|extends|class_name)[^\n]*\n|\s)*##?\s*([^\n]+)/):lang==='sql'?t.match(/^\s*--\s*([^\n]+)/):lang==='html'?t.match(/<title>([^<]+)/i):lang==='rs'?t.match(/^\s*\/\/!\s*([^\n]+)/):lang==='go'?t.match(/^\/\/ (Package \w+ [^\n]+)/m):t.match(/^(?:#![^\n]*\n)?\s*(?:['"]use \w+['"];?\s*)?\/\*\*?[\s*]*([^\n*]+)/)||t.match(/^(?:#![^\n]*\n)?\s*\/\/\s*([^\n]+)/);
  m=m&&m[1].replace(/&[a-z]+;/g,' ').replace(/["[\]]/g,'').replace(/\s+/g,' ').trim();
  if(!m||m.length<12||/^(eslint|@ts-|copyright|licen[sc]e|spdx|generated|prettier|@)/i.test(m)||!/\s/.test(m))return'';
  return m.length>110?m.slice(0,107).replace(/\s\S*$/,'')+'…':m}
function scan(){
  const F=new Map();
  for(const f of files()){
    const lang=LANG[path.extname(f).slice(1).toLowerCase()];if(!lang)continue;
    let st;try{st=fs.statSync(f)}catch{continue}if(!st.isFile()||st.size>6e5)continue;
    let t=read(f);if(t===null||(lang!=='adf'&&t.length>5e4&&t.length/(t.split('\n').length)>400))continue;
    const n={f,lang,size:Buffer.byteLength(t),lin:t.replace(/\n$/,'').split('\n').length,use:[],sym:[]};
    if(lang==='nb'){try{t=JSON.parse(t).cells.filter(c=>c.cell_type==='code').map(c=>[].concat(c.source).join('')).join('\n')}catch{continue}n.lang='py'}
    if(lang==='adf'){let j;if(t.length>4e5)continue;try{j=JSON.parse(t)}catch{continue}
      if(!j||typeof j.name!=='string'||!j.properties||!/(^|\/)(pipeline|dataset|linkedService|trigger|dataflow|integrationRuntime)s?\//i.test(f))continue;
      n.name=j.name;n.info=j.properties.description||'';n.refs=uniq(all(/"referenceName"\s*:\s*"([^"]+)"/g,t))}
    else n.info=intro(t,n.lang);
    n.t=t;F.set(f,n)}
  const has=p=>F.has(p),J=(a,b)=>path.posix.normalize(path.posix.join(a,b));
  // índices por lenguaje
  const cls=new Map(),pkg=new Map(),sql=new Map(),adf=new Map(),gdc=new Map(),pyx=new Map(),god=new Map();
  for(const n of F.values()){
    if(n.lang==='jvm'){const c=n.c=plainC(n.t);n.pkg=(c.match(/^\s*package\s+([\w.]+)/m)||[,''])[1];n.sym=uniq(all(/^(?:@\w+(?:\([^)]*\))?\s*)*(?:(?:public|internal|private|abstract|final|open|sealed|data|enum|annotation|inline|suspend|static|value|override)\s+)*(?:class|interface|object|record|enum|fun(?:\s+<[^>]*>)?(?:\s+[\w<>?]+\.)?|val|var|typealias)\s+(?:[\w<>?]+\.)?(\w+)/gm,c));
      for(const s of n.sym){const k=n.pkg+'.'+s;cls.has(k)?cls.get(k).push(n.f):cls.set(k,[n.f])}pkg.has(n.pkg)?pkg.get(n.pkg).push(n):pkg.set(n.pkg,[n])}
    if(n.lang==='py'){n.sym=all(/^(?:async\s+)?(?:def|class)\s+(\w+)/gm,n.t);const q=n.f.replace(/\.(py|ipynb)$/,'').replace(/\/__init__$/,'').split('/');for(let i=0;i<q.length;i++){const k=q.slice(i).join('.');if(!pyx.has(k))pyx.set(k,n.f)}}
    if(n.lang==='js')n.sym=uniq(all(/^export\s+(?:default\s+)?(?:async\s+)?(?:function\*?|class|const|let|interface|type|enum)\s+(\w+)/gm,n.t));
    if(n.lang==='rs')n.sym=all(/^\s*pub(?:\([^)]*\))?\s+(?:async\s+)?(?:fn|struct|enum|trait|const|type)\s+(\w+)/gm,n.t);
    if(n.lang==='sql'){n.c=n.t.replace(/--[^\n]*/g,'').replace(/\/\*[\s\S]*?\*\//g,'');n.sym=uniq(all(/\bcreate\s+(?:or\s+(?:replace|alter)\s+)?(?:(?:temp|temporary|transient|external|materialized)\s+)*(?:table|view|procedure|proc|function)\s+(?:if\s+not\s+exists\s+)?([\w.[\]"`]+)/gi,n.c).map(x=>x.replace(/[[\]"`]/g,'').toLowerCase()));for(const s of[...n.sym,path.basename(n.f,'.sql').toLowerCase()]){sql.has(s)||sql.set(s,n.f);const b=s.split('.').pop();sql.has(b)||sql.set(b,n.f)}}
    if(n.lang==='gd'&&n.f.endsWith('.gd')){n.sym=all(/^(?:static\s+)?func\s+(\w+)|^class_name\s+(\w+)/gm,n.t);const k=n.t.match(/^class_name\s+(\w+)/m);if(k)gdc.set(k[1],n.f)}
    if(n.lang==='go'){n.sym=uniq(all(/^func\s+(?:\([^)]*\)\s*)?(\w+)|^type\s+(\w+)|^(?:var|const)\s+(\w+)/gm,n.t));n.top=all(/^func\s+(\w+)|^type\s+(\w+)|^(?:var|const)\s+(\w+)/gm,n.t);const d=path.posix.dirname(n.f);god.has(d)?god.get(d).push(n):god.set(d,[n])}
    if(n.lang==='adf')adf.set(n.name,n.f)}
  const gom=todo().filter(f=>/(^|\/)go\.mod$/.test(f)).map(f=>[(read(f).match(/^module\s+(\S+)/m)||[])[1],path.posix.dirname(f)]).filter(x=>x[0]).sort((a,b)=>b[0].length-a[0].length);
  const gdroot=f=>{let d=path.posix.dirname(f);for(;;){if(fs.existsSync((d==='.'?'':d+'/')+'project.godot'))return d==='.'?'':d+'/';if(d==='.')return'';d=path.posix.dirname(d)}};
  const js=(from,s)=>{let c=[];if(/^\.{1,2}(\/|$)/.test(s))c=[J(path.posix.dirname(from),s)];else if(/^[@~]\//.test(s)){const top=from.split('/');for(let i=top.length-1;i>=0;i--)c.push(J(top.slice(0,i).join('/')||'.','src/'+s.slice(2)),J(top.slice(0,i).join('/')||'.',s.slice(2)))}else if(s[0]==='/')c=[s.slice(1)];else return;
    for(let p of c){p=p.replace(/[?#].*$/,'');for(const e of['','.ts','.tsx','.js','.jsx','.mjs','.cjs','.vue','.svelte','/index.ts','/index.tsx','/index.js','/index.jsx','/index.mjs'])if(has(p+e))return p+e;const q=p.replace(/\.(m|c)?js$/,'');if(q!==p)for(const e of['.ts','.tsx','.mts'])if(has(q+e))return q+e}};
  for(const n of F.values()){
    const add=x=>{if(x&&x!==n.f&&F.has(x))n.use.push(x)},d=path.posix.dirname(n.f);
    if(n.lang==='js'){const c=plainC(n.t);for(const s of all(/\bfrom\s*['"]([^'"\n]+)['"]|\bimport\s*\(?\s*['"]([^'"\n]+)['"]|\brequire\s*\(\s*['"]([^'"\n]+)['"]/g,c))add(js(n.f,s))}
    else if(n.lang==='html')for(const s of all(/<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["']|<iframe\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/gi,n.t)){if(!/^(https?:)?\/\//.test(s))add(js(n.f,/^[./]/.test(s)?s:'./'+s))}
    else if(n.lang==='py'){const res=k=>pyx.get(k);
      for(const m of n.t.matchAll(/^[ \t]*from\s+(\.*)([\w.]*)\s+import\s+(\([^)]*\)|[^\n#]+)/gm)){const names=m[3].replace(/[()]/g,'').split(',').map(x=>x.trim().split(/\s+as\s+/)[0]).filter(Boolean);let b=m[2];if(m[1]){const q=d==='.'?[]:d.split('/');q.length-=Math.min(q.length,m[1].length-1);b=[...q,...(m[2]?[m[2]]:[])].join('.')}let hit=0;for(const x of names){const r=res(b?b+'.'+x:x);if(r&&(b||m[1])){add(r);hit=1}}if(!hit||names[0]==='*')add(res(b))}
      for(const s of all(/^[ \t]*import\s+([\w., \t]+)/gm,n.t))for(const x of s.split(','))add(res(x.trim().split(/\s+as\s+/)[0]));
      for(const s of all(/%run\s+["']?([./\w-]+)/g,n.t))for(const e of['.py','.ipynb',''])add(J(d,s+e))}
    else if(n.lang==='jvm'){for(const s of all(/^\s*import\s+(?:static\s+)?([\w.]+(?:\.\*)?)/gm,n.c)){if(s.endsWith('.*'))(pkg.get(s.slice(0,-2))||[]).forEach(x=>x.sym.some(y=>new RegExp('\\b'+y+'\\b').test(n.c))&&add(x.f));else(cls.get(s)||cls.get(s.replace(/\.\w+$/,''))||[]).forEach(add)}
      const w=new Set(n.c.match(/\b[A-Z]\w+/g)||[]);for(const x of pkg.get(n.pkg)||[])if(x!==n&&x.sym.some(y=>/^[A-Z]/.test(y)&&w.has(y)))add(x.f)}
    else if(n.lang==='rs'){const b=/\/?(mod|lib|main)\.rs$/.test(n.f)?d:n.f.replace(/\.rs$/,'');const sr=n.f.includes('src/')?n.f.slice(0,n.f.lastIndexOf('src/')+4):'';
      for(const s of all(/^\s*(?:pub(?:\([^)]*\))?\s+)?mod\s+(\w+)\s*;/gm,n.t))for(const e of['.rs','/mod.rs'])add(J(b,s+e));
      for(const s of all(/\bcrate::([\w:]+)/g,n.t)){const q=s.split('::').filter(Boolean);for(let i=q.length;i;i--){const p=sr+q.slice(0,i).join('/'),h=[p+'.rs',p+'/mod.rs'].find(has);if(h){add(h);break}}}}
    else if(n.lang==='sql')for(const s of all(/\b(?:from|join|into|update|exec(?:ute)?|call|ref\()\s*['"]?([\w.[\]"`]+)/gi,n.c)){const k=s.replace(/[[\]"`]/g,'').toLowerCase();add(sql.get(k)||sql.get(k.split('.').pop()))}
    else if(n.lang==='gd'){const g=gdroot(n.f);for(const s of all(/res:\/\/([^"'\s)]+\.(?:gd|tscn))/g,n.t))add(g+s);if(gdc.size&&n.f.endsWith('.gd'))for(const w of new Set(n.t.replace(/#[^\n]*/g,'').match(/\b[A-Z]\w+/g)||[]))add(gdc.get(w))}
    else if(n.lang==='go'){const c=plainC(n.t),im=(c.match(/^import\s*\([\s\S]*?\)|^import\s+.*$/gm)||[]).join('\n'),b=new Set((c.match(/\b[A-Za-z_]\w{2,}/g)||[]));
      for(const m of im.matchAll(/(?:([\w.]+)\s+)?"([^"]+)"/g)){const g=gom.find(x=>m[2]===x[0]||m[2].startsWith(x[0]+'/'));if(!g)continue;const L=god.get(J(g[1],m[2].slice(g[0].length+1)||'.'))||[];const al=m[1]&&m[1]!=='import'?m[1]:m[2].split('/').pop();const us=new Set(all(new RegExp('\\b'+al.replace(/\W/g,'.')+'\\.(\\w+)','g'),c));const h=L.filter(x=>!/_test\.go$/.test(x.f)&&x.top.some(y=>us.has(y)));(h.length?h:L.slice(0,1)).forEach(x=>add(x.f))}
      for(const x of god.get(d)||[])if(x!==n&&!/_test\.go$/.test(x.f)&&x.top.some(y=>y.length>2&&b.has(y)&&y!=='main'&&y!=='init'))add(x.f)}
    else if(n.lang==='adf')n.refs.forEach(x=>add(adf.get(x)));
    n.use=uniq(n.use);delete n.t;delete n.c;delete n.refs}
  for(const n of F.values())delete n.top;return F}

/* ---------- 2. Agrupar en piezas ---------- */
const slug=(s,u)=>{let b=s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,32)||'raiz',i=b,k=2;while(u.has(i)||/^(plano|fin|end|paso|dato|nota|persona|decision|grupo|info|detalle)$/.test(i))i=b+'-'+k++;u.add(i);return i};
// ruta para mostrar: sin src/main/java/com/empresa/app, y las pruebas de Android juntas
const parrafo=(x,pref)=>{const q=(x||'').replace(/```[\s\S]*?```/g,'').split(/\n\s*\n/).map(b=>b.split('\n').filter(l=>l.trim()&&!/^\s*[#!<[|>`.:=*-]/.test(l)).join(' ').trim()).filter(b=>b.length>25&&/\s/.test(b)).reduce((a,b)=>a.found?a:!a.b?{b,found:!pref||pref.test(b)}:pref.test(b)?{b,found:true}:a,{}).b;return q?q.replace(/`?([^`]*?)\s*<[^>]+>`_+/g,'$1').replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/\[([^\]]+)\](?:\[[^\]]*\])?/g,'$1').replace(/[*`"]/g,'').replace(/\s+/g,' ').trim():''};
const corta=(x,n)=>{if(x.length<=n)return x;const f=x.match(/^.{20,}?[.!?](?=\s)/);return f&&f[0].length<=n?f[0]:x.slice(0,n-1).replace(/\s\S*$/,'')+'…'};
function views(F){const re=/^(.*?)(?:^|\/)src\/(\w+)\/(?:java|kotlin|python)\/(.+)$/,g=new Map(),V=new Map();
  for(const f of F.keys()){const m=f.match(re);if(!m){V.set(f,/_test\.go$/.test(f)?path.posix.join(path.posix.dirname(f),t('pruebas','tests'),path.basename(f)):f);continue}const k=m[1]+'|'+m[2];g.has(k)?g.get(k).push([f,m]):g.set(k,[[f,m]])}
  for(const[,L]of g){const m0=L[0][1],base=m0[1]?m0[1]+'/':'';if(/test/i.test(m0[2])){L.forEach(([f])=>V.set(f,base+t('pruebas/','tests/')+path.basename(f)));continue}
    const jv=L.filter(x=>F.get(x[0]).lang==='jvm').map(x=>path.posix.dirname(x[1][3]).split('/'));let i=0;while(jv.length&&jv.every(q=>q.length>i&&q[i]===jv[0][i]))i++;
    L.forEach(([f,m])=>{const q=m[3].split('/');V.set(f,base+(F.get(f).lang==='jvm'?q.slice(Math.min(i,q.length-1)).join('/'):'python/'+m[3]))})}
  return V}
function modules(F,prev){
  const V=views(F),back=new Map(),dup=new Set();for(const[f,v]of V){let k=v;while(dup.has(k))k=k.replace(/(\.\w+)?$/,'_$1');dup.add(k);back.set(k,f)}
  let G=new Map([['',[...back.keys()]]]);const inv0=new Map();for(const n of F.values())for(const t of n.use)inv0.set(t,(inv0.get(t)||0)+1);
  const deg=v=>F.get(back.get(v)).use.length+(inv0.get(back.get(v))||0);
  const split=k=>{const o=new Map(),pre=k?k+'/':'';for(const f of G.get(k)){const r=f.slice(pre.length),c=r.includes('/')?pre+r.split('/')[0]:k+'/.';o.has(c)?o.get(c).push(f):o.set(c,[f])}return o};
  for(let i=0;i<40;i++){
    const c=[...G].filter(([k,v])=>!k.endsWith('/.')&&v.length>1).sort((a,b)=>b[1].length-a[1].length);let done=true;
    for(const[k,v]of c){const p=split(k),n=G.size-1+p.size;if(p.size===1&&[...p.keys()][0]===k+'/.')continue;if(p.size>1&&G.size>=4&&(n>12||v.length<Math.max(5,F.size*.18)))continue;if(n>16&&G.size>1)continue;G.delete(k);for(const[a,b]of p)G.set(a,b);done=false;break}
    if(done)break}
  // carpeta plana que concentra el proyecto: sus archivos más conectados salen como piezas
  const big=[...G].sort((a,b)=>b[1].length-a[1].length)[0];if(F.size>12&&G.size<=8&&big[1].length>=Math.max(9,F.size*.35)&&big[1].every(f=>path.posix.dirname(f)===path.posix.dirname(big[1][0]))&&!/pruebas|test/.test(big[0])){const top=[...big[1]].sort((a,b)=>deg(b)-deg(a)||(a<b?-1:1)).slice(0,7);top.forEach(f=>G.set(f,[f]));G.set(big[0],big[1].filter(f=>!top.includes(f)))}
  if(G.size<4&&F.size<=12)G=new Map([...back.keys()].map(f=>[f,[f]])); // proyecto chico: una pieza por archivo
  let L=[...G].sort((a,b)=>b[1].length-a[1].length||(a[0]<b[0]?-1:1));
  const idp=new Map((prev?.piezas||[]).map(p=>[p.ruta,p.id])),M=[];L=L.slice(0,16);const u=new Set(L.map(x=>idp.get(x[0].replace(/\/\.$/,''))).filter(Boolean));const pr=(os=>{let c=L.map(x=>x[0].replace(/\/\.$/,'').split('/'));let i=0;while(L.length>1&&c.every(q=>q.length>i+1&&q[i]===c[0][i]))i++;return i})();
  for(const[k,v]of L){const p=k.replace(/\/\.$/,''),short=p.split('/').slice(pr).join('/')||p;let lab=v.length===1&&/\.\w+$/.test(p)?path.basename(p):(short||t('Raíz del proyecto','Project root')).split('/').slice(-2).join(' / ');
    const la=v.map(f=>F.get(back.get(f)).lang),kind=la.filter(x=>x==='sql'||x==='adf').length>la.length/2||/(^|\/)(data|db|database|datos|models?|schema|dataset)s?$/i.test(p)?'dato':/(^|\/)(pruebas|tests?|testdata|spec|docs?|scripts|examples?|ejemplos|__tests__|androidTest)(\/|$)/i.test(p)?'nota':'paso';
    let info='';for(const r of['README.md','readme.md']){const q=p&&parrafo(read(p+'/'+r));if(q){info=corta(q,120);break}}
    if(!info&&v.length===1)info=F.get(back.get(v[0])).info||'';
    M.push({id:idp.get(p)||slug((short||t('raiz','root')).replace(/\.\w+$/,'').split('/').slice(-2).join('-'),u),path:p,label:lab.replace(/"/g,''),kind,info,files:v.map(f=>back.get(f)).sort()})}
  M.sort((a,b)=>a.path<b.path?-1:1);
  const of=new Map(M.flatMap(m=>m.files.map(f=>[f,m.id]))),W=new Map();
  for(const n of F.values())for(const t of n.use){const a=of.get(n.f),b=of.get(t);if(a&&b&&a!==b)W.set(a+'>'+b,(W.get(a+'>'+b)||0)+1)}
  return{M,of,E:[...W].map(([k,w])=>({a:k.split('>')[0],b:k.split('>')[1],w})).sort((x,y)=>y.w-x.w||(x.a+x.b<y.a+y.b?-1:1))}}

/* ---------- 3. Escribir el documento sin pisar lo tuyo ---------- */
const KW={paso:'step',decision:'decision',dato:'data',persona:'person',nota:'note'},WK=Object.fromEntries(Object.entries(KW).map(x=>[x[1],x[0]])),kd=k=>WK[k]||k.replace('ó','o'),kw=k=>t(k,KW[k]);
const NL=/^\s*(paso|decisi[oó]n|dato|persona|nota|step|data|person|note)\s+(\S+)(?:\s+"([^"]*)")?(?:\s+@(-?\d+),(-?\d+))?\s*$/,IL=/^\s*info\s+(\S+)\s*:\s*(.*?)\s*$/,EL=/^\s*(\S+)\s*->\s*(\S+)\s*:\s*(.+?)\s*$/;
function mapBlock(P,old,prev){
  const O={n:new Map(),i:new Map(),e:[],x:[]};
  for(const l of old||[]){let m;if(m=l.match(NL))O.n.set(m[2],{kind:kd(m[1]),label:m[3],at:m[4]!==undefined?` @${m[4]},${m[5]}`:''});else if(m=l.match(IL))O.i.set(m[1],m[2]);else if(m=l.match(EL))O.e.push(m);else if(/^\s*(grupo|detalle|group|detail)\s/.test(l))O.x.push(l)}
  const was=new Map((prev?.piezas||[]).map(p=>[p.id,p])),ids=new Set(P.M.map(m=>m.id)),L=['```plano',t('flechas usa','arrows use')],X=[];
  const mine=[...O.n].filter(([id])=>!ids.has(id)&&!was.has(id));mine.forEach(([id])=>ids.add(id));
  for(const m of P.M){const o=O.n.get(m.id),w=was.get(m.id);const keep=(k,v,a)=>o&&w&&v!==undefined&&v!==w[k]?v:a;
    m.show=keep('label',o?.label,m.label);m.kd=keep('kind',o?.kind,m.kind);L.push(`${kw(m.kd)} ${m.id} "${m.show}"${o?.at||''}`);
    const oi=O.i.get(m.id);m.say=old&&oi!==(w?.info||undefined)&&oi?oi:m.info;if(m.say)L.push(`info ${m.id} : ${m.say}`)}
  for(const[id,o]of mine){X.push({id,label:o.label||id,kind:o.kind,info:O.i.get(id)||''});L.push(`${kw(o.kind)} ${id} "${o.label||id}"${o.at}`);if(O.i.get(id))L.push(`info ${id} : ${O.i.get(id)}`)}
  const lab=O.e.filter(e=>ids.has(e[1])&&ids.has(e[2])),lk=new Set(lab.map(e=>e[1]+'>'+e[2])),max=Math.max(14,P.M.length+4);
  const E=P.E.filter(e=>!lk.has(e.a+'>'+e.b)),show=[],seen=new Set();for(const e of E)if(!seen.has(e.a)||!seen.has(e.b)){show.push(e);seen.add(e.a);seen.add(e.b)}for(const e of E)if(show.length<max&&!show.includes(e))show.push(e);
  show.sort((x,y)=>x.a+x.b<y.a+y.b?-1:1).forEach(e=>L.push(`${e.a} -> ${e.b}`));lab.forEach(e=>L.push(`${e[1]} -> ${e[2]} : ${e[3]}`));
  for(const x of O.x){const m=x.match(/^\s*(?:grupo|group)\s+"([^"]*)"\s*:\s*(.+)$/);if(m){const g=m[2].split(/[\s,]+/).filter(i=>ids.has(i));if(g.length)L.push(`${t('grupo','group')} "${m[1]}" : ${g.join(', ')}`)}else if(ids.has(x.trim().split(/\s+/)[1]))L.push(x.replace(/^\s*(detalle|detail)/,t('detalle','detail')))}
  const lost=[...O.i].filter(([id,x])=>!ids.has(id)&&x&&x!==was.get(id)?.info).map(([id,x])=>`- [ ] ${t(`Reubicar la explicación de "${was.get(id)?.label||id}", que ya no está en el mapa`,`Move the explanation of "${was.get(id)?.label||id}", no longer on the map`)}: ${x}`);
  L.push('```');return{L,lost,X,hidden:E.length-show.length,E:[...show,...lab.map(e=>({a:e[1],b:e[2],w:P.E.find(x=>x.a===e[1]&&x.b===e[2])?.w||1}))]}}
/* ---------- 3b. La lámina ---------- */
const NOML={js:'JavaScript',mjs:'JavaScript',cjs:'JavaScript',jsx:'JavaScript',ts:'TypeScript',tsx:'TypeScript',vue:'Vue',svelte:'Svelte',py:'Python',ipynb:'Notebooks',kt:'Kotlin',kts:'Kotlin',java:'Java',rs:'Rust',sql:'SQL',html:'HTML',htm:'HTML',gd:'Godot',tscn:'Godot',json:'Data Factory',go:'Go'};
const INFRA=[[/(^|\/)Dockerfile/,'Docker'],[/(^|\/)(docker-)?compose\.ya?ml$/,'Docker Compose'],[/^\.github\/workflows\//,'GitHub Actions'],[/(^|\/)\.gitlab-ci\.yml$/,'GitLab CI'],[/(^|\/)azure-pipelines[^/]*\.ya?ml$/,'Azure Pipelines'],[/(^|\/)Jenkinsfile$/,'Jenkins'],[/(^|\/)buildspec\.ya?ml$/,'AWS CodeBuild'],[/(^|\/)cdk\.json$/,'AWS CDK'],[/(^|\/)samconfig\.toml$/,'AWS SAM'],[/(^|\/)serverless\.ya?ml$/,'Serverless'],[/\.tf$/,'Terraform'],[/(^|\/)Chart\.yaml$/,'Helm'],[/(^|\/)wrangler\.(toml|jsonc?)$/,'Cloudflare Workers'],[/(^|\/)vercel\.json$/,'Vercel'],[/(^|\/)netlify\.toml$/,'Netlify'],[/(^|\/)firebase\.json$/,'Firebase'],[/(^|\/)dbt_project\.yml$/,'dbt'],[/(^|\/)project\.godot$/,'Godot'],[/(^|\/)tauri\.conf\.json$/,'Tauri'],[/(^|\/)AndroidManifest\.xml$/,'Android']];
function externos(){const D=[];for(const f of todo().filter(f=>!/(^|\/)(examples?|tests?|fixtures|docs?)\//.test(f)&&/(^|\/)(package\.json|requirements\.txt|pyproject\.toml|Cargo\.toml|go\.mod|build\.gradle(\.kts)?)$/.test(f)).sort((a,b)=>a.split('/').length-b.split('/').length||(a<b?-1:1)).slice(0,12)){const x=read(f)||'',b=path.basename(f);
    if(b==='package.json')try{D.push(...Object.entries(JSON.parse(x).dependencies||{}).filter(e=>!/^(workspace|file|link):/.test(e[1])).map(e=>e[0]))}catch{}
    else if(b==='requirements.txt')D.push(...all(/^\s*([A-Za-z][\w.-]*)/gm,x));
    else if(b==='pyproject.toml'){const m=x.match(/^dependencies\s*=\s*\[([\s\S]*?)^\s*\]/m)||x.match(/^dependencies\s*=\s*\[([^\n]*)\]/m);if(m)D.push(...all(/["']([A-Za-z][\w.-]*)/g,m[1]));const p=x.match(/^\[tool\.poetry\.dependencies\]\n([\s\S]*?)(?=^\[|$(?![\s\S]))/m);if(p)D.push(...all(/^([\w-]+)\s*=/gm,p[1]).filter(q=>q!=='python'))}
    else if(b==='Cargo.toml'){const m=x.match(/^\[dependencies\]\n([\s\S]*?)(?=^\[|$(?![\s\S]))/m);if(m)D.push(...all(/^([\w-]+)\s*=/gm,m[1]))}
    else if(b==='go.mod')D.push(...x.split('\n').filter(l=>!/\/\/ indirect/.test(l)).map(l=>(l.match(/^\s*(?:require\s+)?([\w.-]+\.\w+\/\S+)\s+v\d/)||[])[1]).filter(Boolean).map(q=>q.replace(/\/v\d+$/,'').split('/').slice(-2).join('/')));
    else D.push(...all(/^\s*(?:implementation|api)[\s(]+["'][\w.-]+:([\w.-]+)/gm,x))}
  const u=uniq(D);return u.length>18?[...u.slice(0,18),t(`y ${u.length-18} más`,`and ${u.length-18} more`)]:u}
function lamina(name,F,P,B,inv){
  const A=[...F.values()],tot=A.reduce((a,n)=>a+n.lin,0),lg={},num=n=>String(n).replace(/\B(?=(\d{3})+$)/g,t('.',','));for(const n of A){const k=NOML[path.extname(n.f).slice(1).toLowerCase()];lg[k]=(lg[k]||0)+n.lin}
  const rooms=[...P.M.map(m=>({id:m.id,label:m.show,kind:m.kd,info:m.say,files:m.files.length,lines:m.files.reduce((a,f)=>a+F.get(f).lin,0),main:m.files.length>1?[...m.files].sort((a,b)=>(inv.get(b)||[]).length+F.get(b).use.length-(inv.get(a)||[]).length-F.get(a).use.length||(a<b?-1:1)).slice(0,4).map(f=>path.basename(f)).join(', '):''})),...B.X],cor=f=>A.filter(n=>path.basename(n.f)===path.basename(f)).length>1?f.split('/').slice(-2).join('/'):path.basename(f);
  const code=A.filter(n=>!/(^|\/)(tests?|__tests__|pruebas|androidTest)\/|[._](test|spec)\.|Test\.\w+$/.test(n.f)),prod=new Set(code.map(n=>n.f)),walls=code.map(n=>[n.f,(inv.get(n.f)||[]).filter(f=>prod.has(f)).length]).filter(x=>x[1]>1).sort((a,b)=>b[1]-a[1]||(a[0]<b[0]?-1:1)).slice(0,5).map(x=>[cor(x[0]),x[1],x[0]]);
  const big=[...code].sort((a,b)=>b.lin-a.lin||(a.f<b.f?-1:1))[0],no=rooms.filter(r=>!r.info).length,notes=[];
  if(big&&big.lin>400)notes.push(t(`El archivo más largo es ${cor(big.f)}, con ${num(big.lin)} líneas.`,`The longest file is ${cor(big.f)}, with ${num(big.lin)} lines.`));
  if(no)notes.push(t(`${no===1?'Falta explicar 1 pieza':`Faltan explicar ${no} piezas`} en ${DOC}.`,`${no===1?'1 piece still needs':`${no} pieces still need`} an explanation in ${DOC}.`));
  const kn=new Map(rooms.map(r=>[r.id,r.kind])),C=P.E.filter(e=>kn.get(e.a)!=='nota'&&kn.get(e.b)!=='nota'),D=[],vi=new Set(),put=e=>{if(!D.some(x=>x.a===e.a&&x.b===e.b)){D.push(e);vi.add(e.a);vi.add(e.b)}};
  for(const e of C)if(!vi.has(e.a)||!vi.has(e.b))put(e);for(const e of B.E)if(kn.get(e.a)!=='nota'&&kn.get(e.b)!=='nota'&&D.length<24)put(e);for(const e of C)if(D.length<Math.max(16,rooms.length+6))put(e);
  const nd=C.length-D.filter(e=>C.some(x=>x.a===e.a&&x.b===e.b)).length;if(nd>0)notes.push(t(`${nd} ${nd===1?'conexión menor no se dibuja':'conexiones menores no se dibujan'}.`,`${nd} minor ${nd===1?'link is':'links are'} not drawn.`));
  return{name,sized:true,largo:big&&big.lin>400?`${big.f} (${big.lin})`:'',rooms,edges:[...D,...P.E.filter(e=>kn.get(e.a)==='nota'||kn.get(e.b)==='nota')],walls,notes,deps:externos(),infra:uniq(INFRA.filter(([re])=>todo().some(f=>re.test(f))).map(x=>x[1])),
    stat:`${num(A.length)} ${t('archivos','files')}, ${num(tot)} ${t('líneas','lines')}. ${Object.entries(lg).sort((a,b)=>b[1]-a[1]).slice(0,3).filter(x=>x[1]/tot>.02).map(([k,v])=>`${k} ${Math.round(v/tot*100)}%`).join(', ')}`}}
__SERVICIOS__
__IA__
function build(quiet){const cam=CUR.was&&CUR.was!==LG;traduce(CUR);CUR={};if(cam)for(const f of['AGENTS.md','CLAUDE.md']){const x=read(f);if(x&&x.includes(S1))write(f,(cut(x,S1,S2).trimEnd()+'\n\n'+NOTE()).trimStart())}
    const F=scan();if(!F.size)fail(t('No encontré código que pueda leer. Lenguajes: ','I found no code I can read. Languages: ')+'JavaScript, TypeScript, Python, Kotlin, Java, Go, Rust, SQL, HTML, Godot, Azure Data Factory.');
  let prev=null;try{prev=JSON.parse(read(MAPA))}catch{}const P=modules(F,prev);
  const name=NOMBRE,doc=read(DOC);let L=doc?doc.split('\n'):null,s=-1,e=-1;
  if(L){s=L.findIndex((l,i)=>/^\s*(```)?plano\s*$/.test(l)&&L.slice(0,i).some(x=>/^## Map/.test(x)));if(s<0&&!prev)fail(t(`Ya existe ${DOC} y no lo creó Plano. Agrega una sección "## Mapa" con un bloque de código plano, o renómbralo.`,`${DOC} already exists and Plano did not create it. Add a "## Map" section with a plano code block, or rename it.`));if(s>=0){e=L.findIndex((l,i)=>i>s&&/^\s*(fin|end|```)\s*$/.test(l));if(e<0)fail(t(`El bloque plano de ${DOC} no está cerrado. No cambié nada.`,`The plano block in ${DOC} is not closed. I changed nothing.`))}}
  const B=mapBlock(P,s>=0?L.slice(s+1,e):null,prev),rel=[...F.values()].reduce((a,n)=>a+n.use.length,0);
  // servicios: van primero, en su propia sección
  const D=servicios(F),SH=/^## (Servicios|Services)\s*$/;let sa=L?L.findIndex((l,i)=>/^\s*(```)?plano\s*$/.test(l)&&(j=>j>=0&&SH.test(L[j]))(L.slice(0,i).findLastIndex(x=>/^## /.test(x)))):-1,sz=sa<0?-1:L.findIndex((l,i)=>i>sa&&/^\s*(fin|end|```)\s*$/.test(l));
  const Q=D?bloqueServicios(D,sa>=0&&sz>0?L.slice(sa+1,sz):null,prev?.servicios):null,I1=`![Blueprint](${SVG})`,I2=`![${t('Blueprint del código','Code blueprint')}](${SVG2})`;
  const sec=Q?[t('## Servicios','## Services'),'',...Q.L,'',t('> Detectados en el código y la configuración. Lo que se crea a mano en un panel no aparece: agrégalo aquí.','> Detected in the code and configuration. What is created by hand in a console does not appear: add it here.'),'',I1,'']:null;
  if(Q&&sa>=0&&sz>0){L.splice(sa,sz-sa+1,...Q.L);if(s>=0){const d=Q.L.length-(sz-sa+1);if(sa<s){s+=d;e+=d}}}
  const st=t(`> Mapa automático: ${F.size} archivos y ${rel} conexiones. La flecha va de quien usa a lo que usa.${B.hidden>0?` Hay ${B.hidden} conexiones menores sin dibujar.`:''}`,`> Automatic map: ${F.size} files and ${rel} links. Arrows go from the user to what it uses.${B.hidden>0?` ${B.hidden} minor links are not drawn.`:''}`),IMG=Q?I2:I1;
  if(!L){const q=corta(parrafo(read('README.md')||read('readme.md')||read('README.rst'),new RegExp('^\\W*'+name.replace(/\W/g,'.')+'\\W+(is|es)\\b|\\b(is an?|es una?)\\b','i')),320);
    L=[t('# Arquitectura de ','# Architecture of ')+name,'',q||t('Qué hace este proyecto y para quién: por confirmar.','What this project does and for whom: to be confirmed.'),'',...(sec||[]),t('## Mapa','## Map'),'',...B.L,'',st,'',IMG,'',t('## Decisiones','## Decisions'),'',t('- [ ] Por confirmar: la decisión técnica más importante y su motivo','- [ ] To confirm: the most important technical decision and its reason'),'',t('## Pendientes y riesgos','## Open questions and risks'),'',t('- [ ] Por confirmar','- [ ] To confirm'),'']}
  else if(s>=0){let k=e+1;while(k<L.length&&!L[k].trim())k++;const had=/^> (Mapa automático|Automatic map)/.test(L[k]||'');L.splice(s,(had?k+1:e+1)-s,...B.L,'',st,...(!(prev?.version>1)&&!L.some(l=>l.includes(IMG))?['',IMG]:[]));
    if(sec&&sa<0&&!prev?.servicios){const h=L.findIndex(l=>/^## Map/.test(l));for(let i=0;i<L.length;i++)if(L[i].trim()===I1)L[i]=I2;L.splice(h,0,...sec)}}
  else L.push('',t('## Mapa','## Map'),'',...B.L,'',st,'',IMG,'');
  if(Q)B.lost.push(...Q.lost);if(B.lost.length){const p=L.findIndex(l=>/^## (Pendientes|Open questions)/.test(l));p<0?L.push(t('## Pendientes','## Open questions'),'',...B.lost,''):L.splice(p+2,0,...B.lost)}
  const txt=L.join('\n'),ch=write(DOC,txt);
  const inv=new Map();for(const n of F.values())for(const u of n.use)inv.has(u)?inv.get(u).push(n.f):inv.set(u,[n.f]);
  const map={version:3,idioma:LG,doc:DOC,proyecto:name,...(Q?{servicios:Q.mapa}:prev?.servicios?{servicios:prev.servicios}:{}),piezas:P.M.map(m=>({id:m.id,label:m.label,kind:m.kind,info:m.info,ruta:m.path,archivos:m.files.length,lineas:m.files.reduce((a,f)=>a+F.get(f).lin,0)})),archivos:Object.fromEntries([...F.values()].sort((a,b)=>a.f<b.f?-1:1).map(n=>[n.f,{pieza:P.of.get(n.f)||'',tam:n.size,lin:n.lin,...(n.info?{info:n.info}:{}),...(n.sym.length?{sim:n.sym.slice(0,40)}:{}),...(n.use.length?{usa:n.use.sort()}:{})}]))};
  write(MAPA,JSON.stringify(map,null,1).replace(/\n {3,}/g,' ').replace(/\n {2}\}/g,' }')+'\n');
  const lm=lamina(name,F,P,B,inv),bc=blueprint({...lm,sheet:Q?'A-02':'A-01',...(Q?{sub:t('Código por carpetas. La flecha va de quien usa a lo que usa; el ancho indica cuánto código tiene.','Code by folder. Arrows go from the user to what it uses; width shows how much code it holds.')}:{})},LG==='en');
  const np=Q?Q.P.filter(p=>!p.info&&p.zone).length:0,bp=Q?blueprint({name,zones:ZN(),rooms:Q.P,edges:Q.E,infra:lm.infra,stat:lm.stat,sheet:'A-01',notes:[...(np?[t(`${np===1?'Falta explicar 1 servicio':`Faltan explicar ${np} servicios`} en ${DOC}.`,`${np===1?'1 service still needs':`${np} services still need`} an explanation in ${DOC}.`)]:[]),t('Sale del código y la configuración del repositorio. Lo creado a mano en un panel no aparece.','It comes from the code and configuration in the repository. What was created by hand in a console does not appear.')]},LG==='en'):bc;
  write(SVG,bp+'\n');if(Q)write(SVG2,bc+'\n');else fs.rmSync(SVG2,{force:true});
  const fi=gemela(name,L,Q,lm,P);write(IAF,fi);
  // visor: el documento y un detalle por pieza
  const det=[],vis=[...L];let at=vis.findIndex((l,i)=>/^\s*(```)?plano\s*$/.test(l)&&vis.slice(0,i).some(x=>/^## Map/.test(x))),fin=vis.findIndex((l,i)=>i>at&&/^\s*(fin|end|```)\s*$/.test(l));
  for(const m of P.M){if(m.files.length<3)continue;const deg=f=>F.get(f).use.length+(inv.get(f)||[]).length,top=[...m.files].sort((a,b)=>deg(b)-deg(a)||(a<b?-1:1)).slice(0,10),u=new Set(P.M.map(x=>x.id)),id=new Map(top.map(f=>[f,slug(m.id.slice(0,12)+'-'+path.basename(f),u)])),T=`${name}: ${m.show}`;
    det.push(`# ${T}\n\n${m.say||t('Sin explicación todavía.','Not explained yet.')}\n\n\`\`\`plano\n${t('flechas usa','arrows use')}\n${top.map(f=>`${kw('paso')} ${id.get(f)} "${path.basename(f)}"\ninfo ${id.get(f)} : ${F.get(f).info||f}`).join('\n')}\n${top.flatMap(f=>F.get(f).use.filter(x=>id.has(x)).map(x=>`${id.get(f)} -> ${id.get(x)}`)).slice(0,22).join('\n')}\n\`\`\`\n\n> ${m.files.length>10?t('Los 10 archivos más conectados de ','The 10 most connected files of ')+m.files.length:m.files.length+t(' archivos',' files')} ${t('en','in')} ${m.path||t('la raíz','the root')}.\n`);
    vis.splice(fin++,0,`${t('detalle','detail')} ${m.id} : ${T}`)}
  write(DIR+'/index.html',APP.replace('/*DOCS*/',()=>`window.PLANO_LANG='${LG}';window.PLANO_DOC='${DOC}';window.PLANO_IA=${JSON.stringify(fi).replace(/</g,'\\u003c')};window.PLANO_BP=${JSON.stringify({'blueprint.svg':bp,...(Q?{'codigo.svg':bc}:{})}).replace(/</g,'\\u003c')};window.PLANO_DOCS=${JSON.stringify([vis.join('\n'),...det]).replace(/</g,'\\u003c')};`));
  if(!quiet)say(t(`Plano: ${Q?`${Q.P.length} servicios, `:''}${P.M.length} piezas de código, ${F.size} archivos, ${rel} ${rel===1?'conexión':'conexiones'}.\n  ${DOC}   ${ch?'actualizado':'sin cambios'}\n  ${SVG}   la lámina de arquitectura\n  ${DIR}/index.html   ábrelo en el navegador\n  ${IAF}   lo mismo para tu IA (~${tok(fi)} tokens)`,`Plano: ${Q?`${Q.P.length} services, `:''}${P.M.length} code pieces, ${F.size} files, ${rel} ${rel===1?'link':'links'}.\n  ${DOC}   ${ch?'updated':'unchanged'}\n  ${SVG}   the architecture sheet\n  ${DIR}/index.html   open it in your browser\n  ${IAF}   the same for your AI (~${tok(fi)} tokens)`));
  return{map,falta:[...P.M.filter(m=>!m.say),...(Q?Q.P.filter(p=>!p.info&&p.zone):[])]}}

/* ---------- 4. Consultar ---------- */
const load=()=>{try{return JSON.parse(read(MAPA))}catch{fail(t('Todavía no hay mapa. Corre primero: node ','There is no map yet. Run first: node ')+path.relative(ROOT,YO)+t(' generar',' generate'))}};
function find(m,q){if(!q)fail(t('Falta el archivo o la pieza.','Missing the file or piece.'));const K=Object.keys(m.archivos),r=path.relative(ROOT,path.resolve(process.env.INIT_CWD||process.cwd(),q)).split(path.sep).join('/');
  if(m.archivos[q])return[q];if(m.archivos[r])return[r];const p=m.piezas.find(x=>x.id===q||x.label.toLowerCase()===q.toLowerCase());if(p)return K.filter(k=>m.archivos[k].pieza===p.id);
  const c=K.filter(k=>k.toLowerCase().endsWith('/'+q.toLowerCase())||path.basename(k).toLowerCase().replace(/\.\w+$/,'')===q.toLowerCase());if(c.length===1)return c;const s=K.filter(k=>(m.archivos[k].sim||[]).includes(q));if(s.length===1)return s;
  const o=c.length||s.length?[...c,...s]:K.filter(k=>k.toLowerCase().includes(q.toLowerCase()));fail(o.length?`"${q}" ${t('puede ser','could be')}:\n${o.slice(0,10).map(x=>'  '+x).join('\n')}`:t(`No encontré "${q}" en el mapa.`,`I could not find "${q}" on the map.`))}
const shorter=m=>{const c={};for(const f of Object.keys(m.archivos)){const b=path.basename(f);c[b]=(c[b]||0)+1}return f=>c[path.basename(f)]===1?path.basename(f):f};
const inverse=m=>{const i={};for(const[f,n]of Object.entries(m.archivos))for(const u of n.usa||[])(i[u]=i[u]||[]).push(f);return i};
function impacto(q){const m=load(),I=inverse(m),S=find(m,q),d=new Map(S.map(f=>[f,0])),Q=[...S];while(Q.length){const f=Q.shift();for(const x of I[f]||[])if(!d.has(x)){d.set(x,d.get(f)+1);Q.push(x)}}
  const R=[...d].filter(x=>x[1]>0);if(!R.length)return say(t(`Nada en el mapa usa ${q}. Ojo: no veo usos dinámicos ni desde fuera del proyecto.`,`Nothing on the map uses ${q}. Note: I cannot see dynamic uses or uses from outside the project.`));
  say(t(`Si cambias ${q}, revisa ${R.length} ${R.length===1?'archivo':'archivos'}:`,`If you change ${q}, check ${R.length} ${R.length===1?'file':'files'}:`));for(let k=1;k<=Math.max(...R.map(x=>x[1]));k++){const l=R.filter(x=>x[1]===k).map(x=>x[0]);if(l.length)say(`${k===1?t('directo','direct'):k+t(' pasos',' steps')}: ${l.slice(0,25).map(shorter(m)).join(', ')}${l.length>25?t(` y ${l.length-25} más`,` and ${l.length-25} more`):''}`)}}
function camino(a,b){const m=load(),A=find(m,a),B=new Set(find(m,b)),go=(nx)=>{const p=new Map(A.map(f=>[f,null])),Q=[...A];while(Q.length){const f=Q.shift();if(B.has(f)){const r=[];for(let x=f;x;x=p.get(x))r.unshift(x);return r}for(const x of nx(f))if(!p.has(x)){p.set(x,f);Q.push(x)}}},I=inverse(m);
  const r=go(f=>m.archivos[f].usa||[]);if(r)return say(r.join(t('\n  usa ','\n  uses ')));const v=go(f=>I[f]||[]);if(v)return say(v.join(t('\n  lo usa ','\n  used by ')));say(t('No hay un camino directo entre ambos.','There is no direct path between them.'))}
const STOP=new Set('que qué como cómo cual cuál donde dónde para por con sin los las del una uno este esta esto hace funciona the and for how what where does work with from is are en el la de se si al es un y o a archivo codigo código parte it its into this that when who why which can should we you they there have has was were been but not all any our your file code'.split(' '));
const ES={expuls:'kick expel eject ban',jugador:'player',sala:'room',recuper:'recover restore',clave:'key password recovery',mueble:'furniture',coloc:'place',gana:'winner win',ropa:'wardrobe clothing outfit',mensaj:'message chat',permis:'permission role',cuenta:'account',invita:'invite',mueve:'move',mover:'move',camin:'walk path',guard:'save stor persist',captur:'capture screenshot',capa:'layer',exporta:'export',importa:'import',usuari:'user',sesion:'session auth login',inici:'start login init',contrasen:'password',dato:'data',base:'database db',correo:'mail',pago:'payment',buscar:'search',busqued:'search find',borra:'delete remove',elimina:'delete remove',crea:'create new',edita:'edit update',pantalla:'screen view page',boton:'button',configura:'config setting',ajust:'setting',prueb:'test',erro:'error',archiv:'file',carpeta:'folder dir',imagen:'image',dibuj:'draw paint',pincel:'brush',respald:'backup',sincroniza:'sync',notificacion:'notification notify',tarea:'task job',nota:'note',carga:'load upload',descarga:'download',envi:'send',lista:'list',mapa:'map',color:'color theme',tema:'theme',idioma:'i18n locale lang',tabla:'table',consulta:'query',proceso:'process job',ejecuta:'run exec',programa:'schedul'};
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/([a-z])([A-Z])/g,'$1 $2').toLowerCase();
// bloques con nombre (funciones, clases, tablas) y sus líneas
const DEF=/^(\s*)(?:export\s+)?(?:default\s+)?(?:(?:pub(?:\([^)]*\))?|public|private|protected|internal|override|suspend|static|abstract|open|data|sealed|async|inline|unsafe|get|set|@\w+)\s+)*(?:(?:function\*?|class|interface|object|def|fun|func|fn|struct|enum|trait|impl)\s+(?:<[^>]*>\s*)?(?:[\w<>?]+\.)?([\w$]+)|(?:const|let|var)\s+([\w$]+)\s*=\s*(?:async\s*)?(?:function|\([^)]*\)\s*=>|\w+\s*=>)|(?:async\s+)?([\w$#]+)\s*\([^;]*\)\s*\{\s*$)/;
function blocks(t){const L=t.split('\n'),B=[];L.forEach((l,i)=>{const m=l.length<400&&l.match(DEF);if(!m)return;const n=m[2]||m[3]||m[4];if(/^(if|for|while|switch|catch|return|else|do|with|function|when|match)$/.test(n))return;B.push({n,a:i,k:m[1].replace(/\t/g,'    ').length,z:L.length-1})});
  B.forEach((b,i)=>{for(let j=i+1;j<B.length;j++)if(B[j].k<=b.k){b.z=B[j].a-1;break}while(b.z>b.a&&!L[b.z].trim())b.z--});return{L,B}}
const tr=t;
function contexto(q,max){if(!q)fail(tr('Escribe la pregunta: contexto "cómo se guardan las notas"','Write the question: context "how are notes saved"'));const m=load(),I=inverse(m),cor=shorter(m);
  const raw0=[...new Set(norm(q).split(/[^a-z0-9]+/).filter(w=>w.length>2&&!STOP.has(w)))],G=raw0.map(w=>[...new Set([w.length>4?w.replace(/(ando|iendo|aron|ing|ed|es|s|r|n)$/,''):w.replace(/s$/,''),...Object.entries(ES).filter(([k])=>w.startsWith(k)).flatMap(x=>x[1].split(' ')),...(LG==='es'?Object.entries(ES).filter(([,v])=>v.split(' ').some(e=>e.length>3&&w.startsWith(e))).map(x=>x[0]):[])])]);
  const doc=read(DOC)||'',inf=new Map([...doc.matchAll(/^info\s+(\S+)\s*:\s*(.+)$/gm)].map(x=>[x[1],x[2]]));
  const RX=G.map(g=>new RegExp('(?<![a-z])(?:'+g.join('|')+')','g')),cnt=(t,x)=>(t.match(x)||[]).length,N=Object.keys(m.archivos).length;
  const D=Object.entries(m.archivos).map(([f,n])=>{const t=/\.(tscn|json)$/.test(f)?'':read(f)||'',b=norm(t),nm=norm(f.replace(/\.\w+$/,'')),sy=norm((n.sim||[]).join(' ')+' '+(n.info||''));return{f,n,t,len:t.length,h:RX.map(x=>({c:cnt(b,x),p:cnt(nm,x),s:cnt(sy,x)}))}});
  const idf=RX.map((_,i)=>{const d=D.filter(x=>x.h[i].c||x.h[i].p).length;return d?Math.log(1+N/d):0}),avg=D.reduce((a,x)=>a+x.len,0)/Math.max(1,D.length);
  const S=D.map(x=>{let v=0,k=0;x.h.forEach((h,i)=>{if(!h.c&&!h.p)return;k++;v+=idf[i]*(2.2*h.c/(h.c+1.2*(.4+.6*x.len/avg))+(h.p?1.6:0)+(h.s?1:0))});const test=/(^|\/)(tests?|__tests__|androidTest|docs_src|examples?)\/|[._](test|spec)\.|(^|\/)test_|Test\.\w+$/.test(x.f);return{...x,v:v*(k/G.length)*(test?.45:1)}}).filter(x=>x.v>0).sort((a,b)=>b.v-a.v||(a.f<b.f?-1:1));
  const O=[`# ${m.proyecto}: "${q}"`];
  if(!S.length){O.push(tr('Nada coincide con esas palabras. Piezas del proyecto:','Nothing matches those words. Project pieces:'));for(const p of m.piezas)O.push(`${p.id}: ${p.ruta||tr('raíz','root')} (${p.archivos})${inf.get(p.id)?' = '+inf.get(p.id):''}`);return say(O.join('\n'))}
  let used=tok(O[0]),raw=0,lee=0,nf=0;const ps=new Set();
  for(const{f,n,t}of S.filter(x=>x.v>S[0].v*.22).slice(0,7)){const l=[`${f}${n.info?' = '+n.info:''}`],{L,B}=blocks(t);
    const top=B.map(b=>{const tx=norm(L.slice(b.a,b.z+1).join('\n')),nm=norm(b.n);let v=0,k=0;RX.forEach((x,i)=>{const c=cnt(tx,x),h=cnt(nm,x);if(c||h)k++;v+=idf[i]*(Math.min(c,6)/(1+(b.z-b.a)/40)+(h?4:0))});return{...b,v:v*k}}).filter(b=>b.v>0).sort((a,b)=>b.v-a.v||a.a-b.a),pick=[];
    for(const b of top){if(pick.length>=4||b.v<top[0].v*.25)break;if(b.z-b.a>220&&top.some(x=>x!==b&&x.a>=b.a&&x.z<=b.z&&x.v>b.v*.2))continue;if(pick.some(x=>!(b.z<x.a||b.a>x.z)))continue;pick.push(b)}
    pick.sort((a,b)=>a.a-b.a);if(pick.length)l.push(tr('  líneas: ','  lines: ')+pick.map(b=>`${b.a+1}-${b.z+1} ${b.n}`).join(', '));
    else{const w=L.map((x,i)=>[i+1,RX.reduce((a,r,j)=>a+(cnt(norm(x.slice(0,400)),r)?idf[j]:0),0)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]||a[0]-b[0]).slice(0,4).map(x=>x[0]).sort((a,b)=>a-b);if(w.length)l.push(tr('  líneas: ','  lines: ')+w.join(', '))}
    const c=(a,k)=>a&&a.length?`  ${k}: ${a.slice(0,5).map(cor).join(', ')}${a.length>5?` +${a.length-5}`:''}`:'';[c(n.usa,tr('usa','uses')),c(I[f],tr('lo usan','used by'))].forEach(x=>x&&l.push(x));
    const x=l.join('\n');if(used+tok(x)>max)break;O.push(x);used+=tok(x);raw+=n.tam;nf++;lee+=pick.length?pick.reduce((a,b)=>a+tok(L.slice(b.a,b.z+1).join('\n')),0):Math.min(tok(n.tam),200);ps.add(n.pieza)}
  for(const l of doc.split('\n').filter(l=>[...ps].some(p=>l.includes(`[[${p}]]`)))){if(used+tok(l)>max)break;O.push(l);used+=tok(l)}
  O.push(tr(`(${nf} archivos. Este resumen: ~${used} tokens. Leer solo esas líneas: ~${lee}; los archivos completos: ~${tok(raw)}. Estimación.)`,`(${nf} files. This summary: ~${used} tokens. Reading only those lines: ~${lee}; the full files: ~${tok(raw)}. Estimate.)`));say(O.join('\n'))}

/* ---------- 5. Automatizar ---------- */
const A1='# >>> plano >>>',A2='# <<< plano <<<',S1='<!-- plano:inicio -->',S2='<!-- plano:fin -->';
const cut=(t,a,b)=>{const i=t.indexOf(a),j=t.indexOf(b);return i<0||j<0?t:t.slice(0,i).replace(/\n+$/,'\n')+t.slice(j+b.length).replace(/^\n+/,'\n')};
const hookf=()=>{const h=git('rev-parse','--git-path','hooks');return h&&path.join(h,'pre-commit')};
const NOTE=()=>t(`${S1}
## Mapa del proyecto (Plano)

Empieza por \`${IAF}\`: servicios, código, riesgos y decisiones en una página corta. Es la versión para IA de las láminas y usa los mismos números: si alguien dice "la caja 7", está ahí ("c7" si es de la lámina de código).

- \`node .plano/plano.mjs ia 7\`: acércate a una pieza, por número o nombre. Dice con qué habla y qué líneas leer.
- \`node .plano/plano.mjs contexto "tu pregunta"\`: archivos relevantes y las líneas que conviene leer.
- \`node .plano/plano.mjs impacto <archivo>\`: qué revisar antes de cambiarlo.

No abras \`.plano/*.svg\`, \`.plano/index.html\`, \`.plano/plano.mjs\` ni \`${MAPA}\`: son para personas o para el script y gastan muchos tokens. Si ya sabes qué archivo tocar, ve directo.

El mapa sale del código y puede tener huecos: confirma ahí lo importante. Para explicar una pieza, escribe \`info id : frase\` debajo de su línea en \`${DOC}\`, empezando por los servicios. Anota las decisiones técnicas en "Decisiones". No inventes motivos: usa "Por confirmar".
${S2}
`,`${S1}
## Project map (Plano)

Start with \`${IAF}\`: services, code, risks and decisions on one short page. It is the AI version of the sheets and uses the same numbers: if someone says "box 7", it is there ("c7" if it is on the code sheet).

- \`node .plano/plano.mjs ai 7\`: zoom into a piece, by number or name. It says what it talks to and which lines to read.
- \`node .plano/plano.mjs context "your question"\`: relevant files and the lines worth reading.
- \`node .plano/plano.mjs impact <file>\`: what to check before changing it.

Do not open \`.plano/*.svg\`, \`.plano/index.html\`, \`.plano/plano.mjs\` or \`${MAPA}\`: they are for people or for the script and cost many tokens. If you already know which file to change, go straight to it.

The map comes from the code and may have gaps: confirm anything important there. To explain a piece, write \`info id : sentence\` below its line in \`${DOC}\`, starting with the services. Record technical decisions under "Decisions". Do not invent reasons: write "To confirm".
${S2}
`);
const ACC='.github/workflows/plano.yml',ACCION=()=>`# plano: ${t('actualiza el mapa cuando cambia la rama principal','updates the map when the main branch changes')}
name: Plano
on:
  push:
    branches: [${(git('symbolic-ref','--short','refs/remotes/origin/HEAD')||'').replace(/^origin\//,'')||(git('rev-parse','--verify','-q','main')?'main':git('rev-parse','--verify','-q','master')?'master':git('branch','--show-current')||'main')}]
permissions:
  contents: write
concurrency:
  group: plano
jobs:
  mapa:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - run: node .plano/plano.mjs ${t('generar','generate')}
      - run: |
          git add -A -- .plano ${DOC}
          git diff --cached --quiet && exit 0
          git -c user.name="github-actions[bot]" -c user.email="41898282+github-actions[bot]@users.noreply.github.com" commit -m "${t('Plano: actualiza el mapa','Plano: update the map')}"
          git push
`;
function instalar(){
  if(git('rev-parse','--git-dir')===null)fail(t('Aquí no hay un repositorio git. Puedes usar "generar" igual, pero no se actualizará solo.','There is no git repository here. You can still use "generate", but it will not update itself.'));
  const dst=path.join(DIR,'plano.mjs');if(path.resolve(YO)!==path.resolve(dst)){fs.mkdirSync(DIR,{recursive:true});fs.copyFileSync(YO,dst)}
  write(DIR+'/.gitattributes','* text=auto eol=lf linguist-generated=true\n');build();
  const h=hookf(),x=read(h)||'#!/bin/sh\n';if(!/^#!.*\b(sh|bash|zsh|dash)\b/.test(x))say(t(`  Aviso: ${h} no es un script de shell; no lo toqué. Llama tú a: node .plano/plano.mjs gancho`,`  Note: ${h} is not a shell script, so I left it alone. Call this yourself: node .plano/plano.mjs hook`));
  else{let b=cut(x,A1,A2);const sb=b.split('\n');sb.splice(1,0,A1,'if command -v node >/dev/null 2>&1 && [ -f .plano/plano.mjs ]; then node .plano/plano.mjs gancho || true; fi',A2);fs.mkdirSync(path.dirname(h),{recursive:true});fs.writeFileSync(h,sb.join('\n').replace(/\n*$/,'\n'));fs.chmodSync(h,0o755);say(t('  Se actualiza en cada commit.','  It updates on every commit.'))}
  if(GH||fs.existsSync(ACC)){write(ACC,ACCION());say(t('  GitHub también lo actualizará para todo el equipo.','  GitHub will also update it for the whole team.'))}else say(t('  ¿Trabajas en equipo? Agrega --github y también se actualizará en GitHub.','  Working in a team? Add --github and it will also update on GitHub.'));
  const ag=read('AGENTS.md')||'';write('AGENTS.md',(cut(ag,S1,S2).trimEnd()+'\n\n'+NOTE()).trimStart());
  const cl=read('CLAUDE.md');if(cl===null)write('CLAUDE.md','@AGENTS.md\n');else if(!/@AGENTS\.md/.test(cl))write('CLAUDE.md',cut(cl,S1,S2).trimEnd()+'\n\n'+NOTE());
  say(t('  Tu IA lo sabrá por AGENTS.md y CLAUDE.md.\n\nRevisa los cambios y súbelos con un commit.','  Your AI will know through AGENTS.md and CLAUDE.md.\n\nReview the changes and commit them.'))}
function desinstalar(){const h=hookf(),x=h&&read(h);if(x){const b=cut(x,A1,A2);b.replace(/^#!.*\n/,'').trim()?fs.writeFileSync(h,b):fs.rmSync(h)}
  for(const f of['AGENTS.md','CLAUDE.md']){const x=read(f);if(x===null)continue;const b=cut(x,S1,S2);if(b!==x)b.trim()?fs.writeFileSync(f,b):fs.rmSync(f)}
  if(/^# plano: /.test(read(ACC)||''))fs.rmSync(ACC);
  if(read('CLAUDE.md')?.trim()==='@AGENTS.md'&&!fs.existsSync('AGENTS.md'))fs.rmSync('CLAUDE.md');
  say(t(`Listo: ya no se actualiza solo. Conservé ${DOC} y ${DIR}/ por si los necesitas.`,`Done: it no longer updates itself. I kept ${DOC} and ${DIR}/ in case you need them.`))}
function gancho(){try{const had=git('diff','--name-only','--',DOC);if(had)return say(t(`Plano: ${DOC} tiene cambios sin preparar; no actualicé el mapa.`,`Plano: ${DOC} has unstaged changes; I did not update the map.`));build(true);execFileSync('git',['add','--',DOC,DIR],{stdio:'ignore'})}catch(e){say(t('Plano: no pude actualizar el mapa (','Plano: could not update the map (')+e.message+t('). El commit sigue.','). The commit goes on.'))}}
function revisar(){const W=[DOC,MAPA,SVG,SVG2,IAF],V=[...W,DIR+'/index.html'],a=V.map(read);if(a.slice(0,2).some(x=>x===null))fail(t('Todavía no hay mapa. Corre "generar".','There is no map yet. Run "generate".'));const{falta}=build(true),d=W.filter((f,i)=>read(f)!==a[i]);
  if(d.length)V.forEach((f,i)=>a[i]===null?fs.rmSync(f,{force:true}):fs.writeFileSync(f,a[i]));
  if(falta.length)say(t('Piezas sin explicación: ','Pieces with no explanation: ')+falta.map(m=>m.id).join(', '));if(d.length)fail(t('El mapa está atrasado. Corre: node .plano/plano.mjs generar','The map is out of date. Run: node .plano/plano.mjs generate'));say(t('El mapa está al día.','The map is up to date.'))}
const AYUDA=()=>t(`Plano: el mapa de tu proyecto, para personas e IA.

  generar                    crea o actualiza ${DOC}, el blueprint y ${DIR}/index.html
  instalar                   además, se actualiza en cada commit y avisa a tu IA; con --github, también para el equipo
  ia [número o nombre]       la lámina en texto para tu IA, o el detalle de una pieza
  contexto "pregunta" [n]    solo los archivos que importan (hasta n tokens, 800)
  impacto <archivo|pieza>    qué revisar si lo cambias
  camino <a> <b>             cómo se conectan
  blueprint                  actualiza todo y te dice dónde quedó la lámina
  revisar                    falla si el mapa está atrasado; sirve para CI
  desinstalar                deja de actualizarse solo

  --lang es|en               cambia el idioma; si no, usa el del README`,`Plano: the map of your project, for people and AI.

  generate                   create or update ${DOC}, the blueprint and ${DIR}/index.html
  install                    also update it on every commit and tell your AI; with --github, for the whole team too
  ai [number or name]        the sheet as text for your AI, or one piece in detail
  context "question" [n]     only the files that matter (up to n tokens, 800)
  impact <file|piece>        what to check if you change it
  path <a> <b>               how they connect
  blueprint                  update everything and show where the sheet is
  check                      fail if the map is out of date; useful in CI
  uninstall                  stop updating by itself

  --lang es|en               change the language; otherwise it follows the README`);
CUR=idioma();
const[c='generar',x,y]=args,ctx=()=>contexto(x,Math.max(150,+y||800)),lam=()=>{build(true);say(path.join(ROOT,SVG))};
const CMD={generar:()=>build(),generate:()=>build(),instalar,install:instalar,desinstalar,uninstall:desinstalar,gancho,hook:gancho,revisar,check:revisar,impacto:()=>impacto(x),impact:()=>impacto(x),camino:()=>camino(x,y),path:()=>camino(x,y),contexto:ctx,context:ctx,blueprint:lam,ia:()=>ia(args.slice(1).join(' ')),ai:()=>ia(args.slice(1).join(' ')),lamina:lam};
(Object.hasOwn(CMD,c)?CMD[c]:()=>{say(AYUDA());if(!/^(-h|--help|ayuda|help)$/.test(c))process.exitCode=1})();
