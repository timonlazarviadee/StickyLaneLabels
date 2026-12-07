# bpmn-js-sticky-lane-labels

Ein optionales Modul für [bpmn-js](https://github.com/bpmn-io/bpmn-js). Es hält die Beschriftungen von Pools und Lanes beim horizontalen Scrollen sichtbar.

## Einbau ohne npm-Abhängigkeit in der Anwendung

Die Anwendung benötigt bereits einen bpmn-js Modeler, der im Browser als `BpmnJS` verfügbar ist. Das Modul wird als fertige JavaScript-Datei und Stylesheet eingebunden. In der `package.json` der Anwendung muss dafür keine Abhängigkeit ergänzt werden.

Das Modul benötigt bpmn-js ab Version `18.31.1` innerhalb der Version 18 (`^18.31.1`) sowie diagram-js ab Version `15.28.0` innerhalb der Version 15 (`^15.28.0`).

### 1. Browser-Dateien des Moduls erstellen

Klone dieses Repository oder lade den Quellcode herunter. Der Ordner `dist` ist nicht im Repository enthalten: Er wird beim Build erzeugt und ist deshalb vor diesem Schritt noch nicht vorhanden. Verwende für diesen Build in diesem Repository `npm`:

Führe die folgenden Befehle im Hauptverzeichnis dieses Repositorys aus – nicht im Verzeichnis deiner Anwendung:

```sh
npm install
npm run build
```

Nach erfolgreichem Build findest du das Browser-Bundle unter `dist/sticky-lane-labels.js`. Der Build erzeugt außerdem `dist/index.js`; für den hier beschriebenen Einbau ohne npm-Abhängigkeit benötigst du jedoch nur `dist/sticky-lane-labels.js`.

### 2. Dateien in die Anwendung kopieren

Wechsle nun in das andere Projekt (die Anwendung, die pnpm verwendet). Lege dort einen öffentlich erreichbaren Ordner an, zum Beispiel `public/vendor/`, und kopiere die Dateien aus dem zuvor gebauten `dist`-Ordner dieses Repositorys sowie das Stylesheet in diesen Ordner:

- `dist/sticky-lane-labels.js` nach `public/vendor/sticky-lane-labels.js`
- `styles.css` nach `public/vendor/sticky-lane-labels.css`

Nach dem Kopieren sollten die Dateien beispielsweise unter `/vendor/sticky-lane-labels.js` und `/vendor/sticky-lane-labels.css` erreichbar sein.

### 3. Dateien in HTML laden

Lade das Stylesheet und beide Skripte in dieser Reihenfolge: zuerst das Stylesheet, dann den vorhandenen bpmn-js Modeler-Browser-Build und zuletzt das Modul-Bundle. Passe den Pfad zum bpmn-js-Build an den Pfad in deiner Anwendung an.

```html
<link rel="stylesheet" href="/vendor/sticky-lane-labels.css">

<script src="/vendor/bpmn-modeler.development.js"></script>
<script src="/vendor/sticky-lane-labels.js"></script>
```

Der bpmn-js-Build muss `BpmnJS` global bereitstellen. Falls deine Anwendung bpmn-js bereits auf anderem Weg lädt und global verfügbar macht, binde es nicht ein zweites Mal ein. Die vorhandenen bpmn-js-Stylesheets müssen ebenfalls weiterhin geladen sein.

### 4. Modul beim Erstellen des Modelers registrieren

Ergänze `window.StickyLaneLabelsModule` im `additionalModules`-Array, wenn du den Modeler erstellst:

```html
<div id="canvas" style="height: 600px"></div>
```

```javascript
const modeler = new BpmnJS({
  container: '#canvas',
  additionalModules: [
    window.StickyLaneLabelsModule
  ]
});
```

Wenn dein Modeler bereits zusätzliche Module verwendet, behalte diese bei und füge das Sticky-Lane-Labels-Modul hinzu:

```javascript
const modeler = new BpmnJS({
  container: '#canvas',
  additionalModules: [
    ExistingModule,
    AnotherExistingModule,
    window.StickyLaneLabelsModule
  ]
});
```

### 5. BPMN-Diagramm laden

Lade das Diagramm wie bisher und erst nachdem der Modeler mit dem zusätzlichen Modul erstellt wurde:

```javascript
await modeler.importXML(xml);
```

Das Modul ist damit aktiv. Es wirkt nur auf Modeler, in deren `additionalModules` es eingetragen ist.

## Entwicklung in diesem Repository

Die npm-Befehle sind nur für dieses Repository erforderlich, um das Browser-Bundle zu erstellen oder die Tests auszuführen. Im pnpm-Projekt verwendest du die kopierten Dateien direkt; du musst dort keine Abhängigkeit für `bpmn-js-sticky-lane-labels` hinzufügen.

```sh
npm install
npm run all
```

`npm run all` führt Linting, Tests und den Build aus.

## Einbau mit Webpack ohne npm-Abhängigkeit

Dieser Abschnitt beschreibt, wie du das Modul in eine Anwendung einbindest,
die bereits `bpmn-js` mit Webpack verwendet.

Das Modul wird lokal in das Anwendungsprojekt kopiert. Du musst dafür keine
npm-Abhängigkeit für `bpmn-js-sticky-lane-labels` hinzufügen.

### Voraussetzungen

Die Anwendung muss bereits folgende Abhängigkeiten verwenden:

- `bpmn-js` ab Version `18.31.1` innerhalb der Version 18 (`^18.31.1`)
- `diagram-js` ab Version `15.28.0` innerhalb der Version 15 (`^15.28.0`)
- Webpack zum Erstellen des Anwendungs-Bundles

Für den CSS-Import muss Webpack außerdem CSS-Dateien verarbeiten können.
Alternativ kannst du das Stylesheet über den bestehenden Asset-Build deiner
Anwendung einbinden.

### 1. Modul-Repository herunterladen

Klone das Repository von `bpmn-js-sticky-lane-labels` oder lade seinen
Quellcode herunter.

Öffne anschließend ein Terminal im Hauptverzeichnis des Modul-Repositorys.

> **Wichtig:** Die folgenden npm-Befehle werden im Modul-Repository
> ausgeführt, nicht im Verzeichnis der Anwendung.

### 2. Abhängigkeiten für den Modul-Build installieren

Führe im Hauptverzeichnis des Modul-Repositorys aus:

```bash
npm install
```

Dieser Befehl installiert die Abhängigkeiten, die zum Erstellen des Moduls
benötigt werden. Er verändert nicht die `package.json` deiner Anwendung.

### 3. Modul bauen

Führe anschließend aus:

```bash
npm run build
```

Der Build erzeugt den Ordner `dist`. Er ist vor dem Build nicht vorhanden,
da er nicht im Repository enthalten ist.

Für den Webpack-Einbau wird die Datei `dist/index.js` benötigt. Die Datei
`dist/sticky-lane-labels.js` ist für die separate Browser-Einbindung über
einen `<script>`-Tag gedacht und wird für den hier beschriebenen Import
nicht benötigt.

### 4. Export und Abhängigkeiten des Builds prüfen

Öffne die erzeugte Datei `dist/index.js` und prüfe:

1. Welches Modulformat wird verwendet?
2. Wird das Modul als Default-Export oder als benannter Export bereitgestellt?
3. Importiert die Datei weitere lokale Dateien?
4. Enthält sie externe Imports, die die Anwendung auflösen muss?

Das Beispiel in Schritt 7 setzt einen **Default-Export** voraus. Wenn der Build
einen benannten Export verwendet, muss der Import entsprechend angepasst
werden.

Falls `dist/index.js` weitere lokale Dateien importiert, kopiere diese in
Schritt 5 ebenfalls und erhalte die relativen Pfade. Externe Imports müssen
beim Webpack-Build der Anwendung auflösbar sein.

### 5. Dateien in die Anwendung kopieren

Wechsle nun in das Anwendungsprojekt und erstelle dort einen Ordner für das
Modul, beispielsweise:

```text
src/vendor/sticky-lane-labels/
```

Kopiere aus dem Modul-Repository:

| Quelldatei | Zieldatei in der Anwendung |
| --- | --- |
| `dist/index.js` | `src/vendor/sticky-lane-labels/index.js` |
| `styles.css` | `src/vendor/sticky-lane-labels/styles.css` |
| `LICENSE` | `src/vendor/sticky-lane-labels/LICENSE` |

Kopiere gegebenenfalls auch die in Schritt 4 ermittelten lokalen
Abhängigkeiten.

Die Struktur sieht anschließend beispielsweise so aus:

```text
anwendung/
└── src/
    ├── modeler.js
    └── vendor/
        └── sticky-lane-labels/
            ├── index.js
            ├── styles.css
            └── LICENSE
```

Dokumentiere im Anwendungsprojekt die Version oder den Commit des
Modul-Repositorys, aus dem die Dateien stammen. Das erleichtert spätere Updates.

### 6. Datei mit der Modeler-Initialisierung finden

Suche in der Anwendung die Stelle, an der der bestehende Modeler erstellt
wird. Sie ähnelt beispielsweise:

```js
import BpmnModeler from "bpmn-js/lib/Modeler";

const modeler = new BpmnModeler({
  container: "#canvas",
  additionalModules: [
    ExistingModule
  ]
});
```

Du musst keinen neuen Modeler erstellen. Das Modul wird beim Erstellen des
bereits vorhandenen Modelers ergänzt.

### 7. Modul importieren

Ergänze in der Datei mit der Modeler-Initialisierung den Import:

```js
import StickyLaneLabelsModule from "./vendor/sticky-lane-labels/index.js";
```

Der Pfad gilt für die Beispielstruktur aus Schritt 5. Liegt die
Modeler-Datei an einer anderen Stelle, passe den relativen Pfad an.

> **Voraussetzung:** Dieses Beispiel funktioniert nur, wenn `dist/index.js`
> einen Default-Export bereitstellt. Verwende andernfalls das in Schritt 4
> ermittelte Exportformat.

### 8. Modul im Modeler registrieren

Ergänze `StickyLaneLabelsModule` im bestehenden `additionalModules`-Array:

```js
import BpmnModeler from "bpmn-js/lib/Modeler";
import ExistingModule from "./existing-module.js";
import StickyLaneLabelsModule from "./vendor/sticky-lane-labels/index.js";

const modeler = new BpmnModeler({
  container: "#canvas",
  additionalModules: [
    ExistingModule,
    StickyLaneLabelsModule
  ]
});
```

Behalte alle bereits vorhandenen Module bei. Wenn bisher kein
`additionalModules`-Array vorhanden ist, füge es der Modeler-Konfiguration
hinzu:

```js
const modeler = new BpmnModeler({
  container: "#canvas",
  additionalModules: [
    StickyLaneLabelsModule
  ]
});
```

Das Modul ist nur für Modeler-Instanzen aktiv, bei denen es registriert wird.

### 9. Stylesheet einbinden

#### Variante A: CSS über Webpack importieren

Wenn deine Webpack-Konfiguration CSS-Imports unterstützt, importiere das
Stylesheet in einem Einstiegspunkt, der auf der Modeler-Seite geladen wird:

```js
import "./vendor/sticky-lane-labels/styles.css";
```

Passe auch hier den relativen Pfad an die Lage der Datei an. Webpack muss für
CSS entsprechend konfiguriert sein, beispielsweise mit `css-loader` und
einer vorhandenen Lösung zum Einbinden oder Extrahieren des CSS.

#### Variante B: CSS über den bestehenden Asset-Build laden

Wenn die Anwendung Stylesheets nicht per JavaScript importiert:

1. Kopiere `styles.css` mit dem bestehenden Asset-Build in das
   Ausgabeverzeichnis der Anwendung.
2. Binde die erzeugte CSS-Datei auf der Seite ein, auf der der Modeler läuft.
3. Verwende dabei die bestehenden Mechanismen der Anwendung für Ressourcen
   und Pfade.

Die bereits verwendeten Stylesheets von `bpmn-js` und `diagram-js` müssen
weiterhin geladen werden.

### 10. TypeScript beachten

Wenn die Anwendung TypeScript verwendet, benötigt der Import möglicherweise
eine passende Typdeklaration für `index.js`.

Verwende eine vom Modul mitgelieferte Deklarationsdatei, sofern vorhanden.
Andernfalls erstelle eine Deklaration, die dem **tatsächlichen Export** des
Moduls entspricht. Die benötigte Deklaration hängt vom Exportformat und den
TypeScript-Einstellungen der Anwendung ab.

### 11. Anwendung bauen und Funktion prüfen

1. Starte den normalen Webpack-Build der Anwendung.
2. Behebe gegebenenfalls Fehler zu nicht auflösbaren Imports, fehlenden
   Typdeklarationen oder nicht unterstützten CSS-Imports.
3. Öffne den Modeler mit einem Diagramm, das Pools oder Lanes enthält.
4. Scrolle horizontal und prüfe, ob deren Beschriftungen sichtbar bleiben.
5. Prüfe auch das Verhalten beim Zoomen und bei mehreren Pools und Lanes.

Das Diagramm wird weiterhin wie bisher geladen, nachdem der Modeler mit dem
zusätzlichen Modul erstellt wurde:

```js
await modeler.importXML(xml);
```

Ein zusätzlicher globaler `BpmnJS`-Browser-Build und
`window.StickyLaneLabelsModule` sind für diesen Webpack-Weg nicht erforderlich.

## Lizenz

MIT. Siehe [LICENSE](./LICENSE).
