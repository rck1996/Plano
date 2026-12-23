# Plano

El mapa de tu proyecto, para personas y para IA. Plano lee el código, dibuja la arquitectura y la mantiene al día en cada commit.

[English](README.en.md) · [Probar el editor](https://rck1996.com/plano/)

![Lámina de servicios de un proyecto de ejemplo](docs/ejemplo-es.svg)

- **Para personas:** una lámina con los servicios, cómo se comunican y dónde guardan los datos. Otra muestra el código por carpetas.
- **Para IA:** la misma información en un texto corto, con los mismos números. Le dices "cambia la caja 7" y sabe cuál es.
- **Sin IA y sin cuenta:** el mapa sale del código. Todo corre en tu equipo.

## Instalar

Necesitas Node 18 o superior y un repositorio git. En la carpeta de tu proyecto:

```
npx github:rck1996/plano instalar
```

Si trabajas en equipo, usa `instalar --github`. Agrega una acción que actualiza el mapa en la rama principal, aunque los demás no instalen nada. Si tu rama principal está protegida, la acción no podrá subir el cambio: usa `revisar` en tu CI.

Revisa los archivos nuevos y súbelos con un commit:

| Archivo | Para qué sirve |
|---|---|
| `ARQUITECTURA.md` | El documento que se lee en GitHub, con láminas, decisiones y pendientes |
| `.plano/blueprint.svg` | Lámina de servicios |
| `.plano/codigo.svg` | Lámina del código por carpetas |
| `.plano/index.html` | Versión interactiva, se abre en el navegador |
| `.plano/ia.md` | La ficha para IA |
| `AGENTS.md` y `CLAUDE.md` | Le dicen a tu IA que parta por la ficha |

Si no encuentra servicios que mostrar, `blueprint.svg` contiene la lámina del código.

## Completar el mapa

Plano sabe que existe `InviteGate`, pero no para qué sirve. Escríbelo una vez en `ARQUITECTURA.md`, debajo de la pieza:

```
paso s-invitegate "Invitaciones"
info s-invitegate : Controla quién puede entrar
```

Puedes cambiar nombres, agregar piezas y flechas o borrar lo que no corresponda. Plano lo conserva.

## Comandos

Después de instalar, usa `node .plano/plano.mjs` seguido de:

| Comando | Qué hace |
|---|---|
| `generar` | Actualiza todo |
| `ia` | Muestra la ficha para IA |
| `ia 7` o `ia cuentas` | Muestra una pieza: con qué habla y qué líneas leer |
| `contexto "pregunta"` | Archivos y líneas que importan para esa pregunta |
| `impacto archivo` | Qué revisar antes de cambiarlo |
| `camino a b` | Cómo se conectan dos archivos |
| `revisar` | Falla si el mapa está atrasado |
| `desinstalar` | Deja de actualizarse solo |

El idioma sigue al README, español o inglés. Para elegirlo, agrega `--lang es` o `--lang en`.

## Qué reconoce

- **Código:** JavaScript, TypeScript, Python, notebooks, Kotlin, Java, Go, Rust, SQL, HTML y Godot.
- **Nube:** Cloudflare, AWS, Azure y Google Cloud, según lo que declares en Terraform, CloudFormation o la configuración.
- **Datos:** PostgreSQL, MySQL, MongoDB, Redis, SQLite, Snowflake, BigQuery, S3, DynamoDB y otros.
- **Otros:** Azure Data Factory, Docker Compose, Airflow, Stripe, Supabase, Firebase y servicios de IA.

## Límites

- Solo ve lo que está en el repositorio. Lo creado a mano en el panel de la nube no aparece hasta que lo agregues.
- Lee un repositorio a la vez.
- Algunas conexiones entre una app y su servidor se deducen. Revísalas la primera vez.
- La versión interactiva pide las tipografías a Google Fonts. Sin internet usa las de tu equipo.

## Desarrollo

No tiene dependencias. `npm test` arma `dist/plano.mjs` y corre las pruebas; `npm run mapa` actualiza el [mapa de Plano](ARQUITECTURA.md), hecho con Plano. Sube también `dist/`, porque es lo que se instala.

- `src/plano.mjs`: lectura del código, documento y comandos
- `src/servicios.js`: detección de servicios
- `src/ia.js`: ficha para IA
- `src/blueprint.js`: dibujo de las láminas
- `src/editor/`: editor web

## Estado

Versión 0.1.0, en desarrollo. Todavía no tiene una licencia definida.
