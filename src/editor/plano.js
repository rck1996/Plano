{
const $=i=>document.getElementById(i),KEY='plano-proto-1';
const EX=[`# Lanzar una versión

Guía para publicar una app sin saltarse pasos. Parte con [[idea]] y termina cuando la gente ya tiene la [[descarga]].

plano
persona idea "Pedido del usuario"
paso diseno "Diseñar la pantalla"
paso codigo "Programar"
decision pruebas "¿Pasa las pruebas?"
paso firma "Firmar el APK"
dato descarga "Descarga pública"
nota aviso "Avisar en el sitio"
idea -> diseno -> codigo -> pruebas
pruebas -> firma : sí
pruebas -> codigo : no
firma -> descarga
firma -> aviso
fin

## Antes de publicar

Si [[pruebas]] falla, se vuelve a [[codigo]]. Nadie llega a [[firma]] con errores conocidos.

- [x] Subir el número de versión
- [ ] Probar en teléfono y tablet
- [ ] Escribir las novedades

> Documento de muestra. Cámbialo sin miedo: puedes deshacer.
`,`# Plano por dentro

Plano guarda **un solo archivo de texto**. El [[interprete]] lo lee y separa el documento del diagrama.

plano
dato archivo "Archivo de texto"
paso interprete "Intérprete propio"
paso orden "Orden automático"
paso pagina "Página"
paso dibujo "Diagrama"
persona tu "Tú"
archivo -> interprete
interprete -> pagina
interprete -> orden
orden -> dibujo
pagina -> tu
dibujo -> tu
tu -> archivo : editas
fin

## La idea central

Cuando arrastras algo en el [[dibujo]], no se guarda aparte: se escribe la posición en el [[archivo]]. Por eso el texto y el dibujo no se separan.

También puedes citar piezas de otros documentos, como [[pruebas]].
`,`# Cambio de casa

Todo lo que hay que coordinar, en orden. Lo primero es fijar la [[fecha]].

plano
paso fecha "Fijar la fecha"
paso camion "Reservar camión"
paso cajas "Embalar"
decision fragil "¿Es frágil?"
paso auto "Llevar en auto"
paso carga "Subir al camión"
dato casa "Casa nueva"
fecha -> camion
fecha -> cajas
cajas -> fragil
fragil -> auto : sí
fragil -> carga : no
camion -> carga
auto -> casa
carga -> casa
fin

## Servicios

- [ ] Avisar a internet
- [ ] Leer los medidores
- [ ] Cambiar la dirección de envíos
`];
const ARQ=[`# Arquitectura de NEXUS OS

NEXUS OS organiza proyectos, tareas, notas y hábitos. Son dos apps independientes, [[app]] y [[desktop]], y cada una guarda sus datos en el equipo.

## Vista general

plano
paso md "MD.studio" @-130,0
info md : Editor web que puede enviar notas a la app
persona tu "Tú" @130,0
paso app "App Android" @-130,170
info app : Reúne tareas, notas, proyectos y hábitos en teléfono y tablet
paso desktop "App de escritorio" @130,170
info desktop : La misma idea en Windows, hecha en Rust
dato room "Base Room" @-130,310
info room : Base local que comparten todos los módulos
dato local "Datos locales" @130,310
dato drive "Google Drive" @0,490
info drive : Copia cifrada y opcional para pasar datos entre equipos
grupo "Móvil" : app, room
grupo "Windows" : desktop, local
detalle app : NEXUS OS en Android
md -> app : nota
tu -> app
tu -> desktop
app -> room
desktop -> local
room -> drive
local -> drive
fin

[[drive]] es opcional y recibe los datos cifrados. La sincronización entre equipos todavía está en validación.

## Un recorrido: enviar una nota

plano
paso escribir "Escribir en MD.studio"
paso compartir "Menú compartir de Android"
paso importar "Importar nota"
decision guardar "¿Guardar?"
dato copia "Copia en NEXUS OS"
nota descartar "No se guarda nada"
escribir -> compartir : título y texto
compartir -> importar
importar -> guardar
guardar -> copia : sí
guardar -> descartar
fin

La [[copia]] no queda enlazada con la nota original y las imágenes no viajan.

## Decisiones

### Los datos viven en el dispositivo

- **Decisión:** se puede usar sin cuenta y sin conexión.
- **Costo:** sincronizar equipos es más difícil.
- **Motivo y alternativas:** por completar.

## Riesgos y pendientes

- [ ] Validar la sincronización cifrada entre Android y escritorio
- [ ] Validar la recuperación de datos
- [ ] Publicar un instalador de escritorio

> Documento de muestra, resumido a partir de rck1996.com.
`,`# NEXUS OS en Android

Detalle de la app para teléfono y tablet. Kotlin, Jetpack Compose y Room, desde Android 9.

plano
paso ui "Interfaz Compose"
paso recibir "Importar nota"
paso modulos "Hoy, proyectos, notas y hábitos"
dato base "Base Room"
nota extras "Drive y Health Connect" @-108,480
ui -> modulos
modulos -> base
recibir -> base
modulos -> extras
grupo "Dentro de la app" : ui, recibir, modulos, base
fin

Todos los módulos comparten [[base]], por eso una tarea puede vincularse con una nota. [[extras]] son opcionales.

Vuelve a la vista general desde [[desktop]].
`];
const MAN=`# Manual de Plano

En Plano, el texto y el diagrama son el mismo archivo. Lo que cambias en uno aparece en el otro.

plano
paso crear "Crear piezas"
paso unir "Conectarlas"
paso citar "Citarlas en el texto"
paso revisar "Ordenar y revisar"
crear -> unir -> citar -> revisar
fin

Este manual también es un documento: practica aquí con [[crear]] o [[unir]] y luego usa deshacer.

## Empezar en un minuto

- Toca **Nuevo** y escribe un paso por línea. Plano arma el diagrama; si una línea termina en "?", será una decisión.
- También puedes partir de una plantilla o pedirle el documento a una IA.
- Toca una pieza para cambiarla y elige **Siguiente** para agregar otra ya conectada.
- Abre **Texto** para ver lo que se escribió y agregar tus párrafos.

En un computador, texto y documento se ven lado a lado.

## Editar el diagrama

- **Seleccionar:** toca una pieza. Toca el fondo o **Listo** para soltarla.
- **Mover:** en el teléfono, primero selecciónala y después arrástrala. Con mouse, arrástrala directo.
- **Conectar:** selecciona la pieza de origen, toca **Conectar** y luego la de destino.
- **Cambiar o borrar:** con la pieza seleccionada, usa el menú de tipo o **Borrar**. En el teléfono, desliza la barra hacia el lado.
- **Ordenar:** quita las posiciones manuales de todo el documento y acomoda las piezas.

Para borrar una sola flecha o cambiar su texto, edita su línea en **Texto**.

## Los cinco tipos de pieza

plano
persona quien "Persona: quién participa"
paso accion "Paso: acción o app"
decision duda "Decisión"
dato guardado "Dato: algo guardado"
nota extra "Nota: aclaración"
quien -> accion -> duda
duda -> guardado : sí
duda -> extra
fin

## Escribir un diagrama

Todo diagrama va entre \`plano\` y \`fin\`, cada uno solo en su línea:

\`\`\`
plano
persona cliente "Cliente"
paso pedido "Hacer pedido"
dato ventas "Ventas"
cliente -> pedido
pedido -> ventas : total
fin
\`\`\`

- \`paso pedido "Hacer pedido"\` crea una pieza: tipo, id y nombre visible.
- \`cliente -> pedido\` dibuja una flecha. Puedes encadenar: \`a -> b -> c\`.
- \`pedido -> ventas : total\` agrega un texto a la flecha.
- \`@120,80\` al final de una pieza es su posición. Se escribe sola al arrastrar.

El id no lleva espacios ni se repite en el documento. Usa ids cortos y no los cambies: el nombre visible sí lo puedes cambiar cuando quieras.

## Citar una pieza

Escribe \`[[pedido]]\` en cualquier párrafo y aparecerá su nombre. Al tocarlo, vas a la pieza, aunque esté en otro documento. Si el id existe en varios documentos, gana el que tienes abierto.

## Explicar y recorrer

- Selecciona una pieza y escribe **Qué hace** en una frase. En el texto queda como \`info pedido : Registra lo que pide el cliente\`.
- **Recorrer** muestra el diagrama pieza por pieza, con su explicación. Sirve para presentar o para entender algo ajeno.

## Ver el impacto de un cambio

- Selecciona una pieza y toca **Impacto**. Quedan destacadas las piezas a las que llega siguiendo las flechas.
- El número indica a cuántas flechas está cada una.
- **Hacia atrás** muestra el camino contrario: qué lleva hasta esa pieza.
- Toca otra pieza para comparar, o **Copiar para IA** para llevarte solo esa cadena.

Plano sigue las flechas tal como las dibujaste. Si falta una conexión, el impacto también queda incompleto.

## Construir con una IA

- Toca **Nuevo** y luego **Con IA**. Escribe qué quieres documentar y copia las instrucciones: ya explican a la IA cómo escribir en Plano.
- Pégalas en tu chat, con el código o las notas que hagan falta.
- Trae la respuesta de vuelta. Plano la revisa antes de crear nada y, si hay errores, te da un mensaje listo para que la IA los corrija.

Revisa siempre el contenido: Plano comprueba que esté bien escrito, no que sea verdad.

## Pasarle contexto a una IA

- **Copiar para IA**, sin nada seleccionado, copia el documento resumido: piezas, conexiones y texto, sin posiciones ni comillas.
- Con una pieza seleccionada, copia solo esa pieza, sus vecinas y las frases que la citan.
- Pega eso en el chat antes de tu pregunta. Si le falta contexto, agrega otra pieza en vez de todo el documento.

Los tokens que muestra Plano son una estimación.

## Blueprint

**Blueprint** convierte el primer diagrama del documento en una lámina de arquitectura: niveles, habitaciones numeradas, puertas y un cuadro de piezas. Puedes descargarla en SVG.

En un proyecto hay dos láminas. La de **servicios** muestra apps, servidores, bases de datos y servicios externos, y cómo se comunican. La de **código** muestra carpetas, archivos más usados, paquetes y ciclos.

## Mapa automático de un proyecto

Plano también puede leer tu código y mantener el mapa solo. Necesitas Node 18 o superior. En la carpeta del proyecto:

\`\`\`
npx github:rck1996/Plano instalar
\`\`\`

- Crea \`ARQUITECTURA.md\`, que puedes pegar aquí, la lámina \`.plano/blueprint.svg\` y \`.plano/index.html\`, que se abre con el diagrama listo.
- Con \`--github\` al final, también se actualiza en GitHub para todo tu equipo.
- Se actualiza en cada commit y conserva lo que escribas: nombres, explicaciones, decisiones y flechas con texto.
- Deja instrucciones en \`AGENTS.md\` y \`CLAUDE.md\` para que tu IA consulte el mapa antes de abrir archivos.
- \`node .plano/plano.mjs contexto "pregunta"\` entrega los archivos que importan y las líneas que conviene leer. También están \`impacto\` y \`camino\`.
- Cada lámina tiene su gemela para IA: \`.plano/ia.md\`, un texto corto con los mismos números. Si le dices a tu IA "cambia la caja 7", sabrá cuál es. \`node .plano/plano.mjs ia 7\` le muestra solo esa pieza.

Los servicios se detectan en el código y la configuración: Cloudflare, AWS, Azure, Docker, Terraform, bases de datos y otros. No usa IA. Lo que se crea a mano en un panel no aparece: agrégalo en la sección Servicios. Si borras o renombras una pieza, Plano lo respeta.

Usa el idioma del README, español o inglés. Con \`--lang en\` o \`--lang es\` eliges tú. Lee JavaScript, TypeScript, Python, Kotlin, Java, Go, Rust, SQL, Godot y Azure Data Factory. Todo corre en tu equipo.

En estos mapas la flecha va de quien usa a lo que usa, por eso **Impacto** parte mostrando quién usa la pieza.

## Grupos y niveles

\`\`\`
grupo "Tienda" : pedido, ventas
detalle pedido : Cómo se hace un pedido
\`\`\`

- \`grupo\` encierra piezas que viven juntas.
- \`detalle\` enlaza una pieza con otro documento, usando su título exacto. La pieza muestra un **+** y, al seleccionarla, el botón **Ver detalle**.

Las dos líneas van dentro del plano. Mira "Arquitectura de NEXUS OS" como ejemplo.

## Formato del texto

- \`# Título\`, \`## Sección\` y \`### Subsección\`
- \`**negrita**\` y \`*cursiva*\`
- \`- elemento\` para listas y \`- [ ] tarea\` para tareas marcables
- \`> texto\` para destacar
- \`[nombre](https://ejemplo.com)\` para enlaces

## Si aparece un aviso

Los avisos salen bajo el diagrama con el número de línea.

- **No entiendo:** revisa las comillas y el orden: tipo, id y nombre.
- **Falta crear:** una flecha, un grupo o un detalle usa un id que no está en ese plano.
- **Ya existe:** repetiste un id.
- **Falta "fin":** el plano no está cerrado.
- **No hay un documento llamado así:** el título en \`detalle\` no coincide.

## Guardar y respaldar

Plano guarda solo en este navegador. Si borras sus datos o cambias de equipo, no verás tus documentos.

- [ ] Abre **Texto**, copia todo y pégalo en un archivo \`.md\`
- [ ] Repite con cada documento importante

**Copiar SVG** copia el primer diagrama del documento, para pegarlo como archivo \`.svg\`.

## Atajos de teclado

- **Ctrl o Cmd + Z:** deshacer. Con **Shift**, rehacer.
- **Tab y Enter:** recorrer y seleccionar piezas.
- **Flechas:** mover la pieza enfocada.
- **Suprimir:** borrar la pieza enfocada.

Al cambiar de documento se reinicia el historial de deshacer.

## Límites del prototipo

Todavía no permite agregar imágenes propias o tablas, importar archivos ni sincronizar entre equipos.
`;
const EX_EN=[`# Shipping a release

A guide to publishing an app without skipping steps. It starts with an [[idea]] and ends when people have the [[download]].

plano
person idea "User request"
step design "Design the screen"
step code "Write the code"
decision tests "Do tests pass?"
step sign "Sign the APK"
data download "Public download"
note notice "Announce it on the site"
idea -> design -> code -> tests
tests -> sign : yes
tests -> code : no
sign -> download
sign -> notice
end

## Before publishing

If [[tests]] fail, go back to [[code]]. Nobody reaches [[sign]] with known errors.

- [x] Raise the version number
- [ ] Try it on a phone and a tablet
- [ ] Write the release notes

> Sample document. Change it freely: you can undo.
`,`# Inside Plano

Plano keeps **a single text file**. The [[parser]] reads it and separates the document from the diagram.

plano
data file "Text file"
step parser "Our own parser"
step order "Automatic layout"
step page "Page"
step drawing "Diagram"
person you "You"
file -> parser
parser -> page
parser -> order
order -> drawing
page -> you
drawing -> you
you -> file : edit
end

## The main idea

When you drag something in the [[drawing]], it is not saved elsewhere: its position is written to the [[file]]. That is why text and drawing never drift apart.
`];
const MAN_EN=`# Plano manual

In Plano, the text and the diagram are the same file. What you change in one shows up in the other.

plano
step create "Create pieces"
step join "Connect them"
step cite "Cite them in the text"
step review "Tidy and review"
create -> join -> cite -> review
end

This manual is a document too: practise here with [[create]] or [[join]], then undo.

## Start in one minute

- Tap **New** and write one step per line. Plano builds the diagram; a line ending in "?" becomes a decision.
- You can also start from a template or ask an AI for the document.
- Tap a piece to change it, and choose **Next** to add another one already connected.
- Open **Text** to see what was written and add your own paragraphs.

## Editing the diagram

- **Select:** tap a piece. Tap the background or **Done** to release it.
- **Move:** on a phone, select it first and then drag. With a mouse, drag it directly.
- **Connect:** select the first piece, tap **Connect**, then tap the second one.
- **Change or delete:** with the piece selected, use the type menu or **Delete**.
- **Tidy:** removes manual positions across the document and lays the pieces out again.

To delete a single arrow or change its text, edit its line in **Text**.

## Writing a diagram

Every diagram goes between \`plano\` and \`end\`, each alone on its line:

\`\`\`
plano
person customer "Customer"
step order "Place order"
data sales "Sales"
customer -> order
order -> sales : total
info order : Records what the customer asks for
group "Shop" : order, sales
end
\`\`\`

- There are five types: \`person\`, \`step\`, \`decision\`, \`data\` and \`note\`. Each takes an id and a visible name.
- \`a -> b : text\` draws an arrow. You can chain them: \`a -> b -> c\`.
- \`info\` says what a piece does, \`group\` encloses pieces that live together.
- \`detail order : How an order works\` links a piece to another document by its exact title.
- \`@120,80\` at the end of a piece is its position. It is written for you when you drag.

Ids have no spaces and are not repeated within a document. Keep them short and do not change them. The Spanish words (\`paso\`, \`dato\`, \`fin\`…) work too.

## Citing, touring and impact

- Write \`[[order]]\` in any paragraph and its name appears. Tapping it takes you to the piece.
- **Tour** goes through the diagram piece by piece, with each explanation.
- **Impact** highlights the pieces an arrow chain reaches. The number is how many arrows away each one is.

Plano follows the arrows as drawn. If a link is missing, the impact is incomplete too.

## Blueprint

**Blueprint** turns the first diagram of the document into an architecture sheet: levels, numbered rooms, doors and a schedule of pieces. You can download it as SVG.

A project has two sheets. The **services** one shows apps, servers, databases and external services, and how they talk. The **code** one shows folders, the most used files, packages and cycles.

## Working with an AI

- Tap **New**, then **With AI**. Say what to document and copy the instructions: they already teach the AI how to write in Plano.
- Bring the answer back. Plano checks it before creating anything and, if there are errors, gives you a message for the AI to fix them.
- **Copy for AI** copies the document in short form. With a piece selected, it copies only that piece and its neighbours.

Always review the content: Plano checks that it is well written, not that it is true. Token counts are estimates.

## Automatic map of a project

Plano can also read your code and keep the map itself. You need Node 18 or later. In the project folder:

\`\`\`
npx github:rck1996/Plano install
\`\`\`

- It creates \`ARCHITECTURE.md\`, \`.plano/blueprint.svg\` and \`.plano/index.html\`, which opens with the diagram ready.
- With \`--github\` at the end, it also updates on GitHub for your whole team.
- It updates on every commit and keeps what you write: names, explanations, decisions and labelled arrows.
- It leaves instructions in \`AGENTS.md\` and \`CLAUDE.md\` so your AI checks the map before opening files.
- \`node .plano/plano.mjs context "question"\` returns the files that matter and the lines worth reading. There are also \`impact\` and \`path\`.
- Every sheet has a twin for AI: \`.plano/ia.md\`, a short text with the same numbers. Tell your AI "change box 7" and it will know which one. \`node .plano/plano.mjs ai 7\` shows it only that piece.

Services are detected in the code and configuration: Cloudflare, AWS, Azure, Docker, Terraform, databases and more. It uses no AI. What is created by hand in a console does not appear: add it in the Services section. If you delete or rename a piece, Plano respects it.

It follows the language of the README, English or Spanish. Use \`--lang en\` or \`--lang es\` to choose. It reads JavaScript, TypeScript, Python, Kotlin, Java, Go, Rust, SQL, Godot and Azure Data Factory. Everything runs on your computer.

## Saving

Plano saves only in this browser. If you clear its data or change computers, you will not see your documents.

- [ ] Open **Text**, copy everything and paste it into an \`.md\` file

## Limits

It cannot yet add your own images or tables, import files or sync between computers.
`;
const KEY0='plano-lang',hasDocs=()=>{try{return!!localStorage.getItem('plano-proto-1')}catch{return false}};
const LG=window.PLANO_LANG||(()=>{const q=new URLSearchParams(location.search).get('lang');try{if(/^(es|en)$/.test(q||''))localStorage.setItem(KEY0,q);const l=q||localStorage.getItem(KEY0);if(/^(es|en)$/.test(l||''))return l}catch{}return hasDocs()||/^es/i.test(navigator.language||'')?'es':'en'})();
const Z=(es,en)=>LG==='en'?en:es,KW={paso:'step',decision:'decision',dato:'data',persona:'person',nota:'note'},WK=Object.fromEntries(Object.entries(KW).map(x=>[x[1],x[0]])),MANZ=Z(MAN,MAN_EN);
const GL=/^\s*(?:grupo|group)\s+"([^"]*)"\s*:\s*(.+?)\s*$/,IL=/^\s*info\s+(\S+)\s*:\s*(.*?)\s*$/,DL=/^\s*(?:detalle|detail)\s+(\S+)\s*:\s*(.+?)\s*$/;
const ID='[\\p{L}\\p{N}_-]+',
NL=new RegExp('^\\s*(paso|decisi[oó]n|dato|persona|nota|step|data|person|note)\\s+('+ID+')(?:\\s+"([^"]*)")?(?:\\s+@(-?\\d+),(-?\\d+))?\\s*$','u'),
EL=new RegExp('^\\s*('+ID+'(?:\\s*->\\s*'+ID+')+)(?:\\s*:\\s*(.+?))?\\s*$','u');
let docs,cur=0,sel=null,from=null,hist=[],pos=0,walk=null,imp=null,last={k:'',t:0},M,frozen=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const title=t=>(t.match(/^#\s+(.+)$/m)||[,Z('Sin título','Untitled')])[1];

/* Intérprete */
function parse(text){
  const L=text.split('\n'),out=[],nodes=new Map();let b=null,code=null;
  L.forEach((l,i)=>{
    if(b){
      if(/^\s*(fin|end|```)\s*$/.test(l)){b.end=i;b=null;return}
      if(!l.trim())return;
      if(b.en===undefined&&/^\s*(step|data|person|note|group|detail|arrows)\s/.test(l))b.en=true;else if(b.en===undefined&&/^\s*(paso|dato|persona|nota|grupo|detalle|flechas)\s/.test(l))b.en=false;
      if(/^\s*(flechas\s+usa|arrows\s+uses?)\s*$/.test(l)){b.dep=true;return}
      let m=l.match(NL);
      if(m){
        if(nodes.has(m[2])){b.err.push(Z(`Línea ${i+1}: “${m[2]}” ya existe.`,`Line ${i+1}: “${m[2]}” already exists.`));return}
        const n={id:m[2],kind:WK[m[1]]||m[1].replace('ó','o'),label:m[3]||m[2],line:i,b,at:m[4]!==undefined?[+m[4],+m[5]]:null};
        b.nodes.push(n);nodes.set(n.id,n);return}
      if(m=l.match(GL)){b.gr.push({t:m[1],ids:m[2].split(/[\s,]+/).filter(Boolean),line:i});return}
      if(m=l.match(IL)){b.inf.push({id:m[1],t:m[2],line:i});return}
      if(m=l.match(DL)){b.det.push({id:m[1],t:m[2],line:i});return}
      if(m=l.match(EL)){const ids=m[1].split('->').map(s=>s.trim());ids.slice(1).forEach((t,j)=>b.raw.push({a:ids[j],b:t,label:m[2]||'',line:i}));return}
      b.err.push(Z(`Línea ${i+1}: no entiendo “${l.trim().slice(0,40)}”.`,`Line ${i+1}: I do not understand “${l.trim().slice(0,40)}”.`));return}
    if(code){if(/^```/.test(l))code=null;else code.t.push(l);return}
    if(/^\s*(```)?plano\s*$/.test(l)){out.push(b={y:'plano',line:i,end:null,nodes:[],raw:[],gr:[],det:[],inf:[],err:[]});return}
    if(/^```/.test(l)){out.push(code={y:'code',t:[]});return}
    let m;
    if(m=l.match(/^!\[([^\]]*)\]\(([^)]+)\)\s*$/))out.push({y:'img',t:m[1],u:m[2]});
    else if(m=l.match(/^(#{1,3})\s+(.+)/))out.push({y:'h',n:m[1].length,t:m[2]});
    else if(m=l.match(/^\s*[-*]\s+(?:\[([ xX])\]\s*)?(.*)/)){const p=out[out.length-1],it={c:m[1],t:m[2],line:i};p&&p.y==='ul'?p.i.push(it):out.push({y:'ul',i:[it]})}
    else if(m=l.match(/^>\s?(.*)/))out.push({y:'q',t:m[1]});
    else if(!l.trim())out.push({y:'gap'});
    else{const p=out[out.length-1];p&&p.y==='p'?p.t+=' '+l:out.push({y:'p',t:l})}
  });
  const pl=out.filter(o=>o.y==='plano');
  for(const p of pl){
    if(p.end===null){p.err.push(Z('Falta “fin” para cerrar el plano.','Missing “end” to close the diagram.'));p.end=L.length}
    p.edges=p.raw.filter(e=>{const A=nodes.get(e.a),B=nodes.get(e.b),ok=A&&B&&A.b===p&&B.b===p;if(!ok)p.err.push(`${Z('Línea','Line')} ${e.line+1}: ${Z('falta crear','missing piece')} “${!A||A.b!==p?e.a:e.b}”.`);return ok});
    for(const q of p.gr)q.ids=q.ids.filter(i=>{const ok=nodes.get(i)?.b===p;if(!ok)p.err.push(`${Z('Línea','Line')} ${q.line+1}: ${Z('falta crear','missing piece')} “${i}”.`);return ok});
    for(const q of p.inf){const n=nodes.get(q.id);if(n?.b===p){n.info=q.t;n.il=q.line}else p.err.push(`${Z('Línea','Line')} ${q.line+1}: ${Z('falta crear','missing piece')} “${q.id}”.`)}
    for(const q of p.det){const n=nodes.get(q.id);if(n?.b===p)n.det=q.t;else p.err.push(`${Z('Línea','Line')} ${q.line+1}: ${Z('falta crear','missing piece')} “${q.id}”.`);if(!docs.some(d=>title(d)===q.t))p.err.push(Z(`Línea ${q.line+1}: no hay un documento llamado “${q.t}”.`,`Line ${q.line+1}: there is no document called “${q.t}”.`))}
    layout(p)}
  const de=pl.find(p=>p.en!==undefined)?.en??LG==='en';for(const p of pl)p.en=p.en??de;
  return{L,out,nodes,pl,en:de}
}

/* Orden automático por capas */
function wrap(s,n){const o=[];let c='';for(let w of s.split(/\s+/)){while(w.length>n){if(c){o.push(c);c=''}o.push(w.slice(0,n-1)+'-');w=w.slice(n-1)}if((c+' '+w).trim().length>n){o.push(c);c=w}else c=(c+' '+w).trim()}if(c)o.push(c);if(o.length>3){o.length=3;o[2]=o[2].slice(0,n-1)+'…'}return o}
function layout(p){
  const by=new Map(p.nodes.map(n=>[n.id,n])),kids=new Map(p.nodes.map(n=>[n.id,[]])),st={},topo=[];
  for(const n of p.nodes){const d=n.kind==='decision';n.tx=wrap(n.label,d?13:17);n.w=d?204:172;n.h=(d?74:36)+n.tx.length*20+(n.kind==='dato'?12:0);n.ly=0;n.pr=[]}
  for(const e of p.edges)kids.get(e.a).push(e.b);
  const go=i=>{st[i]=1;for(const k of [...kids.get(i)]){if(st[k]===1)continue;by.get(k).pr.push(i);if(!st[k])go(k)}st[i]=2;topo.unshift(i)};
  for(const n of p.nodes)if(!st[n.id])go(n.id);
  for(const i of topo){const n=by.get(i);n.ly=n.pr.reduce((m,q)=>Math.max(m,by.get(q).ly+1),0)}
  const R=[];for(const n of p.nodes)(R[n.ly]=R[n.ly]||[]).push(n);
  let y=0;R.forEach((r,k)=>{
    if(k){const c=n=>n.pr.length?n.pr.reduce((s,q)=>s+by.get(q).ax,0)/n.pr.length:0;r.sort((a,b)=>c(a)-c(b))}
    const W=r.reduce((s,n)=>s+n.w,0)+44*(r.length-1),H=Math.max(...r.map(n=>n.h));let x=-W/2;
    for(const n of r){n.ax=Math.round(x+n.w/2);n.ay=Math.round(y+H/2);x+=n.w+44}
    y+=H+78});
  for(const n of p.nodes)[n.x,n.y]=n.at||[n.ax,n.ay];
}

/* Dibujo */
function route(p,e,k){
  const N=p.nodes,a=N.find(n=>n.id===e.a),b=N.find(n=>n.id===e.b),
  hit=(x1,y1,x2,y2)=>N.filter(n=>n!==a&&n!==b&&Math.max(x1,x2)>n.x-n.w/2-5&&Math.min(x1,x2)<n.x+n.w/2+5&&Math.max(y1,y2)>n.y-n.h/2-5&&Math.min(y1,y2)<n.y+n.h/2+5).length;
  const ab=a.y+a.h/2,bt=b.y-b.h/2;
  if(a!==b&&bt>ab+14){
    const my=Math.max(ab+6,bt-46);
    if(!hit(a.x,ab,a.x,my)&&!hit(a.x,my,b.x,my)&&!hit(b.x,my,b.x,bt))return{d:`M${a.x} ${ab}V${my}H${b.x}V${bt}`,end:[b.x,bt,'d'],lx:b.x,ly:a.x===b.x?(ab+bt)/2-4:bt-27}}
  if(a!==b&&Math.abs(a.y-b.y)<(a.h+b.h)/2&&Math.abs(a.x-b.x)>(a.w+b.w)/2+16){
    const s=b.x>a.x?1:-1,x1=a.x+s*a.w/2,x2=b.x-s*b.w/2,m=(x1+x2)/2;
    if(!hit(x1,a.y,x2,b.y))return{d:`M${x1} ${a.y}H${m}V${b.y}H${x2}`,end:[x2,b.y,s>0?'r':'l'],lx:m,ly:(a.y+b.y)/2}}
  const lo=Math.min(a.y,b.y),hi=Math.max(a.y,b.y),
  mk=s=>{let q=s*Math.max(...N.filter(n=>n===a||n===b||(n.y+n.h/2>lo&&n.y-n.h/2<hi)).map(n=>s*n.x+n.w/2));q+=s*(28+(k%3)*12);const x1=a.x+s*a.w/2,x2=b.x+s*b.w/2;const y2=a===b?b.y+16:b.y;return{c:hit(x1,a.y,q,a.y)+hit(x2,y2,q,y2)+(s<0?.5:0)+Math.abs(q)/5000,d:`M${x1} ${a.y}H${q}V${y2}H${x2}`,end:[x2,y2,s>0?'l':'r'],lx:q,ly:(a.y+y2)/2}},
  r=mk(1),l=mk(-1);return r.c<=l.c?r:l}
const late=i=>imp?!imp.d.has(i):walk&&walk.set.has(i)&&walk.ids.indexOf(i)>walk.i;
function edges(p){return p.edges.map((e,k)=>{
  const r=route(p,e,k),nt=[e.a,e.b].some(i=>p.nodes.find(n=>n.id===i).kind==='nota'),[x,y,d]=r.end,w=e.label.length*7.6+12;
  p.ex.push([r.lx-w/2,r.ly],[r.lx+w/2,r.ly]);
  const tri={d:`${x},${y} ${x-5},${y-10} ${x+5},${y-10}`,r:`${x},${y} ${x-10},${y-5} ${x-10},${y+5}`,l:`${x},${y} ${x+10},${y-5} ${x+10},${y+5}`}[d];
  return`<g opacity="${late(e.a)||late(e.b)?.13:1}"><path d="${r.d}" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"${nt?' stroke-dasharray="5 5"':''}/>`+(nt?'':`<polygon points="${tri}" fill="var(--ink)"/>`)+(e.label?`<rect x="${r.lx-w/2}" y="${r.ly-11}" width="${w}" height="22" fill="var(--bg)"/><text x="${r.lx}" y="${r.ly+5}" text-anchor="middle" font-size="14" fill="var(--ac)">${esc(e.label)}</text>`:'')+'</g>'}).join('')}
function shape(n){
  const w=n.w/2,h=n.h/2,on=sel===n.id||from===n.id,s=`class="s" stroke="${on?'var(--ac)':'var(--ink)'}" stroke-width="${on?3:1.5}"`;
  const f={paso:'var(--card)',decision:'var(--ac)',dato:'var(--soft)',persona:'var(--ink)',nota:'var(--bg)'}[n.kind],t={decision:'var(--on)',persona:'var(--bg)'}[n.kind]||'var(--ink)';
  const pl=n.det?`<g transform="translate(${w-13} ${h-13})"><rect x="-9" y="-9" width="18" height="18" fill="var(--ac)"/><path d="M-5 0H5M0 -5V5" stroke="var(--on)" stroke-width="2"/></g>`:'';
  const g={paso:`<rect x="${-w}" y="${-h}" width="${n.w}" height="${n.h}" fill="${f}" ${s}/>`,
    decision:`<polygon points="0,${-h} ${w},0 0,${h} ${-w},0" fill="${f}" ${s}/>`,
    dato:`<path d="M${-w} ${-h+8}V${h-8}A${w} 8 0 0 0 ${w} ${h-8}V${-h+8}A${w} 8 0 0 0 ${-w} ${-h+8}A${w} 8 0 0 0 ${w} ${-h+8}" fill="${f}" ${s}/>`,
    persona:`<rect x="${-w}" y="${-h}" width="${n.w}" height="${n.h}" rx="${Math.min(h,30)}" fill="${f}" ${s}/>`,
    nota:`<path d="M${-w} ${-h}H${w-16}L${w} ${-h+16}V${h}H${-w}ZM${w-16} ${-h}V${-h+16}H${w}" fill="${f}" ${s} stroke-dasharray="5 4"/>`}[n.kind];
  const di=imp&&imp.d.get(n.id),bd=di?`<circle cx="${-w+(n.kind==='decision'?46:4)}" cy="${-h+(n.kind==='decision'?22:4)}" r="13" fill="var(--ac)" stroke="var(--bg)" stroke-width="2"/><text x="${-w+(n.kind==='decision'?46:4)}" y="${-h+(n.kind==='decision'?27:9)}" text-anchor="middle" font-size="14" font-weight="600" fill="var(--on)">${di}</text>`:'';
  const y0=-(n.tx.length-1)*10+5+(n.kind==='dato'?5:0);
  return g+pl+bd+n.tx.map((l,i)=>`<text x="0" y="${y0+i*20}" text-anchor="middle" font-size="15.5" font-weight="500" fill="${t}">${esc(l)}</text>`).join('')}
function groups(p){return p.gr.filter(q=>q.ids.length).map(q=>{
  const N=p.nodes.filter(n=>q.ids.includes(n.id)),x=Math.min(...N.map(n=>n.x-n.w/2))-14,y=Math.min(...N.map(n=>n.y-n.h/2))-14,X=Math.max(...N.map(n=>n.x+n.w/2))+14,Y=Math.max(...N.map(n=>n.y+n.h/2))+34;
  p.ex.push([x,y],[X,Y]);
  return`<rect x="${x}" y="${y}" width="${X-x}" height="${Y-y}" fill="var(--soft)" fill-opacity=".45" stroke="var(--ac)" stroke-dasharray="7 5"/><text x="${x+12}" y="${Y-11}" font-size="14" font-weight="600" fill="var(--ac)">${esc(q.t)}</text>`}).join('')}
function svg(p,k,W){
  p.ex=[];const gs=groups(p),es=edges(p);
  const xs=p.nodes.flatMap(n=>[n.x-n.w/2,n.x+n.w/2]).concat(p.ex.map(q=>q[0])),ys=p.nodes.flatMap(n=>[n.y-n.h/2,n.y+n.h/2]).concat(p.ex.map(q=>q[1]));
  const x=Math.min(...xs)-24,y=Math.min(...ys)-28,w=Math.max(...xs)+24-x,h=Math.max(...ys)+28-y,z=Math.max(.72,Math.min(1.08,W/w));
  return`<svg xmlns="http://www.w3.org/2000/svg" data-p="${k}" viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w*z)}" height="${Math.round(h*z)}" font-family="DM Sans, sans-serif"><g class="gs">${gs}</g><g class="es">${es}</g>${p.nodes.map(n=>`<g opacity="${late(n.id)?.22:1}" class="n${sel===n.id?' sel':''}" data-id="${esc(n.id)}" tabindex="0" role="button" aria-label="${esc(Z(n.kind,KW[n.kind])+': '+n.label)}" transform="translate(${n.x} ${n.y})">${shape(n)}</g>`).join('')}</svg>`}

/* Página */
function look(id){const n=M.nodes.get(id);if(n)return{n,d:cur};for(let i=0;i<docs.length;i++)if(i!==cur){const m=parse(docs[i]).nodes.get(id);if(m)return{n:m,d:i}}}
function inl(t){return t.split(/(`[^`]+`)/).map(x=>/^`.+`$/.test(x)?`<code>${esc(x.slice(1,-1))}</code>`:rich(x)).join('')}
function rich(t){return esc(t).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>')
  .replace(/\[\[(.+?)\]\]/g,(_,i)=>{const r=look(i.trim());return r?`<button class="ref${sel===r.n.id?' on':''}" data-ref="${esc(r.n.id)}" data-d="${r.d}">${esc(r.n.label)}</button>`:`<span class="miss" title="${Z('Esta pieza no existe','This piece does not exist')}">${i}</span>`})
  .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,'<a href="$2">$1</a>')}
function sheet(f='blueprint.svg'){f=f.split('/').pop();if(cur===0&&window.PLANO_BP)return window.PLANO_BP[f]||window.PLANO_BP['blueprint.svg'];const p=f==='codigo.svg'?M.pl.find(q=>q.dep)||M.pl[0]:M.pl[0];if(!p?.nodes.length)return'';const E=new Map();for(const e of p.edges)E.set(e.a+'>'+e.b,{a:e.a,b:e.b,w:1,t:e.label});
  const u=new Map();p.edges.forEach(e=>u.set(e.b,(u.get(e.b)||0)+1));const todo=(docs[cur].match(/^\s*[-*] \[ \]/gm)||[]).length,no=p.nodes.filter(n=>!n.info).length;
  return blueprint({name:title(docs[cur]),flow:!p.dep,rooms:p.nodes.map(n=>({id:n.id,label:n.label,kind:n.kind,info:n.info||''})),edges:[...E.values()],
    notes:[...(no?[M.en?`${no} ${no===1?'piece has':'pieces have'} no explanation yet.`:`${no===1?'Falta explicar 1 pieza':`Faltan explicar ${no} piezas`}.`]:[]),...(todo?[M.en?`${todo} open ${todo===1?'task':'tasks'} in the document.`:`${todo} ${todo===1?'tarea pendiente':'tareas pendientes'} en el documento.`]:[])],
    stat:M.en?`${p.nodes.length} pieces, ${E.size} links`:`${p.nodes.length} piezas, ${E.size} conexiones`},M.en)}
function page(){
  const P=$('page'),sl=[...P.querySelectorAll('figure:not(.bp)')].map(f=>f.scrollLeft),fo=document.activeElement?.dataset?.id;let k=0;
  const cs=getComputedStyle(P),W=P.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-2;
  P.innerHTML=M.out.map(o=>o.y==='h'?`<h${o.n}>${inl(o.t)}</h${o.n}>`:o.y==='p'?`<p>${inl(o.t)}</p>`:o.y==='q'?`<blockquote>${inl(o.t)}</blockquote>`:o.y==='code'?`<pre><code>${esc(o.t.join('\n'))}</code></pre>`:o.y==='ul'?`<ul>${o.i.map(i=>i.c===undefined?`<li>${inl(i.t)}</li>`:`<li class="t"><label><input type="checkbox" data-line="${i.line}"${i.c===' '?'':' checked'}><span>${inl(i.t)}</span></label></li>`).join('')}</ul>`:o.y==='img'?(/(blueprint|codigo)\.svg$/.test(o.u)&&M.pl[0]?.nodes.length?`<figure class="bp"><button data-bp="${esc(o.u)}" aria-label="${Z('Abrir el blueprint','Open the blueprint')}">${sheet(o.u)}</button></figure>`:/^https:/.test(o.u)?`<p><a href="${esc(o.u)}">${esc(o.t||o.u)}</a></p>`:`<p>${esc(o.t||o.u)}</p>`):o.y==='plano'?`<figure>${o.nodes.length?svg(o,k++,W):(k++,'<p style="padding:24px;margin:0">'+Z('Plano vacío. Añade una pieza abajo.','Empty diagram. Add a piece below.')+'</p>')}</figure>${o.err.length?`<p class="err">${o.err.map(esc).join('<br>')}</p>`:''}`:'').join('');
  P.querySelectorAll('figure:not(.bp)').forEach((f,i)=>f.scrollLeft=sl[i]??(f.scrollWidth-f.clientWidth)/2);
  if(fo)[...P.querySelectorAll('.n')].find(n=>n.dataset.id===fo)?.focus({preventScroll:true})}
function color(){
  const n=sel&&M.nodes.get(sel);let b=false;
  $('hl').innerHTML=M.L.map((l,i)=>{let h=esc(l);
    if(/^\s*((```)?plano|fin|end|flechas usa|arrows uses?)\s*$/.test(l)||(b&&/^\s*```\s*$/.test(l))){b=/plano|flechas|arrows/.test(l);h=`<span class="k">${h}</span>`}
    else if(b)h=h.replace(/^(\s*)(paso|decisi[oó]n|dato|persona|nota|grupo|detalle|info|step|data|person|note|group|detail)(?=\s)/,'$1<span class="k">$2</span>').replace(/-&#62;/g,'<span class="k">-&#62;</span>').replace(/(@-?\d+,-?\d+)\s*$/,'<span class="d">$1</span>');
    else h=h.replace(/^(#{1,3} .*)$/,'<span class="k">$1</span>').replace(/(\[\[.+?\]\])/g,'<span class="k">$1</span>');
    return n&&n.line===i?`<span class="on">${h}</span>`:h}).join('\n')+'\n'}
function bar(){
  const n=sel&&M.nodes.get(sel);const x=!!walk||!!imp;$('wk').hidden=!walk;$('im').hidden=!imp;$('add').hidden=!!n||x;$('ins').hidden=$('inf').hidden=!n||x;$('msg').classList.toggle('big',x);if(imp){const dp=M.nodes.get(imp.id).b.dep;$('i-f').textContent=dp?Z('Qué usa','What it uses'):Z('Hacia adelante','Forward');$('i-b').textContent=dp?Z('Quién la usa','Who uses it'):Z('Hacia atrás','Backward');$('i-f').setAttribute('aria-pressed',imp.dir>0);$('i-b').setAttribute('aria-pressed',imp.dir<0)}
  if(n){if(document.activeElement!==$('name'))$('name').value=n.label;if(document.activeElement!==$('inf'))$('inf').value=n.info||'';$('kind').value=n.kind;$('deep').hidden=!n.det}
  $('link').setAttribute('aria-pressed',!!from);$('undo').disabled=pos<1;$('redo').disabled=pos>=hist.length-1;
  $('msg').textContent=imp&&n?tell():walk&&n?`${walk.i+1} ${Z('de','of')} ${walk.ids.length}. ${n.label}: ${n.info||cites(n.id)[0]||Z('todavía no tiene explicación.','not explained yet.')}`:from?Z('Toca la pieza de destino.','Tap the piece it goes to.'):n?Z('Arrastra la pieza o cambia su nombre: el texto se actualiza.','Drag the piece or change its name: the text updates.'):Z('Toca una pieza para editarla. ','Tap a piece to edit it. ')+(window.PLANO_DOCS?Z('Copia generada: para cambios que duren, edita ','Generated copy: for lasting changes, edit ')+(window.PLANO_DOC||'ARQUITECTURA.md')+'.':Z('Prototipo con ejemplos; se guarda en este navegador.','Saved only in this browser.'))}
function draw(){
  M=parse(docs[cur]);if(sel&&!M.nodes.has(sel))sel=from=walk=imp=null;if(imp)imp.d=reach(imp.id,imp.dir);
  if($('ta').value!==docs[cur])$('ta').value=docs[cur];
  $('docs').innerHTML=docs.map((d,i)=>`<option value="${i}"${i===cur?' selected':''}>${esc(title(d))}</option>`).join('');
  color();page();bar()}
function save(){if(window.PLANO_DOCS)return;try{localStorage.setItem(KEY,JSON.stringify({docs,cur,v:7}))}catch{}}
function set(t,k=''){
  if(t===docs[cur])return;const now=Date.now();docs[cur]=t;
  if(k&&k===last.k&&now-last.t<900&&pos===hist.length-1&&pos>0)hist[pos]=t;else{hist=hist.slice(0,pos+1);hist.push(t);if(hist.length>200)hist.shift();pos=hist.length-1}
  last={k,t:now};draw();save()}
function open(i){cur=i;sel=from=walk=imp=null;hist=[docs[i]];pos=0;draw();save();$('page').parentNode.scrollTop=0}
function step(d){if(hist[pos+d]===undefined)return;pos+=d;docs[cur]=hist[pos];last.k='';draw();save()}

/* Cambios del diagrama escritos en el texto */
const row=n=>`${n.b?.en??M.en?KW[n.kind]:n.kind} ${n.id} "${n.label.replace(/["\n]/g,'')}"${n.at?` @${n.at[0]},${n.at[1]}`:''}`;
function edit(id,o,k){const n={...M.nodes.get(id),...o},L=[...M.L];L[n.line]=row(n);set(L.join('\n'),k)}
function add(kind,after){
  const L=[...M.L];let p=after?M.nodes.get(after).b:M.pl[M.pl.length-1],i=1;const en=p?p.en:M.en,kn=en?KW[kind]:kind;while(look(kn+i))i++;
  const id=kn+i,n={kind,id,b:{en},label:(en?{paso:'New step',decision:'Yes or no?',dato:'New data',persona:'Person',nota:'Note'}:{paso:'Nuevo paso',decision:'¿Sí o no?',dato:'Nuevo dato',persona:'Persona',nota:'Nota'})[kind]};
  if(!p)L.push('','plano',row(n),en?'end':'fin','');
  else{const at=p.nodes.length?p.nodes[p.nodes.length-1].line+1:p.line+1;const E=p.end;if(after)L.splice(E,0,`${after} -> ${id}`);L.splice(at,0,row(n))}
  sel=id;from=null;set(L.join('\n'));$('name').value=n.label;
  if(matchMedia('(pointer:fine)').matches)$('name').select();
  seen(id)}
function seen(id){[...document.querySelectorAll('.n')].find(n=>n.dataset.id===id)?.scrollIntoView({block:'center',inline:'center'})}
function del(id){const p=M.nodes.get(id).b,L=[];M.L.forEach((l,i)=>{
  if(i===M.nodes.get(id).line)return;
  if(i>p.line&&i<p.end){const q=l.match(GL),d=l.match(DL)||l.match(IL);if(d&&d[1]===id)return;if(q){const k=q[2].split(/[\s,]+/).filter(x=>x&&x!==id);if(k.length)L.push(`${p.en?'group':'grupo'} "${q[1]}" : ${k.join(', ')}`);return}}
  const m=i>p.line&&i<p.end&&!NL.test(l)&&l.match(EL);if(!m)return L.push(l);
  const ids=m[1].split('->').map(s=>s.trim());if(!ids.includes(id))return L.push(l);
  let g=[];for(const x of[...ids,id]){if(x===id){if(g.length>1)L.push(g.join(' -> ')+(m[2]?' : '+m[2]:''));g=[]}else g.push(x)}});
  sel=from=null;set(L.join('\n'))}
function pick(id){
  if(imp){imp.id=sel=id;return draw()}
  if(walk){walk.i=walk.ids.indexOf(id);return go(0)}
  if(from){const a=M.nodes.get(from),b=M.nodes.get(id);
    if(from===id||a.b!==b.b){from=null;return draw()}
    const L=[...M.L];if(!a.b.edges.some(e=>e.a===from&&e.b===id))L.splice(a.b.end,0,`${from} -> ${id}`);sel=from;from=null;const t=L.join('\n');return t===docs[cur]?draw():set(t)}
  sel=id;document.activeElement===$('name')&&$('name').blur();draw()}

/* Recorrido y contexto para IA */
const plain=t=>t.replace(/\[\[(.+?)\]\]/g,(_,i)=>look(i.trim())?.n.label||i).replace(/[*`]/g,'');
function said(m,id){return m.out.flatMap(o=>o.y==='p'||o.y==='q'?[o.t]:o.y==='ul'?o.i.map(i=>i.t):[]).flatMap(t=>t.split(/(?<=[.!?])\s+/)).filter(t=>t.includes(`[[${id}]]`))}
const cites=id=>said(M,id).map(plain);
function go(d){walk.i=Math.max(0,Math.min(walk.ids.length-1,walk.i+d));sel=walk.ids[walk.i];from=null;draw();$('w-b').disabled=!walk.i;$('w-n').disabled=walk.i===walk.ids.length-1;seen(sel)}
function ctx(id){
  const one=n=>`${n.id}: ${n.label}${n.kind==='paso'?'':` [${Z(n.kind,KW[n.kind])}]`}${n.info?' = '+n.info:''}${n.det?` (${Z('detalle','detail')}: ${n.det})`:''}`,ed=e=>`${e.a}>${e.b}${e.label?` (${e.label})`:''}`,h=`# ${title(docs[cur])}\n(a>b: a ${M.pl[0]?.dep?Z('usa','uses'):Z('conecta con','leads to')} b)`;
  if(id){const p=M.nodes.get(id).b,E=p.edges.filter(e=>e.a===id||e.b===id),v=[...new Set(E.flatMap(e=>[e.a,e.b]))].filter(x=>x!==id),G=p.gr.filter(q=>q.ids.includes(id));
    return[h,one(M.nodes.get(id)),...v.map(x=>one(M.nodes.get(x))),E.length?Z('flujo: ','flow: ')+E.map(ed).join('; '):'',...G.map(q=>Z('grupo: ','group: ')+q.t),...said(M,id).map(t=>'- '+t.replace(/[*`]/g,''))].filter(Boolean).join('\n')}
  return[h,...M.out.map(o=>o.y==='h'?(o.n===1?'':'#'.repeat(o.n)+' '+o.t):o.y==='p'||o.y==='q'?o.t.replace(/\*\*/g,''):o.y==='ul'?o.i.filter(i=>!/x/i.test(i.c||'')).map(i=>(i.c===' '?Z('pendiente: ','to do: '):'- ')+i.t.replace(/\*\*/g,'')).join('\n'):o.y==='code'?o.t.join('\n'):o.y==='plano'?[...o.nodes.map(one),o.edges.length?Z('flujo: ','flow: ')+o.edges.map(ed).join('; '):'',...o.gr.map(q=>`${Z('grupo','group')} ${q.t}: ${q.ids.join(', ')}`)].filter(Boolean).join('\n'):'')].filter(Boolean).join('\n')}
function reach(id,dir){const d=new Map([[id,0]]),q=[id],E=M.nodes.get(id).b.edges;while(q.length){const a=q.shift();for(const e of E){const[x,y]=dir>0?[e.a,e.b]:[e.b,e.a];if(x===a&&!d.has(y)){d.set(y,d.get(a)+1);q.push(y)}}}return d}
function tell(){const n=M.nodes.get(imp.id),dep=n.b.dep,af=dep?imp.dir<0:imp.dir>0,L=[...imp.d].slice(1).map(([i,d])=>`${M.nodes.get(i).label} (${d})`),c=cites(imp.id).length;
  const c2=c&&af;if(LG==='en')return(L.length?af?`If “${n.label}” changes, check: ${L.join(', ')}.`:dep?`“${n.label}” uses: ${L.join(', ')}.`:`“${n.label}” is reached from: ${L.join(', ')}.`:dep?(af?`No drawn piece uses “${n.label}”.`:`“${n.label}” uses no other drawn piece.`):imp.dir>0?`“${n.label}” is an end: no arrow leaves it.`:`“${n.label}” is a start: no arrow reaches it.`)+(c2?` It is also mentioned in ${c} ${c===1?'sentence':'sentences'}.`:'');
  return(L.length?af?`Si cambia “${n.label}”, revisa: ${L.join(', ')}.`:dep?`“${n.label}” usa: ${L.join(', ')}.`:`A “${n.label}” se llega desde: ${L.join(', ')}.`:dep?(af?`Ninguna pieza dibujada usa “${n.label}”.`:`“${n.label}” no usa otras piezas dibujadas.`):imp.dir>0?`“${n.label}” es un final: ninguna flecha sale hacia otra pieza.`:`“${n.label}” es un inicio: ninguna flecha llega aquí.`)+(c&&af?` También se nombra en ${c} ${c===1?'frase':'frases'} del texto.`:'')}
function chain(){const p=M.nodes.get(imp.id).b,E=p.edges.filter(e=>imp.d.has(e.a)&&imp.d.has(e.b));
  return[`# ${title(docs[cur])}`,`(a>b: a ${p.dep?Z('usa','uses'):Z('conecta con','leads to')} b)`,`${(p.dep?imp.dir<0:imp.dir>0)?Z('alcance de cambiar','reach of changing'):p.dep?Z('usa','uses'):Z('origen de','origin of')}: ${imp.id}`,...[...imp.d].map(([i,d])=>{const n=M.nodes.get(i);return`${d} ${i}: ${n.label}${n.info?' = '+n.info:''}`}),E.length?Z('flujo: ','flow: ')+E.map(e=>`${e.a}>${e.b}${e.label?` (${e.label})`:''}`).join('; '):'',...said(M,imp.id).map(t=>'- '+t.replace(/[*`]/g,''))].filter(Boolean).join('\n')}
const tok=t=>Math.max(1,Math.round(t.length/40)*10);
async function forAI(id){const t=imp?chain():!id&&cur===0&&window.PLANO_IA||ctx(id);try{await navigator.clipboard.writeText(t);$('msg').textContent=Z(`Copiado: unos ${tok(t)} tokens, contra ${tok(docs[cur])} del texto completo (estimación).`,`Copied: about ${tok(t)} tokens, against ${tok(docs[cur])} for the full text (estimate).`)}catch{$('msg').textContent=Z('El navegador no permitió copiar.','The browser did not allow copying.')}}
function info(id,t){const n=M.nodes.get(id),L=[...M.L];t=t.replace(/\n/g,' ').trimStart();if(n.il!==undefined)L.splice(n.il,1,...(t?[`info ${id} : ${t}`]:[]));else if(t)L.splice(n.line+1,0,`info ${id} : ${t}`);set(L.join('\n'),'i'+id)}

let g=null;const P=$('page');
P.addEventListener('pointerdown',e=>{const n=e.target.closest?.('.n');if(!n||e.button)return;
  const s=n.ownerSVGElement,id=n.dataset.id,m=M.nodes.get(id);g={s,n,id,m,p:M.pl[+s.dataset.p],x:e.clientX,y:e.clientY,ox:m.x,oy:m.y,k:s.viewBox.baseVal.width/s.getBoundingClientRect().width,can:!from&&!walk&&!imp&&(e.pointerType==='mouse'||sel===id),mv:false,pid:e.pointerId}});
addEventListener('pointermove',e=>{if(!g||!g.can||e.pointerId!==g.pid)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;
  if(!g.mv&&Math.hypot(dx,dy)<5)return;if(!g.mv){g.mv=true;try{g.s.setPointerCapture(g.pid)}catch{}}
  g.m.x=Math.round((g.ox+dx*g.k)/4)*4;g.m.y=Math.round((g.oy+dy*g.k)/4)*4;
  g.n.setAttribute('transform',`translate(${g.m.x} ${g.m.y})`);g.p.ex=[];g.s.querySelector('.gs').innerHTML=groups(g.p);g.s.querySelector('.es').innerHTML=edges(g.p)});
let skip=false;
addEventListener('pointerup',()=>{const q=g;g=null;if(q&&q.mv){skip=true;setTimeout(()=>skip=false,0);sel=q.id;edit(q.id,{at:[q.m.x,q.m.y]})}});
addEventListener('pointercancel',()=>{if(g&&g.mv)draw();g=null});
P.addEventListener('click',e=>{if(skip)return;const n=e.target.closest('.n');if(n)return pick(n.dataset.id);
  const r=e.target.closest('.ref');if(r){const id=r.dataset.ref;if(+r.dataset.d!==cur)open(+r.dataset.d);sel=id;from=null;draw();return seen(id)}
  if(e.target.closest('figure')&&(sel||from)&&!walk&&!imp){sel=from=null;draw()}});
P.addEventListener('change',e=>{const i=e.target.dataset.line;if(i===undefined)return;const L=[...M.L];L[i]=L[i].replace(/\[[ xX]\]/,e.target.checked?'[x]':'[ ]');set(L.join('\n'))});
P.addEventListener('keydown',e=>{const n=e.target.closest('.n');if(!n)return;const id=n.dataset.id,m=M.nodes.get(id),a={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[e.key];
  if(a){e.preventDefault();sel=id;edit(id,{at:[m.x+a[0],m.y+a[1]]},'m'+id)}else if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(id)}else if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();del(id)}else if(e.key==='Escape'){sel=from=null;draw()}});
$('ta').addEventListener('input',e=>set(e.target.value,'t'));
$('name').addEventListener('input',e=>sel&&edit(sel,{label:e.target.value.replace(/["\n]/g,'')||sel},'n'+sel));
$('name').addEventListener('keydown',e=>e.key==='Enter'&&e.target.blur());
$('inf').addEventListener('input',e=>sel&&info(sel,e.target.value));$('inf').addEventListener('keydown',e=>e.key==='Enter'&&e.target.blur());
$('ai').onclick=()=>forAI();$('ai1').onclick=()=>forAI(sel);
$('tour').onclick=()=>{const ids=M.pl.flatMap(p=>[...p.nodes].sort((a,b)=>a.y-b.y||a.x-b.x).map(n=>n.id));if(!ids.length)return $('msg').textContent=Z('No hay piezas que recorrer.','There are no pieces to tour.');walk={ids,set:new Set(ids),i:0};go(0)};
$('w-n').onclick=()=>go(1);$('w-b').onclick=()=>go(-1);$('w-x').onclick=()=>{walk=sel=null;draw()};
$('imp').onclick=()=>{imp={id:sel,dir:M.nodes.get(sel).b.dep?-1:1,d:new Map()};from=null;draw()};$('i-f').onclick=()=>{imp.dir=1;draw()};$('i-b').onclick=()=>{imp.dir=-1;draw()};$('i-c').onclick=()=>forAI();$('i-x').onclick=()=>{imp=null;draw()};
$('kind').addEventListener('change',e=>edit(sel,{kind:e.target.value}));
$('deep').onclick=()=>{const i=docs.findIndex(d=>title(d)===M.nodes.get(sel).det);if(i>=0)open(i)};$('next').onclick=()=>add('paso',sel);$('del').onclick=()=>del(sel);$('close').onclick=()=>{sel=from=null;draw()};
$('link').onclick=()=>{from=from?null:sel;draw()};
$('add').addEventListener('click',e=>e.target.dataset.add&&add(e.target.dataset.add));
$('tidy').onclick=()=>{const L=[...M.L];for(const n of M.nodes.values())L[n.line]=row({...n,at:null});set(L.join('\n'));$('msg').textContent=Z('Piezas ordenadas. Puedes deshacer.','Pieces tidied. You can undo.')};
$('svg').onclick=async()=>{const s=P.querySelector('svg');if(!s)return $('msg').textContent=Z('No hay ningún plano que copiar.','There is no diagram to copy.');
  const b=document.createElement('i');document.body.append(b);let t=s.outerHTML.replace(/var\((--\w+)\)/g,(_,v)=>{b.style.color=`var(${v})`;return getComputedStyle(b).color});b.remove();
  try{await navigator.clipboard.writeText(t);$('msg').textContent=Z('SVG copiado.','SVG copied.')}catch{$('msg').textContent=Z('El navegador no permitió copiar.','The browser did not allow copying.')}};
$('docs').onchange=e=>open(+e.target.value);
/* Crear: pasos, plantillas e IA */
const TP=Z([['Proceso','Quién participa, qué pasos sigue y qué puede salir mal.',`# Nombre del proceso

Sirve para… Empieza con [[inicio]] y termina en [[listo]].

plano
persona inicio "Quién lo inicia"
paso hacer "Primer paso"
decision ok "¿Está bien?"
paso corregir "Corregir"
dato listo "Resultado"
inicio -> hacer -> ok
ok -> listo : sí
ok -> corregir : no
corregir -> hacer
fin

## Qué puede salir mal

- [ ] Escribe aquí el primer riesgo
`],['Sistema o app','Partes, datos, servicios externos y decisiones.',`# Nombre del sistema

Qué hace y para quién, en una frase.

plano
persona usuario "Quién lo usa"
paso interfaz "Interfaz"
paso logica "Lógica"
dato base "Base de datos"
nota externo "Servicio externo"
usuario -> interfaz -> logica -> base
logica -> externo
grupo "Lo que construimos" : interfaz, logica, base
fin

## Decisiones

### Primera decisión

- **Decisión:**
- **Motivo:**
- **Alternativas descartadas:**
- **Costo:**

## Pendientes

- [ ] Lo que falta validar
`],['Decisión','Opciones comparadas y por qué se eligió una.',`# Qué hay que decidir

El problema, en dos frases.

plano
decision tema "¿Qué elegimos?"
paso a "Opción A"
paso b "Opción B"
info a : Su mayor ventaja y su costo
info b : Su mayor ventaja y su costo
tema -> a
tema -> b
fin

## Elegimos

Escribe la opción y el motivo. Cita la que ganó: [[a]].

## Cuándo revisarla

La señal que haría cambiar de idea.
`]],[['Process','Who takes part, the steps and what can go wrong.',`# Process name

It is for… It starts with [[start]] and ends in [[ready]].

plano
person start "Who starts it"
step first "First step"
decision ok "Is it right?"
step fix "Fix it"
data ready "Result"
start -> first -> ok
ok -> ready : yes
ok -> fix : no
fix -> first
end

## What can go wrong

- [ ] Write the first risk here
`],['System or app','Parts, data, external services and decisions.',`# System name

What it does and for whom, in one sentence.

plano
person user "Who uses it"
step interface "Interface"
step logic "Logic"
data base "Database"
note external "External service"
user -> interface -> logic -> base
logic -> external
group "What we build" : interface, logic, base
end

## Decisions

### First decision

- **Decision:**
- **Reason:**
- **Rejected alternatives:**
- **Cost:**

## Open questions

- [ ] What still needs checking
`],['Decision','Options compared and why one was chosen.',`# What needs deciding

The problem, in two sentences.

plano
decision topic "What do we choose?"
step a "Option A"
step b "Option B"
info a : Its main advantage and its cost
info b : Its main advantage and its cost
topic -> a
topic -> b
end

## We choose

Write the option and the reason. Cite the winner: [[a]].

## When to review it

The sign that would change our minds.
`]]);
const SPEC=Z(`Escribe un documento en formato Plano: Markdown simple con diagramas. Responde solo con el documento, dentro de un bloque de código.

Formato:
# Título (uno solo, primera línea)
Texto con **negrita**, listas "- ", tareas "- [ ] ". Sin tablas, imágenes ni HTML.
Un diagrama va entre dos líneas que dicen solo plano y fin. Dentro, una instrucción por línea:
persona|paso|decision|dato|nota id "Nombre visible"
info id : qué hace, en una frase
a -> b : texto opcional
grupo "Nombre" : id1, id2
En los párrafos cita piezas con [[id]].

Reglas:
- id corto, sin espacios ni tildes, único en todo el documento. Conserva los que ya existen.
- Crea cada pieza antes de usarla. Las flechas y grupos solo unen piezas del mismo plano.
- Máximo 10 piezas por plano y nombres de hasta 4 palabras. Si no cabe, usa otro plano.
- Agrega info a cada pieza importante. No uses posiciones "@".
- No inventes: lo que no sepas va como "- [ ] Por confirmar: ...".
- Orden sugerido: resumen, vista general, recorridos, decisiones, pendientes.`,`Write a document in Plano format: simple Markdown with diagrams. Reply only with the document, inside a code block.

Format:
# Title (only one, first line)
Text with **bold**, lists "- ", tasks "- [ ] ". No tables, images or HTML.
A diagram goes between two lines that say only plano and end. Inside, one instruction per line:
person|step|decision|data|note id "Visible name"
info id : what it does, in one sentence
a -> b : optional text
group "Name" : id1, id2
In paragraphs, cite pieces with [[id]].

Rules:
- Short id, no spaces or accents, unique in the whole document. Keep the ones that already exist.
- Create each piece before using it. Arrows and groups only join pieces of the same diagram.
- At most 10 pieces per diagram and names of up to 4 words. If it does not fit, use another diagram.
- Add info to every important piece. Do not use "@" positions.
- Do not invent: what you do not know goes as "- [ ] To confirm: ...".
- Suggested order: summary, overview, walkthroughs, decisions, open questions.`);
const D=$('dlg'),tab=t=>{for(const k of['pasos','plan','ia'])$('d-'+k).hidden=k!==t;D.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t))};
const addDoc=t=>{docs.push(t);D.close();view('doc');open(docs.length-1)};
const slug=(t,u)=>{const w=t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().match(/[a-z0-9]+/g)||['paso'],b=(w.filter(x=>x.length>3)[0]||w[0]).slice(0,14);let i=b,n=2;while(u.has(i)||/^(plano|fin|end)$/.test(i))i=b+n++;u.add(i);return i};
$('new').onclick=()=>{tab('pasos');D.showModal()};$('dx').onclick=()=>D.close();
D.addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t)tab(t.dataset.t);const p=e.target.closest('[data-p]');if(p)addDoc(TP[p.dataset.p][2])});
$('tpl').innerHTML=TP.map((t,i)=>`<button data-p="${i}"><b>${t[0]}</b>${t[1]}</button>`).join('')+'<button id="blank"><b>'+Z('En blanco','Blank')+'</b>'+Z('Un título y una pieza.','A title and one piece.')+'</button>';
$('blank').onclick=()=>addDoc(Z('# Documento nuevo\n\nEscribe aquí de qué se trata. Empieza en [[inicio]].\n\nplano\npaso inicio "Primer paso"\nfin\n','# New document\n\nWrite here what it is about. It starts at [[start]].\n\nplano\nstep start "First step"\nend\n'));
$('p-ok').onclick=()=>{const u=new Set(),L=$('p-l').value.split('\n').map(x=>x.replace(/^\s*(?:[-*•]|\d+[.)])\s*/,'').replace(/"/g,'').trim()).filter(Boolean);if(!L.length)return $('p-l').focus();
  const N=L.map(t=>({t,q:/\?$/.test(t),id:slug(t,u)}));
  addDoc(`# ${$('p-t').value.trim()||Z('Documento nuevo','New document')}\n\n${Z('Empieza en','It starts at')} [[${N[0].id}]] ${Z('y termina en','and ends at')} [[${N[N.length-1].id}]].\n\nplano\n${N.map(n=>`${n.q?'decision':Z('paso','step')} ${n.id} "${n.t}"`).join('\n')}\n${N.slice(1).map((n,i)=>`${N[i].id} -> ${n.id}${N[i].q?Z(' : sí',' : yes'):''}`).join('\n')}\n${Z('fin','end')}\n`);$('p-t').value=$('p-l').value='';$('msg').textContent=Z('Diagrama creado. Toca una pieza para seguir.','Diagram created. Tap a piece to go on.')};
const say=(t)=>{$('a-s').hidden=!t;$('a-s').textContent=t};
const copy=async(t,ok)=>{try{await navigator.clipboard.writeText(t);say(ok)}catch{say(Z('El navegador no permitió copiar.','The browser did not allow copying.'))}};
$('a-c').onclick=()=>copy(SPEC+`\n\n${Z('Pedido','Request')}: ${$('a-q').value.trim()||Z('documenta lo que te comparto a continuación.','document what I share next.')}`+($('a-e').checked?`\n\n${Z('Documento actual, devuélvelo completo con los cambios','Current document, return it in full with the changes')}:\n\n${docs[cur]}`:''),Z('Instrucciones copiadas. Pégalas en tu IA y vuelve con la respuesta.','Instructions copied. Paste them into your AI and come back with the answer.'));
let got='',bad=[];
const clean=t=>{t=t.replace(/\r/g,'').trim();const f=t.match(/^(`{3,})[^\n]*\n([\s\S]*)\n\1\s*$/m);if(f&&/^#\s/m.test(f[2]))t=f[2];const i=t.search(/^#\s/m);return(i>0?t.slice(i):t).trim()+'\n'};
$('a-r').addEventListener('input',e=>{const v=e.target.value;got='';bad=[];$('a-f').hidden=true;$('a-n').disabled=true;$('a-x').hidden=true;if(!v.trim())return say('');
  got=clean(v);const m=parse(got),n=m.nodes.size;if(!/^#\s/.test(got))bad.push(Z('Falta el título: la primera línea debe ser "# Título".','Missing title: the first line must be "# Title".'));if(!m.pl.length)bad.push(Z('No hay ningún diagrama entre "plano" y "fin".','There is no diagram between "plano" and "end".'));bad.push(...m.pl.flatMap(p=>p.err));
  for(const[,i]of got.replace(/`[^`]*`/g,'').matchAll(/\[\[(.+?)\]\]/g))if(!m.nodes.has(i.trim())&&!look(i.trim()))bad.push(`[[${i}]] ${Z('cita una pieza que no existe.','cites a piece that does not exist.')}`);
  say(LG==='en'?(bad.length?`${bad.length} ${bad.length===1?'thing':'things'} to fix: ${bad.slice(0,3).join(' ')}`:`Ready: “${title(got)}”, with ${n} pieces and ${m.pl.reduce((a,p)=>a+p.edges.length,0)} links.`):bad.length?`Hay ${bad.length} ${bad.length===1?'detalle':'detalles'} por corregir: ${bad.slice(0,3).join(' ')}`:`Listo: “${title(got)}”, con ${n} piezas y ${m.pl.reduce((a,p)=>a+p.edges.length,0)} conexiones.`);
  $('a-f').hidden=!bad.length;$('a-n').disabled=!n;$('a-x').hidden=!n});
$('a-f').onclick=()=>copy(Z('Corrige el documento Plano y devuélvelo completo en un bloque de código. Errores:\n','Fix the Plano document and return it in full inside a code block. Errors:\n')+bad.map(b=>'- '+b).join('\n'),Z('Errores copiados. Pégaselos a la misma IA.','Errors copied. Paste them into the same AI.'));
const done=()=>{$('a-r').value='';say('');$('a-n').disabled=true;$('a-x').hidden=$('a-f').hidden=true};
$('a-n').onclick=()=>{addDoc(got);done()};$('a-x').onclick=()=>{D.close();sel=from=walk=imp=null;set(got);done();$('msg').textContent=Z('Documento reemplazado. Puedes deshacer.','Document replaced. You can undo.')};
let kt=0;$('kill').onclick=e=>{const b=e.target;if(Date.now()-kt>4000){kt=Date.now();b.textContent=Z('Toca otra vez para borrar','Tap again to delete');setTimeout(()=>b.textContent=Z('Borrar documento','Delete document'),4000);return}kt=0;b.textContent=Z('Borrar documento','Delete document');docs.splice(cur,1);if(!docs.length)docs.push(Z('# Documento nuevo\n','# New document\n'));open(Math.min(cur,docs.length-1))};
$('man').onclick=()=>{let i=docs.findIndex(d=>title(d)===title(MANZ));if(i<0)i=docs.push(MANZ)-1;view('doc');open(i)};
$('undo').onclick=()=>step(-1);$('redo').onclick=()=>step(1);
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&/^[zy]$/i.test(e.key)){e.preventDefault();step(e.key.toLowerCase()==='y'||e.shiftKey?1:-1)}});
const view=v=>{document.body.dataset.v=v;$('t-doc').setAttribute('aria-pressed',v==='doc');$('t-src').setAttribute('aria-pressed',v==='src');if(M)draw()};
$('t-doc').onclick=()=>view('doc');$('t-src').onclick=()=>view('src');
const start=d=>{let s=window.PLANO_DOCS?{docs:window.PLANO_DOCS,cur:0,v:9}:d&&d.docs?d:null;if(!s)try{s=JSON.parse(localStorage.getItem(KEY))}catch{}
  docs=Array.isArray(s?.docs)&&s.docs.length&&s.docs.every(x=>typeof x==='string')?s.docs:[...Z(EX,EX_EN)];let c=s?.cur|0;if(!((s?.v|0)>1)){c=Z(docs.length,0);docs=[...docs,...Z(ARQ,[])]}if(!((s?.v|0)>2)){c=docs.length;docs=[...docs,MANZ]}else if(s.v<7){const O={"Arquitectura de NEXUS OS": [1651], "NEXUS OS en Android": [576], "Manual de Plano": [4162, 4849, 5313, 5875]};docs=docs.map(d=>{const t=title(d),n=[...ARQ,MAN].find(x=>title(x)===t);return n&&O[t].includes(d.length)?n:n===MAN?d.replace(/^# .*/m,'# Manual de Plano (tu copia)'):d})}view('doc');open(Math.min(c,docs.length-1));
  let w=0;const ro=new ResizeObserver(()=>{const c=P.clientWidth;if(c&&Math.abs(c-w)>4&&!g){w=c;page()}});ro.observe(P)};
/* Interfaz en inglés */
const EN={'Nuevo':'New','Documento':'Document','Texto':'Text',' Manual':' Manual','Nuevo documento':'New document','Cerrar':'Close','Con pasos':'From steps','Plantilla':'Template','Con IA':'With AI','¿Qué vas a explicar?':'What will you explain?','Un paso por línea':'One step per line','Si una línea termina en “?”, se dibuja como decisión.':'A line ending in “?” is drawn as a decision.','Crear diagrama':'Create diagram','1. Dile qué quieres documentar':'1. Say what to document','Mejorar el documento que tengo abierto':'Improve the document I have open','Copiar instrucciones':'Copy instructions','2. Pégalas en tu IA, junto al código o las notas que necesite.':'2. Paste them into your AI, with any code or notes it needs.','3. Pega aquí su respuesta':'3. Paste its answer here','Copiar errores para la IA':'Copy errors for the AI','Crear documento':'Create document','Reemplazar el abierto':'Replace the open one','Hacia adelante':'Forward','Hacia atrás':'Backward','Copiar para IA':'Copy for AI','Salir':'Exit','Anterior':'Back','Siguiente':'Next','Recorrer':'Tour','+ Paso':'+ Step','+ Decisión':'+ Decision','+ Dato':'+ Data','+ Persona':'+ Person','+ Nota':'+ Note','Ordenar':'Tidy','Copiar SVG':'Copy SVG','Borrar documento':'Delete document','Ver detalle':'See detail','Impacto':'Impact','Conectar':'Connect','Paso':'Step','Decisión':'Decision','Dato':'Data','Persona':'Person','Nota':'Note','Borrar':'Delete','Listo':'Done','Descargar SVG':'Download SVG',
'Documento abierto':'Open document','Deshacer':'Undo','Rehacer':'Redo','Abrir el manual':'Open the manual','Texto del documento':'Document text','Nombre de la pieza':'Piece name','Tipo de pieza':'Piece type','Qué hace esta pieza':'What this piece does','Qué hace, en una frase':'What it does, in one sentence','Cómo pedir vacaciones':'How to request time off','Elegir las fechas\nAvisar al equipo\n¿Lo aprueban?\nRegistrar los días':'Choose the dates\nTell the team\nIs it approved?\nRecord the days','Explica cómo funciona el inicio de sesión de mi app':'Explain how sign-in works in my app','Ampliar o reducir':'Zoom in or out'};
document.documentElement.lang=LG;$('lang').hidden=!!window.PLANO_DOCS;$('lang').textContent=Z('EN','ES');$('lang').setAttribute('aria-label',Z('Switch to English','Cambiar a español'));
if(LG==='en'){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode,k=n.data.replace(/\n$/,'');if(!/SCRIPT|STYLE/.test(n.parentNode.nodeName)&&EN[k])n.data=EN[k]}
  document.querySelectorAll('[aria-label],[placeholder]').forEach(e=>{for(const a of['aria-label','placeholder']){const v=e.getAttribute(a);if(v&&EN[v])e.setAttribute(a,EN[v])}});
  document.querySelector('.hint').innerHTML='<code>step id "Name"</code> creates a piece, <code>a -> b : text</code> connects it, <code>[[id]]</code> cites it and <code>group "Name" : a, b</code> encloses them.'}
$('lang').onclick=()=>{try{localStorage.setItem(KEY0,Z('en','es'))}catch{}const u=new URL(location.href);u.searchParams.set('lang',Z('en','es'));location.href=u};
/* Blueprint */
let BF;const BD=$('bpd'),showBP=f=>{BF=typeof f==='string'?f:undefined;const v=sheet(BF);if(!v)return $('msg').textContent=Z('Primero crea un diagrama.','Create a diagram first.');$('bp-v').innerHTML=v;$('bp-v').classList.toggle('fit',innerWidth<700);BD.showModal();$('bp-v').scrollTo(0,0)};
$('bp').onclick=showBP;P.addEventListener('click',e=>{const q=e.target.closest('[data-bp]');q&&showBP(q.dataset.bp)});$('bp-x').onclick=()=>BD.close();$('bp-i').onclick=async()=>{sel=null;await forAI();$('bp-i').textContent=$('msg').textContent.startsWith(Z('Copiado','Copied'))?Z('Copiado','Copied'):Z('No se pudo copiar','Could not copy');setTimeout(()=>$('bp-i').textContent=Z('Copiar para IA','Copy for AI'),2500)};$('bp-z').onclick=()=>$('bp-v').classList.toggle('fit');
$('bp-d').onclick=()=>{const a=document.createElement('a'),u=URL.createObjectURL(new Blob([sheet(BF)],{type:'image/svg+xml'}));a.href=u;a.download=(title(docs[cur]).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w-]+/g,'-').replace(/^-|-$/g,'').toLowerCase()||'plano')+'-blueprint.svg';a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)};
start();
}
