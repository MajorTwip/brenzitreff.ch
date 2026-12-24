# brenzitreff.ch

Eine deutschsprachige, statisch generierte Website mit Astro und MDX.

## Entwicklung

Node.js 22.23.4 oder neuer wird benötigt.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Die Suche wird beim Build erstellt und steht in der Vorschau zur Verfügung.

## Beiträge

Beiträge liegen als `src/content/blog/<slug>/de.mdx` vor:

```mdx
---
title: Ein Beitrag
date: 2026-01-01
summary: Eine kurze Zusammenfassung.
tags: [Thema]
draft: false
---

Hier steht der Inhalt.
```

Entwürfe (`draft: true`) werden nicht veröffentlicht. Die Startseite und die
Themenseiten werden aus den veröffentlichten Beiträgen generiert.