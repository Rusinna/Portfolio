# Interactive portfolio website

My personal portfolio: games, web projects and Android apps, with project pages, videos and galleries. Designed in Figma and built with React.

**Live: [rusne-stankeviciute.vercel.app](https://rusne-stankeviciute.vercel.app)**

![Portfolio](docs/pagrindinis.jpg)

**React · JavaScript · WebGL · Canvas 2D · Bootstrap · CSS · Figma · Vercel**

## Features

- **WebGL shader background** – an animated plasma effect written in GLSL that reacts to the mouse (`PlasmaCanvas`).
- **Playable mini game** – a retro arcade shooter on a monitor in the hero section, drawn on Canvas 2D (`GameMonitor`).
- **Projects** – games, web projects and Android apps, each with its own page: role, tools, description, video and an image gallery (`ProjectPage`, `GalleryPage`).
- **Lithuanian and English** – the whole site can be switched between two languages (`i18n.js`).
- **Responsive layout** – separate layouts for desktop, tablet and phone, designed in Figma first.
- **Details** – scroll reveal animations, a scrolling skills strip (`MarqueeStrip`), loading screen.

![Projects](docs/projektai.jpg)

## Running

You need [Node.js](https://nodejs.org). In the project folder:

```bash
npm install
npm start
```

The site opens at http://localhost:3000. Production build: `npm run build`.

The site is deployed on Vercel – every push to `main` updates the live version.

---

**Lietuviškai.** Interaktyvi portfolio svetainė su mano žaidimais, web projektais ir Android programėlėmis. Sukurta Figma kompiuteriui ir telefonams, įgyvendinta su React: WebGL šešėliavimo (shader) fonas, žaidžiamas mini žaidimas, projektų puslapiai su vaizdo įrašais ir galerijomis, lietuvių ir anglų kalbos. Gyva versija – [rusne-stankeviciute.vercel.app](https://rusne-stankeviciute.vercel.app).

Author: **Rusnė Stankevičiūtė**
