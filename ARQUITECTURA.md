# Arquitectura de plano

El mapa de tu proyecto, para personas y para IA. Plano lee el código, dibuja la arquitectura y la mantiene al día en cada commit.

## Mapa

```plano
flechas usa
paso raiz "Raíz del proyecto"
info raiz : Arma dist/plano.mjs: un solo archivo con el script, el editor y el dibujo. Uso: node build.mjs
paso src "src"
info src : Lee el proyecto, detecta servicios, escribe el documento y dibuja las láminas
paso src-editor "src / editor"
info src-editor : Editor web y visor interactivo
nota test "test"
info test : Pruebas de punta a punta en repositorios temporales
src-editor -> src
```

> Mapa automático: 8 archivos y 2 conexiones. La flecha va de quien usa a lo que usa.

![Blueprint](.plano/blueprint.svg)

## Decisiones

### Un solo archivo, sin dependencias

- **Decisión:** `dist/plano.mjs` incluye todo y se copia a cada proyecto.
- **Motivo:** funciona sin instalar paquetes y sin internet.

### El mapa sale del código, no de una IA

- **Decisión:** los servicios se detectan con reglas.
- **Motivo:** se actualiza en cada commit sin gastar tokens.
- **Costo:** cada servicio nuevo que se quiera reconocer necesita su regla.

### Lo escrito a mano manda

- **Decisión:** los nombres, explicaciones y borrados de una persona se conservan al regenerar.

## Pendientes y riesgos

- [ ] Unir varios repositorios en una sola lámina
- [ ] Probar con un repositorio real de Azure Data Factory
- [ ] Medir una tarea completa de IA con y sin la ficha
- [ ] Definir la licencia
- [ ] Publicar en npm
