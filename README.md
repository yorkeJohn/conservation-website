# French Village Conservation Website

Website for the French Village Woodland Conservation: its trails, wildlife, local products, and green burial ground.

This began as a volunteer project with [Saint Mary's University](https://smu.ca). It is a demo, not a live site, so the address and phone number are placeholders.

![The home page](docs/home.jpg)

## Run it

You need the Node version in `.nvmrc` (`nvm install` picks it up).

```sh
npm ci
npm run seed
npm run dev
```

The site is at http://localhost:3000 and the admin panel is at http://localhost:3000/admin, which asks you to create a user the first time. No API keys are needed.

## Edit the content

There are two ways, depending on whether the change should last:

- **For good:** edit the files in `seed/`, then run `npm run seed`. This **deletes the local database and uploads** and rebuilds them.
- **To try something out:** use `/admin`. Edits show on the site straight away and last until the next seed.

| In `seed/` | What it holds |
| --- | --- |
| `*.json` | Trails, species, products, gallery, announcements, page titles, and settings |
| `**/*.md` | The text of each page, trail, species, and product |
| `trails/*.geojson` | Each trail's path. Lengths are calculated from it. |
| `images/` | Photos, with their descriptions in `images.json` |

## Run it with Docker

```sh
docker run -p 3000:3000 ghcr.io/yorkejohn/conservation-website
```

The image contains the finished, seeded site. Replacing the container puts everything back to that state.

### Turn on the admin panel

Visitors can only read the site. In production the admin panel, the API, and every write request are switched off unless you set both of these:

```sh
docker run -p 3000:3000 \
  -e ADMIN_EMAIL=you@example.com \
  -e ADMIN_PASSWORD='a long password' \
  ghcr.io/yorkejohn/conservation-website
```

The site creates that user when it first needs the database, so a visitor can't claim the account. Serve it over HTTPS, and set `PAYLOAD_SECRET` to a long random value if you want sign-ins to survive a restart. All settings are listed in `.env.example`.

## How it's built

[Next.js](https://nextjs.org) and [Payload](https://payloadcms.com) run as one app with a SQLite database, styled with [Tailwind CSS](https://tailwindcss.com). Maps use [MapLibre](https://maplibre.org) with tiles from [OpenFreeMap](https://openfreemap.org).

![The trail map](docs/map.jpg)

After changing a collection or global, run `npm run generate` and `npx payload migrate:create <name>`, then seed again.
