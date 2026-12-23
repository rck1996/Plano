# Plano

The map of your project, for people and for AI. Plano reads the code, draws the architecture and keeps it up to date on every commit.

[Español](README.md) · [Try the editor](https://rck1996.com/plano/?lang=en)

![Service sheet of a sample project](docs/ejemplo-en.svg)

- **For people:** a sheet with your services, how they talk and where they store data. Another shows the code by folder.
- **For AI:** the same information as a short text, with the same numbers. Say "change box 7" and it knows which one.
- **No AI and no account:** the map comes from the code. Everything runs on your computer.

## Install

You need Node 18 or later and a git repository. In your project folder:

```
npx github:rck1996/Plano install
```

If you work in a team, use `install --github`. It adds an action that updates the map on the main branch, even if nobody else installs anything. If your main branch is protected, the action cannot push the change: use `check` in your CI instead.

Review the new files and commit them:

| File | What it is for |
|---|---|
| `ARCHITECTURE.md` | The document people read on GitHub, with sheets, decisions and open questions |
| `.plano/blueprint.svg` | Service sheet |
| `.plano/codigo.svg` | Code sheet, by folder |
| `.plano/index.html` | Interactive version, opens in the browser |
| `.plano/ia.md` | The AI sheet |
| `AGENTS.md` and `CLAUDE.md` | Tell your AI to start with the AI sheet |

If it finds no services to show, `blueprint.svg` holds the code sheet.

## Complete the map

Plano knows `InviteGate` exists, but not what it is for. Write it once in `ARCHITECTURE.md`, below the piece:

```
step s-invitegate "Invitations"
info s-invitegate : Controls who can enter
```

You can rename pieces, add pieces and arrows, or delete what does not belong. Plano keeps it.

## Commands

After installing, run `node .plano/plano.mjs` followed by:

| Command | What it does |
|---|---|
| `generate` | Updates everything |
| `ai` | Shows the AI sheet |
| `ai 7` or `ai accounts` | Shows one piece: what it talks to and which lines to read |
| `context "question"` | Files and lines that matter for that question |
| `impact file` | What to check before changing it |
| `path a b` | How two files connect |
| `check` | Fails if the map is out of date |
| `uninstall` | Stops updating by itself |

The language follows the README, English or Spanish. To choose, add `--lang en` or `--lang es`.

## What it recognises

- **Code:** JavaScript, TypeScript, Python, notebooks, Kotlin, Java, Go, Rust, SQL, HTML and Godot.
- **Cloud:** Cloudflare, AWS, Azure and Google Cloud, from what you declare in Terraform, CloudFormation or configuration.
- **Data:** PostgreSQL, MySQL, MongoDB, Redis, SQLite, Snowflake, BigQuery, S3, DynamoDB and more.
- **Other:** Azure Data Factory, Docker Compose, Airflow, Stripe, Supabase, Firebase and AI services.

## Limits

- It only sees what is in the repository. What was created by hand in a cloud console does not appear until you add it.
- It reads one repository at a time.
- Some links between an app and its server are inferred. Check them the first time.
- The interactive version loads its typefaces from Google Fonts. Offline, it uses the ones on your computer.

## Development

It has no dependencies. `npm test` builds `dist/plano.mjs` and runs the tests; `npm run mapa` updates [the map of Plano itself](ARQUITECTURA.md), in Spanish. Commit `dist/` too, because that is what gets installed.

## Status

Version 0.1.0, in development. [MIT](LICENSE) licence.
