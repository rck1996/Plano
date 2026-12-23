/* Blueprint: dibuja la arquitectura como una lámina de planta. Devuelve un SVG. */
function blueprint(m,en){
  const t=(a,b)=>en?b:a,X=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),num=n=>String(n).replace(/\B(?=(\d{3})+$)/g,en?',':'.');
  const cw=(s,z)=>s.length*z*.56,fit=(s,w,z)=>{const n=Math.floor(w/(z*.56));return s.length>n?s.slice(0,Math.max(1,n-1)).trimEnd()+'…':s};
  const lines=(s,w,z,k)=>{const o=[''];for(const q of String(s).split(/\s+/)){const c=(o[o.length-1]+' '+q).trim();if(cw(c,z)<=w)o[o.length-1]=c;else o.push(q)}if(o.length>k){o.length=k;o[k-1]=fit(o[k-1]+' '+'…'.repeat(60),w,z).replace(/[\s,…]+$/,'…')}return o.filter(Boolean).map(x=>fit(x,w,z))};
  const T=(x,y,s,z,o={})=>`<text x="${x}" y="${y}" font-size="${z}"${o.a?` text-anchor="${o.a}"`:''}${o.w?` font-weight="${o.w}"`:''}${o.o?` opacity="${o.o}"`:''}${o.f?` fill="${o.f}"`:''}>${X(s)}</text>`;
  const Z=m.zones,W=1600,H=Z?132:116,TK=m.edges.some(e=>e.t)?24:12,BG='#0a2f9e',INK='#ffffff',RED='#ffc09c',R=m.rooms.map((r,i)=>({...r,n:i+1})),by=new Map(R.map(r=>[r.id,r]));
  const E0=m.edges.filter(e=>by.has(e.a)&&by.has(e.b)&&e.a!==e.b),note=r=>r.kind==='nota';
  let E=Z?E0:E0.filter(e=>!note(by.get(e.a))&&!note(by.get(e.b)));if(!E.length)E=E0;
  // ciclos (Tarjan) y niveles por el camino más largo
  const out=new Map(R.map(r=>[r.id,[]]));E.forEach(e=>out.get(e.a).push(e.b));
  let ix=0;const st=[],cyc=[];const go=v=>{const r=by.get(v);r.i=r.l=ix++;st.push(v);r.on=1;for(const w of out.get(v)){const q=by.get(w);if(q.i===undefined){go(w);r.l=Math.min(r.l,q.l)}else if(q.on)r.l=Math.min(r.l,q.i)}if(r.l===r.i){const c=[];let w;do{w=st.pop();by.get(w).on=0;by.get(w).c=r.i;c.push(w)}while(w!==v);if(c.length>1)cyc.push(c)}};
  const linked=new Set(E.flatMap(e=>[e.a,e.b])),main=Z?R:R.filter(r=>linked.has(r.id));if(Z)R.forEach(r=>linked.add(r.id));main.forEach(r=>r.i===undefined&&go(r.id));
  const lv=new Map(),level=c=>{if(lv.has(c))return lv.get(c);lv.set(c,0);let k=0;for(const e of E){const a=by.get(e.a),b=by.get(e.b);if(b.c===c&&a.c!==c)k=Math.max(k,level(a.c)+1)}lv.set(c,k);return k};
  main.forEach(r=>r.lv=level(r.c));const zs=Z?[...new Set(R.map(r=>r.zone))].sort((a,b)=>a-b):[];if(Z){main.forEach((r,i)=>{r.lv=zs.indexOf(r.zone);r.c=i});cyc.length=0}
  // las conexiones largas que ya se deducen por otro camino no se dibujan
  const reach=(a,b,skip)=>{const s=new Set([a]),q=[a];while(q.length){const v=q.shift();for(const e of E)if(e!==skip&&e.a===v&&!s.has(e.b)){if(e.b===b)return true;s.add(e.b);q.push(e.b)}}return false};
  let hid=0;if(!Z)for(const e of [...E].sort((a,b)=>a.w-b.w)){const a=by.get(e.a),b=by.get(e.b);if(a.c!==b.c&&b.lv-a.lv>1&&reach(e.a,e.b,e)){E=E.filter(x=>x!==e);hid++}}
  const rows=[];for(let k=0;k<=Math.max(-1,...main.map(r=>r.lv));k++){const l=main.filter(r=>r.lv===k),n=Math.ceil(l.length/(Z?4:5));for(let i=0;i<n;i++)rows.push({k,first:!i,r:l.slice(Math.floor(i*l.length/n),Math.floor((i+1)*l.length/n))})}
  rows.forEach((w,i)=>w.r.forEach(r=>r.row=i));
  const far=E.filter(e=>{const a=by.get(e.a).row,b=by.get(e.b).row;return !(b===a||Math.abs(b-a)===1)}),X0=206,X1=1528-(far.length?26+far.length*11:0);
  const big=Math.max(1,...R.map(r=>r.lines||0)),gap=34,want=r=>Z?292:m.sized?190+260*Math.sqrt((r.lines||0)/big):210;
  const k0=Math.min(1,...[...rows.map(w=>w.r),...R.filter(r=>!linked.has(r.id)).reduce((a,r,i)=>(i%5?a[a.length-1].push(r):a.push([r]),a),[])].map(r=>(X1-X0-gap*(r.length-1))/r.reduce((a,x)=>a+want(x),0)));
  const place=r=>{const n=r.length;r.forEach(x=>x.w=Math.floor(want(x)*k0));let x=X0+(X1-X0-r.reduce((a,b)=>a+b.w,0)-gap*(n-1))/2;r.forEach(q=>{q.x=Math.round(x);x+=q.w+gap})};
  rows.forEach((w,i)=>{if(i){const c=r=>{const p=E.filter(e=>e.b===r.id&&by.get(e.a).row<i).map(e=>by.get(e.a)).filter(a=>a.x!==undefined);return p.length?p.reduce((s,a)=>s+a.x+a.w/2,0)/p.length:800};w.r.sort((a,b)=>c(a)-c(b)||a.n-b.n)}place(w.r)});
  // puertas y pasillos
  const P=new Map(),port=(r,s,e,x)=>{const k=r.id+s;P.has(k)||P.set(k,{r,l:[]});P.get(k).l.push({e,x})},mid=r=>r.x+r.w/2;
  for(const e of E){const a=by.get(e.a),b=by.get(e.b);e.down=b.row>=a.row;e.os=e.down?'b':'t';e.is=b.row>a.row?'t':'b';e.ci=e.down?a.row:a.row-1;e.co=b.row>a.row?b.row-1:b.row;e.cyc=a.c===b.c;port(a,e.os,e,e.ci===e.co?mid(b):9999);port(b,e.is,e,e.ci===e.co?mid(a):9999)}
  for(const{r,l}of P.values()){l.sort((a,b)=>a.x-b.x);l.forEach((q,i)=>{const x=Math.round(r.x+r.w*(i+1)/(l.length+1));if(q.e.a===r.id&&q.e.px===undefined)q.e.px=x;else q.e.qx=x})}
  // dos líneas verticales de flechas distintas no comparten el mismo sitio
  const V=[],libre=(c,x,e,d)=>{let k=0;while(V.some(v=>v.c===c&&v.e!==e&&Math.abs(v.x-x)<9)&&k++<6)x+=d;V.push({c,x,e});return x};
  for(const e of E){const st=e.px===e.qx&&e.ci===e.co;e.px=libre(e.ci,e.px,e,13);if(st&&!V.some(v=>v.c===e.co&&v.e!==e&&Math.abs(v.x-e.px)<9)){e.qx=e.px;V.push({c:e.co,x:e.qx,e})}else e.qx=libre(e.co,e.qx,e,-13)}
  const C=rows.map(()=>[]),track=(c,x,y)=>{const a=Math.min(x,y)-12,b=Math.max(x,y)+(TK>12?30:12);let k=0;while(C[c][k]&&C[c][k].some(q=>!(b<q[0]||a>q[1])))k++;(C[c][k]=C[c][k]||[]).push([a,b]);return k};
  far.forEach((e,i)=>e.sx=X1+24+i*11);
  for(const e of [...E].sort((a,b)=>Math.abs(a.px-a.qx)-Math.abs(b.px-b.qx))){if(e.sx){e.k1=track(e.ci,e.px,e.sx);e.k2=track(e.co,e.qx,e.sx)}else e.k1=track(e.ci,e.px,e.qx)}
  let y=182;rows.forEach((w,i)=>{w.y=y;y+=H;w.cy=y+20;y+=(C[i].length?26+C[i].length*TK+(TK>12?30:18):0)+(i<rows.length-1&&!C[i].length?40:0)});
  const LB=[],G=[],line=(d,o='')=>`<path d="${d}" fill="none" stroke="${INK}" ${o}/>`;
  const room=(r,yy,dash)=>{const w=r.w,x=r.x,rx=r.kind==='persona'?24:0,g=[];
    g.push(`<rect x="${x}" y="${yy}" width="${w}" height="${H}" rx="${rx}" fill="${r.kind==='dato'?'url(#bh)':'#0c38b8'}" stroke="${INK}" stroke-width="3"${dash?' stroke-dasharray="9 5"':''}/>`,`<rect x="${x+5}" y="${yy+5}" width="${w-10}" height="${H-10}" rx="${Math.max(0,rx-5)}" fill="none" stroke="${INK}" stroke-width=".8" opacity=".7"/>`);
    g.push(`<circle cx="${x+24}" cy="${yy+25}" r="12" fill="${INK}"/>`,T(x+24,yy+30,r.n,13.5,{a:'middle',w:700,f:BG}));
    let nm=r.label,z0=[17,15.5,14,12.5].find(z=>cw(nm,z)<=w-50);if(!z0){nm=nm.replace(/\.\w{1,5}$/,'');z0=12.5}g.push(T(x+43,yy+31,fit(nm,w-50,z0),z0,{w:600}));
    if(r.type)g.push(T(x+15,yy+54,fit(r.type,w-28,13.5),13.5,{w:600}));lines(r.sub||r.info||r.main||(Z&&r.zone?t('Falta explicar para qué sirve','What it is for is still to be explained'):''),w-28,12.5,2).forEach((l,i)=>g.push(T(x+15,yy+(r.type?74:54)+i*16,l,12.5,{o:.88})));if(r.seen)g.push(T(x+15,yy+H-13,fit(r.seen,w-28,11.5),11.5,{o:.72}));
    if(r.files){const s=fit(`${num(r.files)} ${r.files===1?t('archivo','file'):t('archivos','files')}, ${num(r.lines)} ${t('líneas','lines')}`,w-14,12),q=cw(s,12)/2+5,c=x+w/2,z=yy+H-17;if(w/2-14>q+6)g.push(line(`M${x+14} ${z}H${c-q}M${c+q} ${z}H${x+w-14}M${x+14} ${z-5}V${z+5}M${x+w-14} ${z-5}V${z+5}`,'stroke-width="1" opacity=".8"'));g.push(T(c,z+4,s,12,{a:'middle'}))}
    return g.join('')};
  rows.forEach((w,i)=>{const z=rows.filter(q=>q.k===w.k),last=w.k===rows[rows.length-1].k;if(w.first)G.push(...Z?[T(74,w.y+44,Z[zs[w.k]],19,{w:600})]:[T(74,w.y+44,t('Nivel ','Level ')+(w.k+1),19,{w:600}),T(74,w.y+64,rows[rows.length-1].k===0?'':w.k===0?t('entrada','entry'):last?'base':t('intermedio','middle'),13,{o:.8})]);
    G.push(line(`M182 ${w.y}V${w.y+H}M176 ${w.y}H188M176 ${w.y+H}H188`,'stroke-width="1" opacity=".6"'))});
  for(const e of E){const a=by.get(e.a),b=by.get(e.b),ay=rows[a.row].y+(e.os==='b'?H:0),by_=rows[b.row].y+(e.is==='b'?H:0),t1=rows[e.ci].cy+e.k1*TK+(TK>12?14:8),c=e.cyc?RED:INK,s=(1.3+Math.min(1.9,Math.log2(e.w||1)*.4)).toFixed(1);
    const d=e.sx?`M${e.px} ${ay}V${t1}H${e.sx}V${rows[e.co].cy+e.k2*TK+(TK>12?14:8)}H${e.qx}V${by_}`:`M${e.px} ${ay}V${t1}H${e.qx}V${by_}`,v=e.is==='t'?-1:1;
    G.push(`<path d="${d}" fill="none" stroke="${c}" stroke-width="${s}" stroke-linejoin="round"${e.cyc?' stroke-dasharray="7 4"':''}/><path d="M${e.qx} ${by_+v*2}l-5 ${v*10}h10z" fill="${c}"/>`);e.door=[e.px,ay];if(e.t){const lw=cw(e.t,12.5)+12,far=Math.abs(e.qx-e.px)>lw+16&&!e.sx,lx=far?(e.px+e.qx)/2-lw/2:e.qx+7,ly=far?t1:by_+v*19;LB.push(`<rect x="${lx}" y="${ly-9}" width="${lw}" height="18" fill="${BG}"/>`,T(lx+lw/2,ly+4.5,e.t,12.5,{a:'middle',w:600}))}}
  rows.forEach(w=>w.r.forEach(r=>G.push(room(r,w.y))));
  for(const e of E)G.push(`<path d="M${e.door[0]-7} ${e.door[1]}h14" stroke="${BG}" stroke-width="4"/><path d="M${e.door[0]-7} ${e.door[1]-5}v10M${e.door[0]+7} ${e.door[1]-5}v10" stroke="${INK}" stroke-width="1.5"/>`);
  G.push(...LB);
  // anexos: pruebas, herramientas y piezas sueltas
  const ann=R.filter(r=>!linked.has(r.id));
  for(let i=0;i<ann.length;i+=5){const l=ann.slice(i,i+5);y+=i?22:(rows.length?34:0);l.forEach(r=>{const u=E0.filter(e=>e.a===r.id).map(e=>by.get(e.b).n).sort((a,b)=>a-b);if(u.length)r.sub=(m.flow?t('va a ','goes to '):t('usa ','uses '))+u.join(', ')});place(l);if(!i)lines(t('Anexos','Annexes'),100,19,1).forEach(s=>G.push(T(74,y+44,s,19,{w:600}),T(74,y+64,t('sin nivel','no level'),13,{o:.8})));l.forEach(r=>G.push(room(r,y,true)));y+=H}
  y+=54;
  // cuadro de piezas a la izquierda, notas y cajetín a la derecha
  const top=y,LX=74,LW=860,RX=990,RW=538;G.push(T(LX,y,Z?t('Cuadro de servicios','Service schedule'):t('Cuadro de piezas','Room schedule'),22,{w:600}));y+=16;
  for(const r of R){const ls=lines((r.type?r.type+'. ':'')+(r.info||(Z&&!r.zone?'':t('Sin explicación todavía','Not explained yet'))),LW-300,13,2);G.push(line(`M${LX} ${y}H${LX+LW}`,'stroke-width=".8" opacity=".55"'),T(LX+4,y+20,r.n,13.5,{w:700}),T(LX+36,y+20,fit(r.label,235,14),14,{w:600}));ls.forEach((l,i)=>G.push(T(LX+290,y+20+i*17,l,13,{o:r.info?1:.6})));y+=30+(ls.length-1)*17}
  G.push(line(`M${LX} ${y}H${LX+LW}`,'stroke-width=".8" opacity=".55"'));const lb=y;y=top;
  const box=(h,ls,k=3)=>{if(!ls.length)return;G.push(T(RX,y,h,22,{w:600}));y+=8;for(const l of ls)for(const q of lines(l,RW,13.5,k)){y+=19;G.push(T(RX,y,q,13.5))}y+=40};
  const nm=c=>c.map(i=>by.get(i).n).sort((a,b)=>a-b).join(', '),obs=[...cyc.map(c=>m.flow?t(`Las piezas ${nm(c)} forman una vuelta.`,`Pieces ${nm(c)} form a loop.`):t(`Ciclo entre ${nm(c)}: cambiar una puede afectar a las demás.`,`Cycle between ${nm(c)}: changing one can affect the others.`)),...(m.notes||[])];
  if(hid)obs.push(t(`${hid} ${hid===1?'conexión larga no se dibuja porque se deduce':'conexiones largas no se dibujan porque se deducen'} por otro camino.`,`${hid} long ${hid===1?'link is':'links are'} not drawn because another path implies ${hid===1?'it':'them'}.`));
  box(t('Muros de carga','Load-bearing walls'),(m.walls||[]).map(w=>t(`${w[0]}: lo usan ${w[1]} archivos`,`${w[0]}: used by ${w[1]} files`)));
  box(t('Suministros externos','External supplies'),m.deps?.length?[m.deps.join(', ')]:[],5);box(t('Instalaciones','Utilities'),m.infra?.length?[m.infra.join(', ')]:[]);box(t('Observaciones','Site notes'),obs);
  const TH=126;y=Math.max(y,lb-TH);G.push(`<rect x="${RX}" y="${y}" width="${RW}" height="${TH}" fill="none" stroke="${INK}" stroke-width="2.5"/>`,line(`M${RX} ${y+62}H${RX+RW}M${RX+360} ${y+62}V${y+TH}`,'stroke-width="1.2"'),T(RX+16,y+41,fit(m.name,RW-32,27),27,{w:600}));
  lines(m.stat||'',330,13.5,2).forEach((l,i)=>G.push(T(RX+16,y+88+i*19,l,13.5)));G.push(T(RX+376,y+88,t('Lámina ','Sheet ')+(m.sheet||'A-01'),13.5,{w:600}),T(RX+376,y+107,t('Hecho con Plano','Made with Plano'),13.5));
  const HH=Math.ceil(Math.max(y+TH,lb)+66),rk=[];for(let i=0;i*14<=W-100;i++){const x=50+i*14,l=i%10?i%5?5:9:14;rk.push(`M${x} 36v${-l}M${x} ${HH-36}v${l}`)}for(let i=0;i*14<=HH-100;i++){const q=50+i*14,l=i%10?i%5?5:9:14;rk.push(`M36 ${q}h${-l}M${W-36} ${q}h${l}`)}
  return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${HH}" width="${W}" height="${HH}" font-family="'DM Sans','Helvetica Neue',Arial,sans-serif" fill="${INK}" role="img" aria-label="${X(t('Plano de arquitectura de ','Architecture blueprint of ')+m.name)}"><defs><pattern id="bg1" width="28" height="28" patternUnits="userSpaceOnUse" x="50" y="50"><path d="M28 0H0V28" fill="none" stroke="#fff" stroke-width=".6" opacity=".16"/></pattern><pattern id="bh" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="#0c38b8"/><path d="M0 0V9" stroke="#fff" stroke-width="1" opacity=".22"/></pattern><radialGradient id="bg2"><stop stop-color="#2b67e4" stop-opacity=".75"/><stop offset="1" stop-color="#2b67e4" stop-opacity="0"/></radialGradient></defs><rect width="${W}" height="${HH}" fill="${BG}"/><ellipse cx="1180" cy="${Math.round(HH*.24)}" rx="620" ry="${Math.round(HH*.28)}" fill="url(#bg2)"/><ellipse cx="260" cy="${Math.round(HH*.7)}" rx="520" ry="${Math.round(HH*.26)}" fill="url(#bg2)"/><rect x="50" y="50" width="${W-100}" height="${HH-100}" fill="url(#bg1)"/><rect x="36" y="36" width="${W-72}" height="${HH-72}" fill="none" stroke="#fff" stroke-width="2"/><path d="${rk.join('')}" stroke="#fff" stroke-width="1" opacity=".7"/>${T(74,96,fit(m.name,1050,36),36,{w:600})}${T(74,126,m.sub||(Z?t('Arquitectura de servicios. La flecha va de quien pide a quien responde.','Service architecture. Arrows go from who asks to who answers.'):(m.flow?t('Plano de arquitectura. La flecha sigue el recorrido','Architecture blueprint. Arrows follow the flow'):t('Plano de arquitectura. La flecha va de quien usa a lo que usa','Architecture blueprint. Arrows go from the user to what it uses'))+(m.sized?t('; el ancho indica cuánto código tiene.','; width shows how much code it holds.'):'.')),15,{o:.9})}${G.join('')}</svg>`}
