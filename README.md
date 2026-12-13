# Plattenzuschnitt

Plattenzuschnitt berechnet Zuschnittpläne für Holzplatten und Kanthölzer direkt im Browser. Die App läuft komplett clientseitig ohne Server, lässt sich als PWA installieren und funktioniert danach auch offline.

**Live:** https://intercozmo.github.io/plattenzuschnitt/

## Funktionen

### Platten (2D)

- Lagerplatten und benötigte Teile eingeben, jeweils mit Pos., Bezeichnung, Material, Anzahl, Breite, Dicke und Länge.
- Berechnung eines Guillotine-Schnittplans (nur durchgehende Schnitte, wie an der Formatkreissäge).
- Optionen: Schnittbreite (Sägeblatt), Anschnitt an den Plattenkanten, Maserrichtung (längs/quer) und Priorität (*Wenig Verschnitt*, *Wenig Schnitte*, *Ausgewogen*).
- Teile passen nur auf Platten mit gleicher Dicke und passendem Material.
- Schnittdiagramm je Platte mit Hervorhebung zwischen Diagramm und Schnittliste sowie eine Schnittfolge in Schritten, inklusive Reststücke.
- Kosten: Preis je Platte, Materialkosten des Plans und Preisanteil jedes Teils und Reststücks.
- Fehlt Material, zeigt die App, wie viele Platten welcher Art zusätzlich nötig sind und was sie kosten.

### Stäbe und Leisten (1D)

- Lagerstäbe und Teile mit Querschnitt (Breite × Dicke), Material und Länge.
- Verteilung der Teile nach Best-Fit-Decreasing, mit Schnittbreite und Anschnitt am Stabanfang.
- Darstellung je Stab, Kosten und Fehlmengen wie im 2D-Modus.

### Allgemein

- Tabellen inline bearbeiten, sortieren, als CSV importieren und exportieren. Mehrzeiliges Einfügen aus Excel wird unterstützt, ebenso Holzlisten-Exporte (`;`, `,` oder Tab, Dezimalkomma).
- Projekte unter einem Namen speichern sowie als JSON-Datei exportieren und importieren.
- Eingaben werden automatisch im `localStorage` des Browsers gespeichert.
- Druckansicht bzw. PDF-Export über „Drucken / PDF“.
- Layout für Desktop (drei Spalten) und Smartphone (Tabs).

## Entwicklung

Voraussetzung: Node.js 22 (wie in der CI).

```bash
npm ci            # Abhängigkeiten installieren
npm run dev       # Entwicklungsserver auf http://localhost:5173/plattenzuschnitt/
npm test          # Tests einmal ausführen (Vitest)
npm run build     # Typprüfung (tsc) und Produktions-Build nach dist/
npm run preview   # Build lokal ansehen
```

Einen einzelnen Test ausführen:

```bash
npx vitest run src/algorithm/guillotine.test.ts -t "generateCutSequence"
```

Getestet wird nur die reine Logik (`src/algorithm/`, `src/utils/`). `npm run build` ist die einzige Typ-Prüfung, ESLint oder Prettier gibt es nicht.

### Technik

TypeScript, React 19, Vite 8, Tailwind CSS 4, Zustand und Vitest. Die Berechnung läuft in einem Web Worker, damit die Oberfläche bedienbar bleibt und sich eine laufende Berechnung abbrechen lässt. Details zur Architektur stehen in [`CLAUDE.md`](CLAUDE.md), Konventionen in [`AGENTS.md`](AGENTS.md).

## Deployment

- `.github/workflows/ci.yml` führt bei jedem Pull Request `npm ci`, die Tests und den Build aus.
- `.github/workflows/deploy.yml` macht dasselbe bei jedem Push auf `main` und veröffentlicht `dist/` auf GitHub Pages.

In `vite.config.ts` ist `base: '/plattenzuschnitt/'` gesetzt, damit die App unter dem Pages-Pfad läuft. Nicht entfernen. `package-lock.json` immer mit npm neu erzeugen und nie von Hand bearbeiten, sonst schlägt `npm ci` fehl.
