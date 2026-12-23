/* ---------- 3c. La gemela de la lámina, para una IA ----------
   Mismos números que las láminas, en texto corto. No se edita: sale de lo mismo que el dibujo. */
const IAF=DIR+'/ia.md';
function gemela(name,L,Q,lm,P){
  const O=[`# ${name}: ${t('mapa para IA','map for AI')}`],num=r=>new Map(r.map((x,i)=>[x.id,i+1])),q=L.slice(1).find(l=>l.trim()&&!/^[#>`!-]/.test(l));
  if(q&&!/por confirmar|to be confirmed/.test(q))O.push(corta(q.trim(),170));
  O.push(t(`Generado; no editar. Los números son los de las láminas. a>b: a pide o usa b.`,`Generated; do not edit. Numbers match the sheets. a>b: a asks or uses b.`));
  const flujo=(E,n)=>{const g=new Map();for(const e of E){const k=n.get(e.a)+'|'+(e.t||'');g.has(k)?g.get(k).push(n.get(e.b)):g.set(k,[n.get(e.b)])}return[...g].map(([k,b])=>[+k.split('|')[0],b.sort((x,y)=>x-y).join(','),k.slice(k.indexOf('|')+1)]).sort((a,b)=>a[0]-b[0]).map(([a,b,x])=>`${a}>${b}${x?' '+x:''}`).join('; ')};
  if(Q){const n=num(Q.P);O.push('',t('## Servicios (lámina A-01)','## Services (sheet A-01)'));Q.P.forEach((p,i)=>p.zone===0&&p.id==='s-'+slug(t('Personas','People'),new Set())&&!p.info?O.push(`${i+1} ${p.label}`):O.push(`${i+1} ${p.label} [${p.type}]${p.seen?' '+p.seen:''}${p.info?' = '+corta(p.info,130):''}`));O.push(t('flujo: ','flow: ')+flujo(Q.E,n))}
  const n=num(lm.rooms),pa=new Map(P.M.map(m=>[m.id,m.path]));O.push('',t(`## Código (${Q?'lámina A-02':'lámina A-01'}; archivos/líneas)`,`## Code (${Q?'sheet A-02':'sheet A-01'}; files/lines)`));
  lm.rooms.forEach((r,i)=>{const p=pa.get(r.id);O.push(`${i+1} ${p||(pa.has(r.id)?t('raíz','root'):r.label)}${r.files?` ${r.files}/${r.lines}`:''}${r.info?' = '+corta(r.info,110):r.main&&r.kind!=='nota'?': '+r.main.split(', ').slice(0,3).join(', '):''}`)});
  const ns=new Set(lm.rooms.filter(r=>r.kind==='nota').map(r=>r.id)),E=lm.edges.filter(e=>!ns.has(e.a)&&!ns.has(e.b)).map(e=>({a:e.a,b:e.b}));if(E.length)O.push(t('usa: ','uses: ')+flujo(E,n));
  // ciclos: piezas que se alcanzan mutuamente
  const R=new Map();
  const llega=a=>{if(R.has(a))return R.get(a);const s=new Set(),c=[a];while(c.length){const v=c.pop();for(const e of E)if(e.a===v&&!s.has(e.b)){s.add(e.b);c.push(e.b)}}R.set(a,s);return s};
  const vis=new Set(),cic=[];for(const r of lm.rooms){if(vis.has(r.id)||!llega(r.id).has(r.id))continue;const g=lm.rooms.filter(x=>llega(r.id).has(x.id)&&llega(x.id).has(r.id));g.forEach(x=>vis.add(x.id));if(g.length>1)cic.push(g.map(x=>n.get(x.id)).join(','))}
  const C=[];if(lm.walls.length)C.push(t('muy usados: ','most used: ')+lm.walls.map(w=>`${w[2]} (${w[1]})`).join(', '));if(cic.length)C.push(t('ciclos en el código: ','cycles in the code: ')+cic.join(' / '));if(lm.largo)C.push(t('archivo más largo: ','longest file: ')+lm.largo);
  if(C.length)O.push('',t('## Cuidado al cambiar','## Careful when changing'),...C);
  const i=L.findIndex(l=>/^## (Decisiones|Decisions)/.test(l)),f=i<0?-1:L.findIndex((l,j)=>j>i&&/^## /.test(l)),D=i<0?[]:L.slice(i+1,f<0?undefined:f).filter(l=>l.trim()&&!/^- \[ \]|por confirmar|to confirm/i.test(l)).map(l=>corta(l.replace(/^#+\s*/,'').replace(/\*\*/g,''),140));
  if(D.length)O.push('',t('## Decisiones','## Decisions'),...D.slice(0,10),...(D.length>10?[t(`Hay más en ${DOC}.`,`More in ${DOC}.`)]:[]));
  O.push('',t('Más detalle: `node .plano/plano.mjs ia <número o nombre>`, `contexto "pregunta"`, `impacto <archivo>`.','More detail: `node .plano/plano.mjs ai <number or name>`, `context "question"`, `impact <file>`.'),'');return O.join('\n')}
/* acercarse a una pieza: ia 7, ia Cuentas, ia c3 (código) */
function ia(q){
  const x=read(IAF);if(!x)return load()&&fail(t('Falta la ficha para IA. Corre "generar".','The AI sheet is missing. Run "generate".'));if(!q)return say(x.trimEnd());
  const m=load(),L=x.split('\n'),ks=L.findIndex(l=>/^## (Servicios|Services)/.test(l)),kc=L.findIndex(l=>/^## (Código|Code)/.test(l)),it=(a,b)=>L.slice(a+1,b).map(l=>l.match(/^(\d+) (.+)$/)).filter(Boolean).map(z=>({n:+z[1],l:z[0],t:z[2]})),fin=L.findIndex((l,i)=>i>kc&&!l.trim());
  const S=ks<0?[]:it(ks,kc),C=it(kc,fin<0?undefined:fin),nq=norm(q),cod=/^c\d+$/i.test(q),busca=(A,k)=>A.find(p=>p.n===+q.replace(/^c/i,''))&&/^c?\d+$/i.test(q)?A.find(p=>p.n===+q.replace(/^c/i,'')):A.filter(p=>norm(p.t.split(/ \[| = |: | \d+\//)[0]).includes(nq))[k||0];
  const s=cod?null:busca(S),c=s?null:busca(C);if(!s&&!c)fail(t(`No encontré "${q}". Opciones:\n`,`I could not find "${q}". Options:\n`)+[...S.map(p=>'  '+p.l.split(/ \[/)[0]),...C.map(p=>'  c'+p.l.split(/ \d+\/| = |: /)[0])].join('\n'));
  const P=s||c,A=s?S:C,fl=(L.slice(s?ks:kc,s?kc:undefined).find(l=>/^(flujo|flow|usa|uses): /.test(l))||'').replace(/^\w+: /,'').split('; ').map(z=>z.match(/^(\d+)>([\d,]+) ?(.*)$/)).filter(Boolean).flatMap(z=>z[2].split(',').map(b=>({a:+z[1],b:+b,t:z[3]}))),nom=n=>(A.find(p=>p.n===n)?.t||'').split(/ \[| = |: | \d+\//)[0],O=[P.l];
  const ent=fl.filter(e=>e.b===P.n),sal=fl.filter(e=>e.a===P.n),e1=e=>e.t?` (${e.t})`:'';if(ent.length)O.push(t('lo piden: ','asked by: ')+ent.map(e=>`${e.a} ${nom(e.a)}${e1(e)}`).join(', '));if(sal.length)O.push(t('pide a: ','asks: ')+sal.map(e=>`${e.b} ${nom(e.b)}${e1(e)}`).join(', '));
  const cor=shorter(m),I=inverse(m);
  if(s){const z=s.t.match(/\] ([^\s=]+?)(?::(\d+))?(?: = |$)/),f=z&&z[1],a=z&&+z[2]||1;if(f&&fs.existsSync(f)&&fs.statSync(f).isFile()){const y=read(f)||'',{L:T,B}=blocks(y),b=B.filter(k=>k.a+1<=a&&k.z+1>=a).sort((p,q)=>(p.z-p.a)-(q.z-q.a))[0],top=b&&/class/.test(T[b.a])?b:B.filter(k=>k.a+1<=a&&k.z+1>=a&&/class /.test(T[k.a]))[0]||b;
      O.push(t('leer: ','read: ')+f+(top?` ${top.a+1}-${top.z+1} (${top.n})`:''));const w=new Set((top?T.slice(top.a,top.z+1).join('\n'):y).match(/\b[A-Za-z_]\w{3,}/g)||[]),us=(m.archivos[f]?.usa||[]).filter(u=>!top||(m.archivos[u].sim||[]).some(k=>w.has(k)));if(us.length)O.push(t('se apoya en: ','relies on: ')+us.slice(0,8).map(cor).join(', '));
      if(top){const h=B.filter(k=>k.a>top.a&&k.z<=top.z&&k.k<=top.k+4&&k.k>top.k).slice(0,14);if(h.length)O.push(t('partes: ','parts: ')+h.map(k=>`${k.n} ${k.a+1}-${k.z+1}`).join(', '))}
      if(m.archivos[f])O.push(t('pruebas: ','tests: ')+((I[f]||[]).filter(g=>/test|spec/i.test(g)).slice(0,5).map(cor).join(', ')||t('ninguna que lo use directo','none that use it directly')))}}
  else{const p=m.piezas[c.n-1];const fs1=p?Object.entries(m.archivos).filter(e=>e[1].pieza===p.id).sort((a,b)=>(I[b[0]]||[]).length-(I[a[0]]||[]).length||(a[0]<b[0]?-1:1)):[];for(const[f,k]of fs1.slice(0,12))O.push(`${f} ${k.lin}${k.info?' = '+corta(k.info,90):''}${(I[f]||[]).length?t(`; lo usan ${I[f].length}`,`; used by ${I[f].length}`):''}`);if(fs1.length>12)O.push(t(`y ${fs1.length-12} archivos más`,`and ${fs1.length-12} more files`))}
  say(O.join('\n'))}
