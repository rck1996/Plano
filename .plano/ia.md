# plano: mapa para IA
El mapa de tu proyecto, para personas y para IA. Plano lee el código, dibuja la arquitectura y la mantiene al día en cada commit.
Generado; no editar. Los números son los de las láminas. a>b: a pide o usa b.

## Código (lámina A-01; archivos/líneas)
1 raíz 1/33 = Arma dist/plano.mjs: un solo archivo con el script, el editor y el dibujo. Uso: node build.mjs
2 src 4/601 = Lee el proyecto, detecta servicios, escribe el documento y dibuja las láminas
3 src/editor 2/1005 = Editor web y visor interactivo
4 test 1/111 = Pruebas de punta a punta en repositorios temporales
usa: 3>2

## Cuidado al cambiar
archivo más largo: src/editor/plano.js (962)

## Decisiones
Un solo archivo, sin dependencias
- Decisión: `dist/plano.mjs` incluye todo y se copia a cada proyecto.
- Motivo: funciona sin instalar paquetes y sin internet.
El mapa sale del código, no de una IA
- Decisión: los servicios se detectan con reglas.
- Motivo: se actualiza en cada commit sin gastar tokens.
- Costo: cada servicio nuevo que se quiera reconocer necesita su regla.
Lo escrito a mano manda
- Decisión: los nombres, explicaciones y borrados de una persona se conservan al regenerar.

Más detalle: `node .plano/plano.mjs ia <número o nombre>`, `contexto "pregunta"`, `impacto <archivo>`.
