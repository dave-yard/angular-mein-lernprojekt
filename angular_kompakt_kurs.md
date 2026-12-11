# Angular Kompakt-Kurs: Von „Huch, es klickt!“ zur echten Web-App

Schnapp dir einen Kaffee (oder zwei, falls TypeScript mal wieder streng guckt). In diesem Kurs bauen wir keinen langweiligen Taschenrechner aus den 90ern, sondern einen **Runden- & Werte-Tracker**, der Schritt für Schritt erwachsen wird.

Am Anfang kann er nur bis drei zählen. Dann bekommt er ein Kurzzeit- und Langzeitgedächtnis, zieht in eigene Zimmer um, bekommt einen Türsteher für seine Formulare und telefoniert am Ende sogar mit einem echten Server.

Und keine Sorge: Wenn Angular unterwegs mal rot aufleuchtet und meckert, hat es meistens keinen schlechten Tag, sondern will dir nur sagen: _„Hey, du hast vergessen, die beiden Kabel zusammenzubestecken!“_

---

## Schritt 0: Konsole öffnen & Projekt anlegen (Programmierer zählen anders!)

Bevor wir loslegen, eine kleine Eigenart aus der Entwicklerwelt: **Programmierer fangen fast immer bei `0` an zu zählen!** Egal ob Arrays, Listen oder eben unser Einstieg hier – die `0` ist für uns keine „Nichts“, sondern der offizielle Startschuss. Und weil man schlecht ein Haus einrichten kann, bevor überhaupt das Fundament gegossen ist, starten wir genau hier: mit der Konsole und einem frischen Angular-Projekt.

### 1. Die Werkstatt aufschließen (Konsole & Node.js)

Für alles, was gleich passiert, brauchen wir die **Kommandozeile** (unter Windows z. B. PowerShell oder das Terminal in VS Code, auf Mac/Linux das Terminal).

- **Voraussetzung:** Auf deinem Rechner sollte **Node.js** (inklusive `npm`) installiert sein – das ist quasi der Stromanschluss für unsere JavaScript-/TypeScript-Werkzeuge.

- Öffne deine Konsole und wechsle in den Ordner, in dem deine Programmierprojekte wohnen sollen (z. B. `cd C:\Projekte` oder `cd ~/projekte`).

- Prüfe kurz, ob der Strom fließt:

```powershell
node -v
npm -v
```

Wenn dir hier zwei Versionsnummern entgegenwinken (egal welche genaue Zahl, Hauptsache keine Fehlermeldung), bist du startklar!

### 2. Den Baukasten auspacken (Angular CLI & `ng new`)

Statt jeden Ordner und jede Konfigurationsdatei mühsam von Hand zu basteln, nutzen wir die **Angular CLI** – unseren automatischen Kommandozeilen-Assistenten. Ein Befehl genügt, und er legt uns das komplette Grundgerüst inklusive Werkzeugkasten und lokalem Test-Server fix und fertig auf den Tisch – wie ein Baukasten, bei dem alle Grundplatten schon passend bereitliegen. _(Falls du schon C# oder React kennst: Denk an ein frisches Projekt in Visual Studio – nur dass Angular Router, Formulare und Struktur direkt ab Werk mitbringt.)_

```powershell
# 1. Angular CLI einmalig global installieren
npm install -g @angular/cli

# 2. Ein neues Angular-Projekt anlegen
ng new mein-lernprojekt
# Tipp für die Rückfragen im Terminal:
# - Stylesheet-Format: CSS (oder Tailwind CSS, falls angeboten)
# - SSR / SSG: mit N (No) überspringen – für unseren Start brauchen wir das nicht

# 3. In den neu erzeugten Projektordner wechseln
cd mein-lernprojekt

# 4. Entwicklungs-Server starten
ng serve
```

> **Wichtiger Stolperstein für Einsteiger:** Vergiss 3. (`cd mein-lernprojekt`) nicht! Wenn du `ng serve` noch im übergeordneten Ordner ausführst, guckt Angular dich ratlos an, weil dort noch gar kein Projekt liegt.

### 3. Erster Testlauf & Editor öffnen

- Öffne im Browser `http://localhost:4200`. Wenn dich dort die hübsche Angular-Willkommensseite anlächelt: Alles bestens, der Motor schnurrt!

- Lass das Terminal mit `ng serve` einfach im Hintergrund weiterlaufen (es aktualisiert den Browser später automatisch bei jeder gespeicherten Änderung) und öffne den Ordner `mein-lernprojekt` jetzt in deinem Code-Editor (z. B. **VS Code**).

### Praxisaufgabe 0: Deinen Startplatz herrichten

- [ ] Öffne deine Konsole und wechsle in deinen gewünschten Projektordner.
- [ ] Prüfe mit `node -v`, ob Node.js bereitsteht.
- [ ] Installiere die Angular CLI (`npm install -g @angular/cli`) und erstelle dein Projekt mit `ng new mein-lernprojekt`.
- [ ] Wechsle mit `cd mein-lernprojekt` in den Projektordner, starte mit `ng serve` den Server und prüfe `http://localhost:4200` im Browser.
- [ ] Öffne den Projektordner in VS Code (oder deinem Lieblings-Editor), damit wir in **Schritt 1** direkt in die Dateien schauen können.

## Schritt 1: Tooling, Projektstart & der erste Herzschlag

Bevor wir große Sprünge machen, richten wir unsere kleine Werkstatt ein. Statt jeden Ordner und jede Datei mühsam von Hand zu basteln, nutzen wir die **Angular CLI** – unseren automatischen Kommandozeilen-Assistenten. Ein Befehl genügt, und er legt uns das komplette Grundgerüst inklusive Werkzeugkasten und lokalem Test-Server fix und fertig auf den Tisch – wie ein Baukasten, bei dem alle Grundplatten schon passend bereitliegen. _(Falls du schon C# oder React kennst: Denk an ein frisches Projekt in Visual Studio – nur dass Angular Router, Formulare und Struktur direkt ab Werk mitbringt.)_

### Eine Komponente ist selten allein

Öffne `src/app/app.ts`. Hier wohnt deine Hauptkomponente `App`. Über der Klasse klebt ein `@Component(...)` – ein sogenannter **Decorator** (eine Art Etikett mit Bauanleitung für Angular). Der verrät Angular, wie diese Klasse ticken soll:

```typescript
// src/app/app.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
```

Schauen wir uns die drei wichtigsten Zutaten an:

- **`selector` (Der Rufname):** Unter diesem HTML-Tag-Namen kannst du die Komponente später im Template (.html) einbauen. In `src/index.html` steht `<app-root></app-root>` – genau dort schlüpft deine `App` beim Start hinein. _(Kleiner Merksatz: Wenn du eine Komponente später nur über den Router aufrufst, braucht sie im Template keinen eigenen HTML-Tag – einen Selector hat sie trotzdem. Zum aufrufen muss aber in der @Component der import vorhanden sein)_

- **`templateUrl` (Das Gesicht):** Zeigt auf die HTML-Datei der Komponente. Der Pfad `./app.html` startet immer im selben Ordner wie die `.ts`-Datei. Für winzige Einzeiler geht alternativ `template: '<p>Hallo!</p>'` – aber **entweder** `templateUrl` **oder** `template`, niemals beide gleichzeitig, sonst weiß Angular nicht, wem es glauben soll.

- **`styleUrl` (Das Outfit):** Optionales CSS nur für diese eine Komponente. Wenn du alles über globale Styles oder Tailwind erledigst, darf diese Zeile auch einfach fehlen.

Ja, in `@Component({ ... })` gibt es noch weitere Eigenschaften – viele davon nutzt du im Alltag aber eher selten oder gar nicht.

weitere optionen (um sie mal zu erwähnen):

- **`imports` (Der Werkzeugkasten):** <u>_In diesem Kurs treten TypeScript-Klasse und HTML-Template meistens als unzertrennliches Duo auf – : Immer zu zweit sie sind, ein Logik-Teil und ein Anzeige-Teil._</u> Hier listest du alles auf, was dein HTML-Template an zusätzlichen Bausteinen benutzt – zum Beispiel andere Komponenten (`HeaderComponent`), Router-Helfer (`RouterLink`) oder Pipes (`DatePipe`). Ohne Eintrag im `imports`-Array kennt das Template der Komponente diese fremden Tags und Befehle nicht. _(Kleiner Merksatz: Alles, was du oben in der `.ts`-Datei importierst und später im HTML-Template sichtbar verwenden willst, muss auch hier in das Array eingetragen werden – außer die Komponente wird ausschließlich über den Router geladen.)_ Man könnte auch sagen, hier werden die imports für das Template gesetzt.6

* **`styleUrls` (Mehrere Outfits):** Wie `styleUrl`, nur als Array (`styleUrls: ['./a.css', './b.css']`), falls du mehrere CSS-Dateien trennen willst.

* **`inputs` und `outputs` (Eingänge und Ausgänge):** Alternative Schreibweise für `@Input()` und `@Output()`, wenn du Daten von außen hineinreichen oder Ereignisse nach außen melden willst. In modernem Code nutzt man dafür meist `input()` / `output()` (oder die Dekoratoren) direkt in der Klasse.

* **`providers` (Eigene Helfer/Services):** Legt Services nur für diese Komponente (und ihre Kind-Komponenten) an – jedes Exemplar bekommt dann seine eigene Instanz.

* **`host` (Der Gastgeber):** Steuert Eigenschaften oder Ereignisse direkt auf dem Host-Element selbst (also dem HTML-Tag der Komponente, z. B. Klassen, Attribute oder Klick-Events), statt das über `@HostBinding` / `@HostListener` in der Klasse zu schreiben.

* **`changeDetection` (Wann neu prüfen?):** Legt fest, wann Angular das Template neu überprüft (z. B. `ChangeDetectionStrategy.OnPush` für bessere Performance).

* **`encapsulation` (Wie streng ist das Outfit?):** Steuert, ob Styles auf die Komponente gekapselt bleiben oder durchbrechen dürfen (Standard ist `ViewEncapsulation.Emulated`).

* **`animations` (Bewegung):** Registriert Animationen, die im Template dieser Komponente genutzt werden können.

_(Kleiner Merksatz: Für den Einstieg reichen `selector`, `templateUrl` (oder `template`), `styleUrl` und `imports` fast immer aus – den Rest holst du dir erst dazu, wenn du ihn wirklich brauchst.)_

### Was steckt unter der Motorhaube? (Vite, esbuild & Standalone)

Seit **Angular 17** hat Angular ordentlich Ballast abgeworfen:

- **esbuild & Vite:** Kümmern sich im Hintergrund blitzschnell ums Bauen und den Live-Reload im Browser. Du musst keine `vite.config.ts` selbst zusammenbasteln – die Angular CLI regelt das über `angular.json`.

- **Standalone Components:** Früher musste jede Komponente erst bei einem `NgModule` vorstellig werden und einen Passierschein abholen. Heute sind Komponenten **Standalone** – sie bringen ihre eigenen `imports` einfach selbst mit.

### Projekt anlegen & starten (falls noch nicht in Schritt 0 erledigt)

```powershell
npm install -g @angular/cli
ng new mein-lernprojekt
# Tipp für den Start: Tailwind CSS auswählen, SSR/SSG mit N (No) überspringen

cd mein-lernprojekt
ng serve
```

Ab auf `http://localhost:4200`! _(der Port 4200 kann varrieren)_ Wenn dort zunächst die hübsche Angular-Willkommensseite winkt: Alles bestens, der Motor schnurrt.

### Wichtige Zimmer in `src/app`

- `app.ts`: Das Gehirn deiner Einstiegs-Komponente.
- `app.html`: Das HTML-Gerüst dazu. Bzw. die Bühne, auf der die Komponente ihre Show abzieht. Das was du siehst.
- `app.css`: Lokale CSS-Regeln nur für `App`. Beschreibt wie die Elemente aussehen sollen.
- `app.config.ts`: Der Sicherungskasten der gesamten App – hier schalten wir später Router und HTTP scharf.

> ### Was ist ein `signal`? (Kurz erklärt, bevor wir tippen)
>
> In einer normalen JavaScript- oder TypeScript-Variable (wie `let count = 0`) merkt Angular **nicht** automatisch, wenn sich >der Wert ändert – der Bildschirm würde einfach auf `0` stehen bleiben.
>
> Ein **`signal`** ist deshalb wie ein **intelligenter Behälter (eine kleine Box mit Klingel)**:
>
> 1.  **Wert reinlegen:** Mit `signal(0)` baust du die Box und legst den Startwert `0` hinein.
> 2.  **Wert auslesen:** Mit `count()` (den runden Klammern!) öffnest du die Box und schaust hinein. Gleichzeitig merkt sich >Angular: _„Aha, das HTML interessiert sich für diese Box – falls sich darin etwas ändert, aktualisiere ich genau diese >Stelle!“_
> 3.  **Wert ändern:** Mit `.set(neuerWert)` ersetzt du den Inhalt komplett, mit `.update((alterWert) => ...)` berechnest du >den neuen Wert aus dem alten.
>
> ### Kurzvergleich zu `useState` in React
>
> Die Idee dahinter ist verwandt (reaktiver Zustand, der die Oberfläche aktualisiert), aber die Bedienung fühlt sich anders an:
>
> - **Startwert:** Angular `signal(0)` ↔ React `useState(0)`.
> - **Auslesen:** Bei Signals rufst du die Funktion `count()` auf – bei `useState` nimmst du direkt die Variable `count`.
> - **Ändern:** Signals haben eigene Methoden (`count.set(5)` oder `count.update((n) => n + 1)`). Bei `useState` rufst du die >Setter-Funktion auf (`setCount(5)` oder `setCount((n) => n + 1)`).
> - **Was wird aktualisiert?** Signals verfolgen gezielt, welche Stellen den Wert lesen. In React stößt `setCount` >typischerweise ein Re-Render der gesamten Komponente an.
>
> _(Kleiner Merksatz: `useState` gibt dir ein `[Wert, Setter]`-Paar – ein `signal` ist ein eigener Behälter, den du mit `()` >liest und mit `.set()` / `.update()` änderst.)_

---

### Praxisaufgabe 1: Dein erster reaktiver Zähler mit Signals

Zeit, die Demo-Seite rauszuwerfen und den ersten Klick zum Leben zu erwecken. Dabei schauen wir ganz genau hin, **wo** welcher Code landet, doch vorher: **Signal.

### Was ist eigentlich ein `signal`? (Kurz erklärt, bevor wir tippen)

In einer normalen JavaScript- oder TypeScript-Variable (wie `let count = 0`) merkt Angular **nicht** automatisch, wenn sich der Wert ändert – der Bildschirm würde einfach auf `0` stehen bleiben.

Ein **`signal`** ist deshalb wie ein **intelligenter Behälter (eine kleine Box mit Klingel)**:

1. **Wert reinlegen:** Mit `signal(0)` baust du die Box und legst den Startwert `0` hinein.
2. **Wert auslesen:** Mit `count()` (den runden Klammern!) öffnest du die Box und schaust hinein. Gleichzeitig merkt sich Angular: _„Aha, das HTML interessiert sich für diese Box – falls sich darin etwas ändert, aktualisiere ich genau diese Stelle!“_
3. **Wert ändern:** Mit `.set(neuerWert)` ersetzt du den Inhalt komplett, mit `.update((alterWert) => ...)` berechnest du den neuen Wert aus dem alten.

---

### Praxisaufgabe 1: Dein erster reaktiver Zähler mit Signals

Zeit, die Demo-Seite rauszuwerfen und den ersten Klick zum Leben zu erwecken. Dabei schauen wir ganz genau hin, **wo** welcher Code landet:

1. **Import ergänzen (`src/app/app.ts`, ganz oben):**
   Damit TypeScript überhaupt weiß, was `signal` ist, holst du es oben aus `'@angular/core'` dazu:

   ```typescript
   import { Component, signal } from '@angular/core';
   ```

2. **Signal und Methode in die Klasse schreiben (`src/app/app.ts`):**
   Wichtig: Deine Variablen (Properties) und Funktionen (Methoden) gehören **immer** zwischen die geschweiften Klammern `{ ... }` von `export class App { ... }**` – also **nicht** oben in den `@Component(...)`-Decorator und auch nicht unter die schließende Klammer `}`!

- Lege dort `count = signal(0);` an (das ist ein Klassenfeld – deshalb steht hier **kein** `let` oder `const` davor!).
- Schreibe direkt darunter die Methode `increment()`, die den aktuellen Wert `v` nimmt und um `1` erhöht:

```typescript
// src/app/app.ts
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // Gehört IN die geschweiften Klammern der Klasse (ohne let/const):
  count = signal(0);

  increment() {
    this.count.update((v) => v + 1);
  }
}
```

_(Achte auf das `this.` vor `count`: Innerhalb einer Klassen-Methode greifst du auf eigene Klassenfelder immer mit `this.` zu.)_ 3. **Template anpassen (`src/app/app.html`):**
Lösche den bisherigen Willkommens-Inhalt in `app.html` und ersetze ihn durch deinen Zähler:

- Zeige den Wert mit `{{ count() }}` an. **Wichtig:** Ohne die runden Klammern `()` würde Angular nicht den Inhalt der Signal-Box anzeigen, sondern nur das Signal-Objekt selbst.
- Verpasse einem Button `(click)="increment()"` und beobachte im Browser, wie die Zahl ohne Neuladen hochklettert.

```html
<!-- src/app/app.html -->
<main class="p-8">
  <h1 class="text-2xl font-bold mb-4">Mein Runden-Tracker</h1>

  <p class="text-xl mb-4">Aktueller Stand: {{ count() }}</p>

  <button
    type="button"
    (click)="increment()"
    class="px-4 py-2 rounded bg-sky-600 text-white hover:bg-sky-500"
  >
    +1 Hochzählen
  </button>
</main>
```

### Kurz nachgehakt

- Warum schreiben wir im Template `{{ count() }}` mit runden Klammern statt nur `{{ count }}`?
- Was passiert, wenn du in `app.ts` versehentlich `template` **und** `templateUrl` gleichzeitig angibst?

---

## Schritt 2: Signals weiterdenken & Template-Control-Flow

Nur hochzählen ist auf Dauer ungefähr so spannend wie Farbe beim Trocknen zuzusehen. Jetzt bekommt unser Zähler ein Minus, einen Reset-Knopf und ein erstes Kurzzeitgedächtnis – und das Template lernt, selbst Entscheidungen zu treffen.

### `computed()`, `@if` und `@for` – die neuen Superkräfte

- **`computed()` (Der automatische Taschenrechner / abgeleitetes Signal):** Du willst wissen, ob `count()` gerade ist oder wie groß das Doppelte ist? Speicher das bloß nicht in einem zweiten Signal, das du dann ständig von Hand nachziehen musst! Mit `computed()` erzeugst du ein **abgeleitetes Signal** auf Basis einer Formel – Angular berechnet das Ergebnis nur dann neu, wenn sich die darin gelesenen Signals wirklich geändert haben. Weil der Wert automatisch aus anderen Signals abgeleitet wird, sind hier **kein `.set()` und kein `.update()` möglich** (das Signal ist schreibgeschützt / _read-only_).

```typescript
doubleCount = computed(() => this.count() * 2);
// doubleCount.set(...) oder doubleCount.update(...) geht hier nicht!
```

_(Kleiner Merksatz: `computed()` ist ein reines Ablese-Signal – ändern kannst du es nur indirekt, indem du die Quell-Signals änderst, aus denen es berechnet wird.)_

- **`@if` / `@else` (Die Weiche im HTML):** Statt des alten `*ngIf`-Zaubers schreibst du heute lesbare Blöcke direkt ins Template – fast wie in normalen Programmiersprachen.

- **`@for` / `@empty` (Die Schleife mit eingebautem Leer-Plan):** Wiederholt HTML für jedes Element einer Liste. Und falls die Liste leer ist, springt automatisch `@empty` ein – ganz ohne extra `@if (list.length === 0)`. _Ahnlich wie ein default bei einem switch-case_

  - **Warum `track` Pflicht ist:** Stell dir `@for` wie einen Platzanweiser im Kino vor. Wenn ein Eintrag gelöscht oder verschoben wird, will Angular nicht alle 500 Stühle abreißen und neu aufbauen, sondern genau den einen Stuhl anfassen.
  - Bei Objekten mit eindeutiger ID nimmst du `track item.id`.
  - Bei einfachen Zahlen-Arrays (`number[]`), in denen dieselbe Zahl mehrfach vorkommen kann (z. B. `[5, 5, 5]`), nimmst du `track $index`, damit jede Position <u>eindeutig</u> bleibt.

```html
@if (count() > 5) {
<p>Oha, schon über 5!</p>
} @else {
<p>Noch ganz gemütlich unterwegs...</p>
}

<ul>
  @for (item of history(); track $index) {
  <li>{{ item }}</li>
  } @empty {
  <li>Noch gähnende Leere im Verlauf.</li>
  }
</ul>
```

### Praxisaufgabe 2: Runden- & Zwischenzeit-Tracker

Mach deinen Zähler fit für den Alltag:

1. **Minus & Reset:** Bau einen `-1`-Button (der aber nicht unter `0` rutscht – `Math.max(0, v - 1)` hilft!) und einen `Reset`-Button (`this.count.set(0)`).
2. **Gerade oder ungerade?** Erstelle ein `computed`-Signal `isEven = computed(() => this.count() % 2 === 0)` und zeige mit `@if` / `@else` im Template an, ob die Zahl gerade oder ungerade ist. (%2 ist der klassische Modulo-Operator, der den Rest einer Division liefert. Ist der Rest `0`, ist die Zahl gerade.)
3. **Verlauf merken:**
   - Lege `history = signal<number[]>([])` an.
   - Ein Button **„Wert merken“** hängt den aktuellen `count()`-Wert an das Array an (`this.history.update((list) => [...list, this.count()])` – wir bauen also ein neues Array statt das alte heimlich umzubiegen!).
   - Gib die Liste mit `@for` (inklusive `@empty` und `track $index`) aus.

### Kurz nachgehakt

- Warum nutzen wir beim Hinzufügen `[...list, this.count()]` statt `list.push(...)`? _(Lösungen am Ende des Dokument)_
- Wann greifst du zu `computed()` statt zu einem normalen `signal()`?

---

## Schritt 3: Komponenten zerlegen (`input()` & `output()`)

Deine `app.html` wird langsam voll. Wenn eine Komponente gleichzeitig zählt, rechnet, Listen malt und alles verwaltet, wird es unübersichtlich. Zeit für Arbeitsteilung: Wir lagern die Verlaufsliste in eine eigene Komponente namens `HistoryList` aus. Und erweitern die Function um das löschen einzelner Einträge.

Dafür braucht die neue Komponente zwei Wege nach draußen:

- **`input()` (Daten hinein):** `HistoryList` bekommt die Liste zum Anzeigen übergeben.
- **`output()` (Meldung hinaus):** Wenn jemand auf **×** klickt, meldet `HistoryList` nur die Position (`$index`) nach oben – gelöscht wird dort noch nichts.

### Das Restaurant-Bild (wer macht was?)

- **Eltern-Komponente (`App` = Küchenchef):** Besitzt die Daten (`history()`) und ändert sie (`deleteHistoryItem(...)`). Nur hier wird die Liste wirklich gekürzt.
- **Kind-Komponente (`HistoryList` = Kellner):** Zeigt an, was auf dem Teller liegt (`items()`), und gibt Wünsche/Klicks an die Küche weiter (`removeIndex.emit(...)`).

---

### So sieht `HistoryList` im Code aus

```typescript
// src/app/history-list/history-list.ts
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-history-list',
  templateUrl: './history-list.html',
})
export class HistoryList {
  items = input.required<number[]>();
  removeIndex = output<number>();
}
```

```html
<!-- src/app/history-list/history-list.html -->
<ul>
  @for (item of items(); track $index) {
  <li class="flex items-center justify-between py-1">
    <span>{{ item }}</span>
    <button
      type="button"
      (click)="removeIndex.emit($index)"
      class="px-2 py-0.5 text-sm rounded bg-rose-600 text-white hover:bg-rose-500"
    >
      ×
    </button>
  </li>
  } @empty {
  <li>Noch gähnende Leere im Verlauf.</li>
  }
</ul>
```

---

### Daten rein (`input()`), Events raus (`output()`)

- **`input<T>()` / `input.required<T>()`:** Ein Pflicht- oder Optional-Eingang für Daten von der Eltern-Komponente. Im Kind liest du den Wert wie ein Signal mit runden Klammern: `items()`.
- **`output<T>()`:** Ein Ausgang für Ereignisse. Mit `removeIndex.emit($index)` schickst du den Index nach oben.
- **Merkhilfe für die Klammern:**
- `[eckig]` = Daten gehen **in** die Komponente hinein: `[items]="history()"`
- `(rund)` = Ereignisse kommen **aus** der Komponente heraus: `(removeIndex)="deleteHistoryItem($event)"`

Aufruf in der Eltern-Komponente (`app.html`):

```html
<app-history-list [items]="history()" (removeIndex)="deleteHistoryItem($event)" />

<!-- [items]="history()" Übergibt den Inhalt des Signals history() an die Kind-Komponente -->
<!-- (removeIndex)="deleteHistoryItem($event)" Ruft bei einem removeIndex-Event deleteHistoryItem() mit dem Index ($event) auf -->
```

---

### Praxisaufgabe 3: Die Verlaufsliste zieht in ihre eigene Komponente

1. Lass dir mit der CLI eine neue Komponente erzeugen:

```bash
ng generate component history-list

```

2. Lege in `HistoryList` den Pflicht-Input `items = input.required<number[]>()` und den Output `removeIndex = output<number>()` an.
3. Verschiebe deine `@for`-Schleife nach `history-list.html`, lies dort `items()` statt `history()` und löse beim Klick auf `×` `removeIndex.emit($index)` aus.
4. Importiere `HistoryList` in `app.ts` (und nimm sie dort ins `imports`-Array auf), binde `<app-history-list [items]="history()" (removeIndex)="deleteHistoryItem($event)" />` in `app.html` ein und entferne den Eintrag in `deleteHistoryItem(indexToRemove: number)`:

```typescript
this.history.update((list) => list.filter((_, idx) => idx !== indexToRemove));
```

### Kurz nachgehakt

- Warum darf `HistoryList` das `items()`-Signal nicht selbst überschreiben, sondern meldet nur per `output()` den Index nach oben?
- Was bedeutet der Unterstrich `_` in `.filter((_, idx) => idx !== indexToRemove)`?

---

## Schritt 4: Services, Dependency Injection & `effect()`

Bisher hat unsere App ein echtes Goldfisch-Gedächtnis: Einmal `F5` gedrückt, und alle gemerkten Runden sind futsch. Außerdem wollen wir gleich eine zweite Seite für Statistiken bauen – und die braucht Zugriff auf **denselben** Verlauf!

Genau dafür gibt es **Services** – gemeinsame Daten- und Logik-Zentralen im Hintergrund, auf die jede Komponente zugreifen kann _(wer C# kennt: genau wie ein Singleton im Dependency-Injection-Container)_.

### Zentraler Speicher + automatischer Archivschreiber (`effect()`)

- **`@Injectable({ providedIn: 'root' })`:** - damit sagt Angular: _„Erstelle genau **eine** Instanz dieses Services für die gesamte App und gib sie jedem, der danach fragt.“_

> ### Kurz & knackig: Dieselbe Tasse vs. die gleiche Tasse
>
> - **Was ist überhaupt eine Instanz?** Eine Klasse (wie `CounterStorage`) ist erst einmal nur der **Bauplan** – die fertige, lebende Kopie im Speicher ist die **Instanz**.
> - **Gleiche Tasse:** Zwei Tassen aus demselben Guss sehen gleich aus – sind aber **zwei verschiedene Tassen**. Jede kann separat gefüllt oder geleert werden.
> - **Dieselbe Tasse:** Wenn du nur **eine** Tasse hast und sie an zwei Orten benutzt, greifen beide auf **denselben Inhalt** zu. Wenn du sie leerst, hat niemand mehr was zu trinken.
> - **Alltagsbild Kuchen-WG:** Das Rezept ist die **Klasse**, der gebackene Kuchen die **Instanz**. Mit `providedIn: 'root'` backt Angular **einen** gemeinsamen Kuchen für die ganze WG, und über `inject(CounterStorage)` bekommt jede Seite eine Gabel an genau diesem einen Kuchen.

- **`inject(CounterStorage)`:** Dein Bestellschein in Komponenten (oder anderen Services). Kein langer Konstruktor nötig – du schreibst einfach `private storage = inject(CounterStorage);` als Klassenfeld. Und schon hast du eine Gabel am Kuchen.

- **`effect(() => { ... })`:** Das Gegenstück zu `computed()`. Während `computed()` einen neuen Wert ausrechnet, führt `effect()` eine Aktion nach außen aus (einen sogenannten Seiteneffekt), sobald sich ein darin gelesenes Signal ändert – zum Beispiel den Verlauf als JSON-Text in `localStorage` zu speichern.
  - Wichtig: `effect()` braucht einen sogenannten Injection Context. Den hast du automatisch im `constructor()` oder direkt bei der Initialisierung eines Klassenfelds (`private syncEffect = effect(...)`).
  - Nicht vergessen: `localStorage` kann nur Text (Strings) speichern! Also erst das Signal mit `this.history()` auslesen und dann mit `JSON.stringify(...)` verpacken (und beim Laden mit `JSON.parse(...)` wieder auspacken).
  - **Kurzvergleich zu React (`useEffect`):** Ähnlich wie `useEffect` in React kümmert sich `effect()` um Seiteneffekte wie `localStorage`, Logging oder Netzwerk-Aufrufe. Der Hauptunterschied liegt bei den Abhängigkeiten: Bei `useEffect(() => { ... }, [history])` pflegst du das Dependency-Array selbst – bei `effect()` in Angular merkt sich Angular **automatisch** alle Signals, die beim Ausführen gelesen werden (ohne Dependency-Array). Außerdem läuft `effect()` in Angular nicht als reines Render-Aufräumen/-Nachziehen nach jedem Component-Render, sondern reaktiv auf Signal-Änderungen (und in einem Injection Context).

_(Kleiner Merksatz: `useEffect` braucht ein manuelles `[deps]`-Array, `effect()` merkt sich gelesene Signals automatisch.)_

#### So sieht’s im Code aus

```typescript
// src/app/counter-storage.ts
import { Injectable, effect, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CounterStorage {
  private readonly storageKey = 'history';
  history = signal<number[]>(this.loadFromStorage());

  constructor() {
    effect(() => {
      localStorage.setItem(this.storageKey, JSON.stringify(this.history()));
    });
  }

  add(value: number) {
    this.history.update((list) => [...list, value]);
  }

  removeAt(indexToRemove: number) {
    this.history.update((list) => list.filter((_, idx) => idx !== indexToRemove));
  }

  private loadFromStorage(): number[] {
    const raw = localStorage.getItem(this.storageKey);
    return raw ? (JSON.parse(raw) as number[]) : [];
  }
}
```

### Praxisaufgabe 4: Langzeitgedächtnis per `localStorage`

1. Erstelle den Service mit folgendem Befehl in der Konsole:

   ```powershell
   ng generate service counter-storage
   ```

2. Verwalte `history`, `add(value: number)` und `removeAt(index: number)` im `CounterStorage`-Service.
3. Lade beim Start die vorhandenen Daten aus `localStorage` (und gib `[]` zurück, falls noch nichts gespeichert ist).
4. Speichere Änderungen an `this.history()` per `effect()` im `constructor()` automatisch in `localStorage`.
5. Hole dir `CounterStorage` per `inject(CounterStorage)` in `App` und teste, ob deine Werte nach `F5` brav wieder auftauchen.

> _Kurz sortiert: `inject()` schnappt dir Services und Logik für die TypeScript-Klasse, während `imports` (oben im `@Component`-Decorator, nicht im Konstruktor) deinem HTML verrät, welche eigenen Tags und Direktiven es kennen darf._

### Kurz nachgehakt

- Warum markieren wir `loadFromStorage()` und `storageKey` im Service als `private`?
- Warum gehört `localStorage.setItem(...)` in ein `effect()` und nicht in ein `computed()`?

---

## Schritt 5: Seiten vorbereiten, dann Routing & Navigation

Unsere App wird jetzt zur **SPA (Single Page Application)**. Das heißt: Der Browser lädt die Seite beim Start **ein einziges Mal**. Wenn du danach auf „Statistik“ klickst, tauscht Angular blitzschnell nur den Inhalt in der Mitte aus – ohne weißen Bildschirm, ohne Server-Neuladen und ohne dass dein `CounterStorage` sein Gedächtnis verliert.

Bevor wir aber den Router als Verkehrspolizisten einstellen, richten wir erst einmal sauber zwei eigene „Seiten“-Komponenten ein und testen sie ganz bodenständig direkt im Template.

### Etappe A: Tracker in eine eigene Seite umziehen (noch ohne Router)

1. **Tracker-Seite anlegen:**

   ```powershell
   ng generate component pages/tracker-page
   ```

2. **Code umziehen:** Verschiebe deinen Zähler (Signals, Methoden, HTML, `HistoryList` und `CounterStorage`) aus `App` in `TrackerPage` (`tracker-page.ts` und `tracker-page.html`).
   _Achtung bei den Importpfaden!_ Weil `TrackerPage` jetzt eine Etage tiefer in `src/app/pages/tracker-page/` wohnt, musst du zwei Verzeichnisse `../` hochklettern:

   ```typescript
   import { HistoryList } from '../../history-list/history-list';
   import { CounterStorage } from '../../counter-storage';
   ```

3. **Kurz in `App` einhängen:** Importiere `TrackerPage` in `app.ts` (`imports: [TrackerPage]`) und schreibe in `app.html` vorübergehend nur `<app-tracker-page />`. Läuft alles noch wie vorher?

### Etappe B: Statistik-Seite bauen & kurz Probe stehen lassen

1. **Statistik-Seite anlegen:**

   ```powershell
   ng generate component pages/stats-page
   ```

2. **Direkt-Test im Template:** Tausche in `app.ts` und `app.html` vorübergehend `<app-tracker-page />` gegen `<app-stats-page />` aus.
   _(Warum nicht einfach in `app.ts` `templateUrl: './pages/stats-page/stats-page.html'` ändern? Weil dann zwar das HTML geladen würde, aber die TypeScript-Logik der Klasse `StatsPage` fehlen würde! Eine Komponente ist immer ein Gesamtpaket.)_

3. **Der Aha-Moment:** Im Browser siehst du jetzt die Statistik-Seite – aber du kommst ohne Code-Änderung nicht mehr zurück zum Tracker. Genau dieses Problem löst jetzt der Router! Entferne den direkten `<app-stats-page />`-Aufruf wieder, gleich übernimmt `<router-outlet />`.

### Etappe C: Jetzt übernimmt der Router!

Damit Seitenwechsel per URL (`/` und `/stats`) und Klick funktionieren, spielen drei Dateien zusammen:

#### 1. Der Fahrplan: `src/app/app.routes.ts`

Hier legst du fest, welche URL zu welcher Komponente führt. Angular liest diese Liste **von oben nach unten** und nimmt den ersten Treffer:

```typescript
// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { TrackerPage } from './pages/tracker-page/tracker-page';
import { StatsPage } from './pages/stats-page/stats-page';

export const routes: Routes = [
  { path: '', component: TrackerPage },
  { path: 'stats', component: StatsPage },
  // Die Wildcard '**' fängt alle Tippfehler in der URL ab – MUSS immer ganz unten stehen!
  { path: '**', redirectTo: '' },
];
```

> path: '' ist die StartSeite (http://localhost:4200/), <br>path: 'stats' hierüber findet man in der URL-Leiste im Browser die StatsPage (http://localhost:4200/stats).

- **Kein führender Slash:** Im `routes`-Array schreibst du `'stats'`, nicht `'/stats'`. Der leere String `''` steht für die Startseite (`/`).

> - **Bonus-Wissen (Lazy Loading):** Bei großen Seiten kannst du statt `component: StatsPage` auch `loadComponent: () => import('./pages/stats-page/stats-page').then(m => m.StatsPage)` schreiben – dann wird der Code dieser Seite erst heruntergeladen, wenn wirklich jemand draufklickt.
>
> ### Vorteile
>
> - **Kleineres Initial-Bundle:** Der Code der Seite landet nicht im ersten Bundle beim Start der App, sondern in einem eigenen Chunk. Das verkürzt oft die anfängliche Ladezeit (`First Contentful Paint` / `Time to Interactive`).
> - **Nur laden, was genutzt wird:** Seiten wie Admin-Bereiche, komplexe Statistiken oder seltene Unterseiten werden gar nicht erst heruntergeladen, wenn der Nutzer sie nie aufruft.
> - **Feingranular als `loadChildren`:** Du musst nicht gleich ein ganzes Feature-Set oder einen ganzen Route-Baum kapseln, sondern kannst gezielt einzelne große Komponenten verzögert laden.
> - **Gute Basis für Code-Splitting:** Schwere Abhängigkeiten (z. B. Chart-Bibliotheken, Editoren oder große Tabellen), die nur auf dieser Seite stecken, wandern automatisch mit in den Lazy-Chunk.
>
> ### Nachteile
>
> - **Kurze Verzögerung beim ersten Öffnen:** Beim allerersten Klick auf die Route muss der Browser den Chunk erst nachladen und parsen. Bei langsamer Verbindung oder großen Chunks merkt man das – ein Router-Loading-Indikator hilft hier.
> - **Fehleranfälligkeit bei Deployments / Netzwerk:** Schlägt der Chunk-Download fehl (z. B. Netzwerkabbruch oder nach einem neuen Deployment, wenn alte Chunk-Hashes nicht mehr existieren), wirft die Navigation einen Fehler, den du sauber abfangen solltest.
> - **Mehr Setup bei vielen kleinen Seiten:** Für winzige Komponenten lohnt sich der Overhead kaum – viele Mini-Chunks können durch HTTP-Requests und Bundle-Grenzen sogar suboptimal sein.
> - **Etwas weniger statische Sichtbarkeit im Code:** Der Import passiert dynamisch zur Laufzeit statt als direkter statischer >Import; IDEs und Refactorings funktionieren zwar meist gut, aber die Abhängigkeit ist indirekter.
>
> ### Faustregel
>
> Für **große oder selten besuchte Seiten** (wie `StatsPage` mit schweren Modulen) ist `loadComponent` meist ein klarer Gewinn. Für **kleine, sofort benötigte Seiten** (wie Login oder Startseite) bringt es wenig bis gar nichts.

#### 2. Der Anschluss im Sicherungskasten: `src/app/app.config.ts`

Hier schaltest du den Router mit `provideRouter(routes)` für die App scharf:

```typescript
// src/app/app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes)],
};
```

#### 3. Die Bühne & die Wegweiser: `src/app/app.ts` und `src/app/app.html`

In `app.html` bleibt alles stehen, was auf **jeder** Seite sichtbar sein soll (z. B. die Navigationsleiste `<nav>` ). <br>Dort, wo die jeweiligen Seiten angezeigt werden sollen, setzt du den Platzhalter `<router-outlet />`.

- **Wichtig für Links (beim routing):** Nimm niemals `<a href="/stats">`, sonst lädt der Browser die komplette Seite neu! Mit `routerLink="/stats"` fängt Angular den Klick ab und wechselt die Seite intern.
- **Der exact: true-Trick:** Ohne [routerLinkActiveOptions]="{ exact: true }" passt routerLink="/" auch auf Pfade wie /stats und bleibt dauerhaft aktiv. Mit exact: true gilt er nur exakt für / `[routerLinkActiveOptions]="{ exact: true }"`.

```typescript
// src/app/app.ts
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
```

```html
<!-- src/app/app.html -->
<div class="min-h-screen bg-slate-900 text-slate-100">
  <nav class="flex gap-6 px-6 py-4 bg-slate-950 border-b border-slate-800">
    <a
      routerLink="/"
      routerLinkActive="text-sky-400 font-semibold"
      [routerLinkActiveOptions]="{ exact: true }"
      class="hover:text-sky-300 transition-colors"
    >
      Tracker
    </a>
    <a
      routerLink="/stats"
      routerLinkActive="text-sky-400 font-semibold"
      class="hover:text-sky-300 transition-colors"
    >
      Statistik
    </a>
  </nav>

  <main class="p-6 max-w-2xl mx-auto">
    <router-outlet />
  </main>
</div>
```

### Praxisaufgabe 5: Statistik-Seite mit Live-Auswertung fertigstellen

Richte das Routing wie oben ein und baue in `StatsPage` die Kennzahlen aus `CounterStorage` ein:

1. Injiziere `CounterStorage` in `StatsPage` (`private storage = inject(CounterStorage)`).
2. Berechne per `computed()` aus `this.storage.history()`:
   - `totalCount`: Anzahl der Einträge (`list.length`)
   - `maxValue`: Größter Wert – **Falle vermeiden:** `Math.max(...[])` ergibt in JavaScript `-Infinity`! Prüfe also vorher `list.length > 0 ? Math.max(...list) : null`.
   - `minValue`: Kleinster Wert (`list.length > 0 ? Math.min(...list) : null`, sonst käme `+Infinity` heraus).
   - `averageValue`: Durchschnitt auf 2 Nachkommastellen gerundet (`Number((sum / list.length).toFixed(2))`), bei leerer Liste `null`.
3. Zeige in `stats-page.html` per `@if (totalCount() === 0)` einen freundlichen Hinweis und im `@else`-Block die vier Kennzahlen-Karten an.
4. Teste das Wechselspiel: Merk dir im Tracker ein paar Zahlen, klick auf „Statistik“, lösch im Tracker wieder eine Zahl und schau, wie die Statistik live mitrechnet!

### Kurz nachgehakt *die Antworten stehen ganz am Ende

- Warum wäre der Link `routerLink="/"` auf `/stats` ohne `[routerLinkActiveOptions]="{ exact: true }"` ebenfalls aktiv markiert?
- Warum behalten deine gespeicherten Werte ihren Zustand beim Wechsel zwischen `/` und `/stats`, obwohl `TrackerPage` dabei zerstört und neu erzeugt wird?

---

## Schritt 6: Formulare, Validierung & die drei Formular-Welten

Bisher speichern wir nur nackte Zahlen. Was war die `42` noch gleich? Die Anzahl der Kaffeetassen oder die beste Rundenzeit? Zeit, jedem Eintrag einen Namen zu geben – und einen **Türsteher** einzustellen, der leere oder unsinnige Eingaben gar nicht erst durchlässt!

### Welche Formular-Variante nutzen wir hier?

In diesem Kurs setzen wir auf **Reactive Forms** (`ReactiveFormsModule`). Dabei definierst du den Bauplan des Formulars typsicher in TypeScript, statt wild im HTML herumzuraten, weil alles überladen ist – das passt perfekt zu unserem Architekturstil mit klarer Trennung zwischen TypeScript-Logik und Template.

Keine Sorge, falls sich der Zusammenbau anfangs wie IKEA ohne Anleitung anfühlt: Du brauchst dafür **keine dritte Geheimdatei**. Das Ganze ist lediglich ein Zwei-Dateien-Team aus deiner **Komponenten-Logik (`.ts`)** und deinem **HTML-Template (`.html`)**:

- **`FormGroup`:** Das ganze Formular (unser Klemmbrett in der `.ts`-Datei).
- **`FormControl`:** Ein einzelnes Eingabefeld auf dem Klemmbrett (mit Startwert und Regeln, auch in der .ts).
- **`Validators`:** Unsere Türsteher – sie entscheiden, wer reindarf und wer draußen bleibt:
- `Validators.required` – Kein Eintritt ohne Namen.
- `Validators.minLength(3)` – „Hi“ reicht nicht, mindestens 3 Zeichen bitte.
- `Validators.maxLength(30)` – Wir wollen ein Label, keinen Roman.
- `Validators.min(1)` / `Validators.max(100)` – Perfekt für Zahlenfelder (damit niemand `-5` Kaffeetassen trinkt).
- `Validators.pattern(/^[a-zA-ZäöüÄÖÜß\s-]+$/)` – Für Spezialfälle, wenn Emojis oder Sonderzeichen Hausverbot haben.

#### So sieht’s im Code aus (Reactive Forms)

**1. Die Logik & der Bauplan (`tracker-page.ts`)**

```typescript
// Datei: tracker-page.ts (Hier steht das Klemmbrett mit allen Regeln)
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CounterStorage } from '../../counter-storage';

@Component({
  selector: 'app-tracker-page',
  imports: [ReactiveFormsModule],
  templateUrl: './tracker-page.html', // <-- Hier verknüpft Angular die HTML-Datei (Template)
})
export class TrackerPage {
  private storage = inject(CounterStorage);
  count = signal(0);

  // Unser Klemmbrett heißt "form" -> genau diesen Namen nutzt gleich [formGroup]="form" im HTML
  form = new FormGroup({
    // Das Feld heißt "label" -> genau diesen Namen nutzt gleich formControlName="label" im HTML
    label: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3), Validators.maxLength(30)],
    }),
  });

  onSubmit() {
    if (this.form.invalid) return;
    const { label } = this.form.getRawValue();
    this.storage.add({
      id: crypto.randomUUID(),
      label: label.trim(),
      value: this.count(),
      createdAt: new Date().toISOString(),
    });
    this.form.reset();
  }
}
```

**2. Das Template (`tracker-page.html`)**

- **`[formGroup]` & `formControlName`:** Die Steckverbindungen im HTML (`.html`-Datei). Sie greifen direkt auf das Klemmbrett aus deiner `.ts`-Datei zu – ohne extra Datei dazwischen.

```html
<!-- Datei: tracker-page.html (dockt direkt an tracker-page.ts an) -->

<!-- [formGroup]="form" stöpselt dieses Formular an "form" aus der .ts-Datei -->
<form [formGroup]="form" (ngSubmit)="onSubmit()" class="flex flex-col gap-2">
  <div class="flex gap-2">
    <!-- formControlName="label" stöpselt dieses Input-Feld an "label" auf dem Klemmbrett -->
    <input
      type="text"
      formControlName="label"
      placeholder="z. B. Kaffeetassen"
      class="px-3 py-2 rounded bg-slate-800 border border-slate-700"
    />
    <button
      type="submit"
      [disabled]="form.invalid"
      class="px-4 py-2 rounded bg-sky-500 text-slate-950 font-semibold disabled:opacity-40"
    >
      Wert merken
    </button>
  </div>

  <!-- Der Türsteher meldet sich, sobald das Feld angefasst wurde, aber die Regeln nicht erfüllt -->
  @if (form.controls.label.invalid && form.controls.label.touched) {
  <p class="text-sm text-rose-400">Bitte mindestens 3 und maximal 30 Zeichen eingeben.</p>
  }
</form>
```

---

> ### Blick über den Tellerrand: Die drei Formular-Setups in Angular
>
> Angular kennt nicht nur einen Weg für Formulare, sondern gleich drei _(stand Dezember 2026)_ – alle aus der `@angular/>forms`-Familie, aber mit ganz unterschiedlichem Charakter:
>
> #### 1. Reactive Forms (`ReactiveFormsModule`) – _Das Präzisions-Klemmbrett in TypeScript aktuell am verbreitesten_
>
> - **Prinzip:** Du baust `FormGroup` und `FormControl` explizit in TypeScript und hängst sie per `[formGroup]` und `formControlName` ins HTML.
> - **Vergleich:** Wie ein Pilot mit Checkliste im Cockpit – du hast volle Kontrolle über jeden Zustand, kannst alles super per Unit-Test prüfen und komplexe dynamische Formulare sauber steuern.
>
> #### 2. Template-Driven Forms (`FormsModule`) – _Der Direkt-Draht ins HTML, alte Variante_
>
> - **Prinzip:** Du arbeitest direkt im Template mit `[(ngModel)]` und HTML-Validatoren (`required`, `minlength="3"`). Angular baut die zugehörigen Controls unsichtbar im Hintergrund.
> - **Vergleich:** Wie ein Schnellkochtopf für einfache Gerichte – für ein einzelnes Suchfeld blitzschnell geschrieben, aber bei verschachtelten Formularen verlierst du im HTML schneller den Überblick. Da alles in einer Datei passiert, ist die Typ-Sicherheit eher locker. Die Unit-Tests sind schwieriger, weil die Logik im Template steckt. Und du suchst ewig nach dem richtigen `#labelCtrl="ngModel"`-Alias, um den Feldzustand abzufragen.
>
> #### 3. Signal Forms (`@angular/forms/signals`) – _Die Signal-native Synchronisation (ab Angular v21+), neuste Version_
>
> - **Prinzip:** Statt klassischer `FormControl`-Objekte nutzt du `form(...)` und die `FormField`-Direktive aus `@angular/forms/signals` (siehe offizieller Guide: `angular.dev/guide/forms/signals/overview`). Formular-Modell, Validierungs-Schemas (z. B. mit `required`, `minLength`) und UI-Inputs sind direkt über Signals typsicher miteinander verzahnt.
> - **Vergleich:** Wie ein modernes Smart-Home mit echten Sensoren statt Kabelsalat – Modell, Feldzustand (`valid()`, `touched()`, `errors()`) und Input-Element laufen ohne manuelle Brücken im Gleichschritt. Auch hier werden sowohl die .ts-Logik als auch das Template sauber getrennt, aber die Bindings sind typsicherer und kompakter als bei klassischen Reactive Forms. Außerdem entfällt der Boilerplate-Code für `FormGroup` und `FormControl` – du definierst nur noch das Signal-Modell und die Validierungsregeln. Bis sich das etabliert hat, ist Reactive Forms aber noch die verbreitetere Wahl.

| Merkmal                       | Reactive Forms _(hier genutzt)_      | Template-Driven Forms             | Signal Forms (`@angular/forms/signals`)    |
| :---------------------------- | :----------------------------------- | :-------------------------------- | :----------------------------------------- |
| **Import in Komponente**      | `ReactiveFormsModule`                | `FormsModule`                     | `FormField` (aus `@angular/forms/signals`) |
| **Wo entsteht das Formular?** | Explizit in TypeScript (`FormGroup`) | Hauptsächlich im HTML (`ngModel`) | Signal-Modell + `form(...)` in TypeScript  |
| **Template-Verdrahtung**      | `[formGroup]` & `formControlName`    | `[(ngModel)]` & `name="..."`      | `[formField]="entryForm.label"`            |
| **Typ-Sicherheit**            | Hoch (mit `nonNullable: true`)       | Eher locker / template-zentriert  | Sehr hoch (typsichere Schemas & Bindings)  |
| **Beste Wahl für**            | Strukturierte/dynamische Formulare   | Sehr simple Formulare             | Neue Signal-Apps (ab Angular v21+)         |

> ### Was würde sich bei unserem Formular mit den anderen Setups ändern?

> Angenommen, wir würden genau dasselbe `label`-Feld mit einem der anderen Ansätze umsetzen:

> - **Umstieg auf Template-Driven Forms (`FormsModule`):**
>   _Falls du es mal ausprobieren willst_
>
> 1.  Du ersetzt `ReactiveFormsModule` durch `FormsModule`.
> 2.  Statt `new FormGroup(...)` reicht ein einfaches Property oder Signal `label = ''` in der Klasse.
> 3.  Im HTML bindest du `<input [(ngModel)]="label" name="label" required minlength="3" #labelCtrl="ngModel" />`.
> 4.  Statt `form.controls.label.touched` prüfst du `labelCtrl.invalid && labelCtrl.touched`, und zum Zurücksetzen nutzt du eine Formular-Referenz `#entryForm="ngForm"` mit `entryForm.resetForm()`.

> - **Umstieg auf Signal Forms (`@angular/forms/signals`, ab Angular v21+):**
>   _Falls du es mal ausprobieren willst_
>
> 1.  Du importierst `form`, `FormField` und Validatoren wie `required` / `minLength` aus `@angular/forms/signals` und packst >`FormField` in `imports: [FormField]`.
> 2.  Statt `FormGroup` definierst du ein Signal-Modell (`entryModel = signal({ label: '' })`) und erzeugst daraus per >`entryForm = form(this.entryModel, (schema) => { required(schema.label); minLength(schema.label, 3); })` das Signal-Formular.
> 3.  Im HTML ersetzt du `formControlName="label"` durch `[formField]="entryForm.label"`.
> 4.  Feldzustände liest du direkt als Signals (`entryForm.label().invalid() && entryForm.label().touched()`) und beim Reset setzt du einfach `this.entryModel.set({ label: '' })` zurück.

---

### Praxisaufgabe 6: Benannte Einträge erfassen (Reactive Forms)

1. **Datenmodell aufwerten:** Erstelle ein Interface (z. B. in `src/app/models/history-entry.ts` oder direkt in `counter-storage.ts`):

   ```typescript
   export interface HistoryEntry {
     id: string;
     label: string;
     value: number;
     createdAt: string;
   }
   ```

   Passe `CounterStorage`, `HistoryList` (inklusive `track entry.id` in `@for`!) und `StatsPage` (`entry.value` beim Rechnen nutzen!) auf `HistoryEntry[]` an. Für `id` kannst du einfach `crypto.randomUUID()` nutzen. _(Tipp: Falls noch alte Zahlen im `localStorage` liegen, einmal im Browser-DevTools-Tab „Application -> Local Storage“ löschen!)_

2. **Formular bauen:** Importiere `ReactiveFormsModule` in `TrackerPage` und lege eine `FormGroup` mit einem Pflichtfeld `label` (mindestens 3 Zeichen) an.
3. **Türsteher aktivieren:**
   - Sperre den Speicher-Button mit `[disabled]="form.invalid"`.
   - Zeige eine freundliche rote Hinweiszeile erst dann an, wenn der Nutzer das Feld schon angeklickt und wieder verlassen hat (`touched`).

### Kurz nachgehakt

- Warum nervt es Nutzer, wenn wir `touched` weglassen und sofort beim Laden der Seite rote Fehlermeldungen anzeigen?
- Welchen Vorteil bringt `nonNullable: true` beim `FormControl`, wenn du später `this.form.reset()` aufrufst?
- Was ist der Hauptunterschied zwischen **Reactive Forms** und **Signal Forms** bei der Frage, wie der Formularzustand gespeichert wird?

---

## Schritt 7: HTTP-Requests, APIs & `toSignal()`

Jetzt wagt sich unsere App vor die Haustür ins Internet! Wir fragen eine echte REST-API nach Daten.

Dabei gilt eine goldene Regel für alle Netzwerk-Anfragen: **Das Internet ist kein Sofort-Automat.** Manchmal dauert die Antwort zwei Sekunden (Ladezustand), manchmal ist der Server im Feierabend (Fehlerzustand), und im besten Fall kommen die Daten sauber an (Erfolgszustand). Eine gute Oberfläche fängt alle drei Fälle ab.

### `HttpClient`, Observables & der Brückenschlag zu Signals

- **Aktivieren in `app.config.ts`:** Genau wie beim Router trägst du `provideHttpClient()` in das `providers`-Array ein.
- **`HttpClient` injizieren:** `private http = inject(HttpClient);` – und schon kannst du `this.http.get<Todo[]>(url)` aufrufen.
- **Observable vs. Signal:** `HttpClient` liefert aus Tradition ein RxJS-`Observable` zurück (quasi einen Datenstrom, den man abonnieren muss). Damit du im Template trotzdem entspannt mit Signals arbeiten kannst, gibt es zwei bequeme Wege:
  1. **Explizit mit Lade-/Fehler-Signals:** Du verwaltest `todos = signal<Todo[]>([])`, `isLoading = signal(true)` und `error = signal<string | null>(null)` und befüllst sie im `.subscribe({ next: ..., error: ... })`.
  2. **Deklarativ per `toSignal()` / `httpResource()`:** Mit `toSignal(this.todoApi.getTodos(), { initialValue: [] })` aus `@angular/core/rxjs-interop` verwandelst du ein Observable direkt in ein Signal (und Angular kümmert sich automatisch ums Abbestellen beim Zerstören der Komponente!). Für moderne deklarative HTTP-Abfragen bietet Angular außerdem `httpResource()`.

#### So sieht’s im Code aus

```typescript
// src/app/app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes), provideHttpClient()],
};
```

```typescript
// src/app/services/todo-api.ts
import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

@Injectable({ providedIn: 'root' })
export class TodoApi {
  private http = inject(HttpClient);

  getTodos() {
    return this.http.get<Todo[]>('https://jsonplaceholder.typicode.com/todos?_limit=10');
  }
}
```

### Praxisaufgabe 7: Externe Todos laden & alle Zustände abfangen

1. Trage `provideHttpClient()` in `app.config.ts` ein.
2. Erstelle einen Service `TodoApi`, der über `HttpClient` die ersten 10 Todos von `https://jsonplaceholder.typicode.com/todos?_limit=10` abruft.
3. Lege eine neue Seite `pages/todos-page` an, hänge sie unter `/todos` in `app.routes.ts` ein und ergänze einen Link in deiner Navigation in `app.html`.
4. Lade die Daten beim Start der `TodosPage` (z. B. im `constructor()`), verwalte `isLoading = signal(true)`, `error = signal<string | null>(null)` und `todos = signal<Todo[]>([])` und baue im Template drei klare Ansichten mit `@if` / `@else if` / `@else`:
   - **Lädt noch:** „Lade Aufgaben vom Server...“
   - **Fehler (z. B. URL kurz absichtlich vertippen zum Testen!):** Freundliche Fehlermeldung
   - **Erfolg:** Schicke Liste mit `@for (todo of todos(); track todo.id)`

### Kurz nachgehakt

- Warum ist es eine super Idee, beim Testen die API-URL einmal absichtlich falsch zu schreiben?
- Warum lagern wir `http.get(...)` in einen eigenen Service aus, statt die URL direkt in `TodosPage` zu hartcodieren?

---

## Antworten auf die Fragen am Ende der Schritte

Die Antworten sind als Erklärung und Orientierung gedacht – nicht als einzig mögliche Formulierung. Die jeweilige Frage steht noch einmal dabei, damit du sie schnell dem passenden Schritt zuordnen kannst.

### Schritt 1: Tooling, Projektstart & der erste Herzschlag

**Frage 1: Warum schreiben wir im Template `{{ count() }}` mit runden Klammern statt nur `{{ count }}`?**  
**Antwort:** `count` ist ein Signal. Mit `count()` lesen wir den aktuellen Wert aus dem Signal. Ohne Klammern würde das Template nicht den Zählerstand, sondern nur die Signal-Funktion selbst anzeigen.

**Frage 2: Was passiert, wenn du in `app.ts` versehentlich `template` und `templateUrl` gleichzeitig angibst?**  
**Antwort:** Angular erwartet genau eine Quelle für das Template: entweder HTML direkt in `template` oder eine externe Datei über `templateUrl`. Beides gleichzeitig ist eine ungültige Konfiguration und führt zu einem Fehler.

### Schritt 2: Signals weiterdenken & Template-Control-Flow

**Frage 1: Warum nutzen wir beim Hinzufügen `[...list, this.count()]` statt `list.push(...)`?**  
**Antwort:** Der Spread-Ausdruck erzeugt ein neues Array. Dadurch erkennt das Signal die Änderung zuverlässig. `push()` verändert dagegen das bestehende Array, ohne dessen Referenz zu ändern; Angular könnte die Änderung deshalb nicht als neuen Signalwert erkennen.

**Frage 2: Wann greifst du zu `computed()` statt zu einem normalen `signal()`?**  
**Antwort:** Verwende `computed()`, wenn ein Wert aus anderen Signals abgeleitet werden kann, etwa „gerade oder ungerade“. Ein normales `signal()` eignet sich für einen eigenständigen Zustand, der direkt geändert wird, etwa den Zählerstand.

### Schritt 3: Komponenten zerlegen (`input()` & `output()`)

**Frage 1: Warum darf `HistoryList` das `items()`-Signal nicht selbst überschreiben, sondern meldet nur per `output()` den Index nach oben?**  
**Antwort:** Die Eltern-Komponente besitzt und verwaltet den Verlauf. `HistoryList` bekommt die Daten als Input und meldet über den Output nur, was passieren soll. So bleibt die Quelle der Wahrheit an einer Stelle und die Liste muss keinen fremden Zustand verändern.

**Frage 2: Was bedeutet der Unterstrich `_` in `.filter((_, idx) => idx !== indexToRemove)`?**  
**Antwort:** Der erste Parameter von `filter()` wäre das aktuelle Element. Da wir es hier nicht brauchen, heißt er `_`. Der zweite Parameter `idx` enthält den Index, den wir zum Entfernen vergleichen.

### Schritt 4: Services, Dependency Injection & `effect()`

**Frage 1: Warum markieren wir `loadFromStorage()` und `storageKey` im Service als `private`?**  
**Antwort:** Beides sind interne Hilfsmittel des Services und sollen nicht Teil seiner öffentlichen Schnittstelle sein. Andere Klassen sollen den Service über seine dafür vorgesehenen Daten und Methoden verwenden.

**Frage 2: Warum gehört `localStorage.setItem(...)` in ein `effect()` und nicht in ein `computed()`?**  
**Antwort:** `computed()` berechnet einen Wert aus Signals und soll dabei keine Nebenwirkungen auslösen. `localStorage.setItem(...)` verändert dagegen etwas außerhalb der Signalwelt – genau für solche Aktionen ist `effect()` gedacht.

### Schritt 5: Seiten vorbereiten, dann Routing & Navigation

**Frage 1: Warum wäre der Link `routerLink="/"` auf `/stats` ohne `[routerLinkActiveOptions]="{ exact: true }"` ebenfalls aktiv markiert?**  
**Antwort:** `routerLinkActive` prüft standardmäßig auch auf Teilübereinstimmungen. Der Root-Pfad `/` passt damit ebenfalls zu einer URL wie `/stats`. `exact: true` verlangt stattdessen eine exakte Übereinstimmung mit `/`.

**Frage 2: Warum behalten deine gespeicherten Werte ihren Zustand beim Wechsel zwischen `/` und `/stats`, obwohl `TrackerPage` dabei zerstört und neu erzeugt wird?**  
**Antwort:** Der Verlauf liegt im `CounterStorage`-Service und nicht in der Seiten-Komponente. Ein mit `providedIn: 'root'` bereitgestellter Service bleibt app-weit bestehen, während Angular die jeweilige Route-Komponente beim Seitenwechsel austauscht.

### Schritt 6: Formulare, Validierung & die drei Formular-Welten

**Frage 1: Warum nervt es Nutzer, wenn wir `touched` weglassen und sofort beim Laden der Seite rote Fehlermeldungen anzeigen?**  
**Antwort:** Beim ersten Anzeigen hat der Nutzer noch gar keine Gelegenheit gehabt, etwas einzugeben. Sofortige Fehlermeldungen wirken daher wie ein Vorwurf für einen Fehler, den er noch nicht machen konnte. `touched` hilft, Hinweise erst nach der Interaktion einzublenden.

**Frage 2: Welchen Vorteil bringt `nonNullable: true` beim `FormControl`, wenn du später `this.form.reset()` aufrufst?**  
**Antwort:** Ein nicht-nullbares Control wird beim Zurücksetzen auf seinen Startwert zurückgesetzt, statt `null` anzunehmen. Dadurch bleibt auch der TypeScript-Typ des Feldwerts ohne `null`.

**Frage 3: Was ist der Hauptunterschied zwischen Reactive Forms und Signal Forms bei der Frage, wie der Formularzustand gespeichert wird?**  
**Antwort:** Reactive Forms kapseln Werte und Validierungszustände in klassischen `FormGroup`- und `FormControl`-Instanzen. Signal Forms (ab Angular v21+) bauen stattdessen direkt auf einem Signal-Datenmodell auf und synchronisieren Werte, Schemas und Feldzustände als Signals über die `FormField`-Direktive.

### Schritt 7: HTTP-Requests, APIs & `toSignal()`

**Frage 1: Warum ist es eine super Idee, beim Testen die API-URL einmal absichtlich falsch zu schreiben?**  
**Antwort:** So testest du nicht nur den Erfolgsfall, sondern auch, ob deine App einen Netzwerkfehler erkennt und verständlich anzeigt. Eine gute Fehleransicht sollte nicht erst dann auffallen, wenn ein echter Server ausfällt.

**Frage 2: Warum lagern wir `http.get(...)` in einen eigenen Service aus, statt die URL direkt in `TodosPage` zu hartcodieren?**  
**Antwort:** Der Service bündelt den Zugriff auf die API an einer Stelle. Dadurch kann die Seite sich auf die Darstellung konzentrieren, und URL oder Ladeverhalten lassen sich leichter wiederverwenden, testen und später ändern.
