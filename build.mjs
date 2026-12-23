// Arma dist/plano.mjs: un solo archivo con el script, el editor y el dibujo. Uso: node build.mjs
// Con --sitio <carpeta> copia además lo que usa rck1996.com/plano/. El HTML y el CSS del sitio se cambian allá.
import fs from 'node:fs';
const lee = f => fs.readFileSync(new URL('./src/' + f, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const cambia = (texto, marca, valor) => {
  if (texto.split(marca).length !== 2) throw new Error('Debe aparecer una sola vez: ' + marca);
  return texto.replace(marca, () => valor);
};

const dibujo = lee('blueprint.js');
let visor = lee('editor/index.html');
visor = cambia(visor, '<link rel="stylesheet" href="./plano.css">', '<style>\n' + lee('editor/plano.css') + '</style>');
visor = cambia(visor, '<script src="../blueprint.js"></script>', '<script>/*DOCS*/</script>');
visor = cambia(visor, '<script src="./plano.js"></script>', '<script>\n' + (dibujo + lee('editor/plano.js')).replaceAll('</script', '<\\/script') + '\n</script>');

let salida = lee('plano.mjs');
salida = cambia(salida, '__IA__', lee('ia.js').trim());
salida = cambia(salida, '__SERVICIOS__', lee('servicios.js').trim());
salida = cambia(salida, '__BLUEPRINT__', dibujo.trim());
salida = cambia(salida, '__APP__', JSON.stringify(visor).replaceAll('\u2028', '\\u2028').replaceAll('\u2029', '\\u2029'));
fs.mkdirSync(new URL('./dist/', import.meta.url), { recursive: true });
fs.writeFileSync(new URL('./dist/plano.mjs', import.meta.url), salida, { mode: 0o755 });
console.log(`dist/plano.mjs: ${Math.round(salida.length / 1024)} KB`);

const i = process.argv.indexOf('--sitio');
if (i > 0) {
  const destino = process.argv[i + 1] + '/plano/';
  if (!fs.existsSync(destino)) throw new Error('No existe ' + destino);
  fs.copyFileSync(new URL('./dist/plano.mjs', import.meta.url), destino + 'plano.mjs');
  fs.copyFileSync(new URL('./src/blueprint.js', import.meta.url), destino + 'blueprint.js');
  fs.copyFileSync(new URL('./src/editor/plano.js', import.meta.url), destino + 'plano.js');
  console.log('Copiado a ' + destino);
}
