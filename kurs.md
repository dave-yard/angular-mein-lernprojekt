# Angular Kompakt-Kurs: Vom Klick zum kleinen Web-Abenteuer

Wir bauen zusammen einen kleinen Tracker. Am Anfang kann er nur zählen. Dann bekommt er ein Gedächtnis, eigene Seiten, ein Formular und schließlich Kontakt zur Außenwelt. Unterwegs begegnen uns Standalone Components, Signals, Services, Routing und HTTP – nicht als Vokabeltest, sondern weil unser Tracker sie braucht.

Die Idee: In jedem Schritt kommt ein Baustein dazu. Wenn etwas hakt, ist das kein Plot-Twist, sondern meistens Angular, das uns auf eine fehlende Verbindung hinweist.

---

<div style="page-break-before: always;"></div>

## Schritt 1: Tooling, Projektstart & Grundstruktur

Noch ist die Bühne leer. Wir bauen das Fundament und geben der App ihren ersten Herzschlag: einen Zähler, der auf einen Klick reagiert.

### Erklärung: Vite & Build-System in Angular

Seit **Angular 17** nutzt die Angular CLI für neue Projekte standardmäßig das moderne `application`-Build-System. Du musst dafür keine Werkzeugkiste von Hand verdrahten:

- **esbuild** ist der flinke Motor, der deinen Code baut.
- **Vite** liefert den lokalen Entwicklungsserver und aktualisiert die App bei Änderungen schnell (HMR).
- Die **Angular CLI** (`ng new`, `ng serve`, `ng build`) koordiniert das Ganze über `angular.json`. Eine eigene `vite.config.ts` brauchst du hier nicht.
- **Standalone Components** sind der Standard: Für den Einstieg gibt es keine `NgModule`-Verwaltung und kein `app.module.ts`, das erst geweckt werden muss.

### Projekt anlegen & starten

```powershell
npm install -g @angular/cli
ng new mein-lernprojekt
# Empfehlung für den Einstieg: Tailwind CSS wählen, SSR/SSG mit N (No) überspringen

cd mein-lernprojekt
ng serve
```

Die App läuft anschließend unter `http://localhost:4200`. Falls der Browser zunächst nur die Angular-Startseite zeigt: alles nach Plan – unser Tracker ist noch nicht eingezogen.

### Wichtige Dateien in `src/app`

Hier wohnt die App. Die wichtigsten Räume sind:

- `app.ts`: Root-Komponente (`App`). Enthält den `@Component`-Decorator und die TypeScript-Logik.
- `app.html`: Das HTML-Template der Komponente.
- `app.css`: Lokales Stylesheet der Komponente (inkl. Tailwind-Support).
- `app.config.ts`: Zentrale App-Konfiguration (z. B. Router, HTTP-Client, globale Provider).

### Praxisaufgabe 1: Erster reaktiver Counter mit Signals

Zeit für den ersten sichtbaren Erfolg. Baue in `app.ts` und `app.html` einen einfachen Zähler:

1. Erstelle in `app.ts` ein Signal `count = signal(0)` sowie eine Methode `increment()`, die den Wert über `this.count.update((v) => v + 1)` erhöht.
2. Gib den Wert im Template per `{{ count() }}` aus (Signals werden zum Lesen wie Funktionen aufgerufen).
3. Binde einen Button mit `(click)="increment()"` und teste den Live-Reload im Browser.

### Zum Nachdenken

- Was muss Angular wissen, damit ein Klick auf den Button die Methode in `app.ts` aufrufen kann?
- Was ist der Unterschied zwischen dem Signal `count` und seinem aktuellen Wert `count()`?

---

<div style="page-break-before: always;"></div>

## Schritt 2: Signals weiterdenken & Template-Control-Flow

Ein Zähler ohne Gedächtnis ist schnell einsam. Jetzt lernt er Minus, Reset und Verlauf – und das Template entscheidet passend zum aktuellen Zustand, was angezeigt wird.

### Erklärung: `computed()`, `@if` und `@for`

- **`computed()`:** Ein abgeleitetes Signal – wie eine Anzeige, die sich selbst neu berechnet, sobald sich ihre Grundlage ändert. Kein zweites Signal, das du von Hand auf dem Laufenden halten musst.
- **`@if` / `@else`:** Die Abzweigung im Template: Wenn die Bedingung stimmt, zeige dies; sonst zeige das. Das ist der moderne Kontrollfluss anstelle von `*ngIf`.
- **`@for` / `@empty`:** Die Wiederholungsschleife fürs Template (anstelle von `*ngFor`). Mit `track` kann Angular einen Eintrag seinem DOM-Element zuordnen und gezielt aktualisieren, statt die ganze Gästeliste neu aufzubauen.
  - Bei Objekten mit ID: `track item.id`
  - Bei primitiven Arrays ohne eigene ID (z. B. `number[]`): `track $index` (oder Wrapper-Objekte mit `crypto.randomUUID()` nutzen, wenn Einträge umsortiert oder mittendrin gelöscht werden).

#### Syntax-Beispiel

```typescript
doubleCount = computed(() => this.count() * 2);
```

```html
@if (count() > 5) {
<p>Über 5!</p>
} @else {
<p>Noch klein...</p>
}

<ul>
  @for (item of history(); track $index) {
  <li>{{ item }}</li>
  } @empty {
  <li>Noch keine Einträge vorhanden.</li>
  }
</ul>
```

### Praxisaufgabe 2: Runden- & Zwischenzeit-Tracker

Gib dem Counter ein kleines Gedächtnis. Erweitere deinen Counter aus Schritt 1:

1. **Minus & Reset:** Ergänze Buttons für `-1` (darf nicht unter `0` fallen) und `Reset` (setzt `count` auf `0`).
2. **Abgeleiteter Wert:** Erstelle ein `computed`-Signal `isEven`, das prüft, ob `count()` gerade ist (`count() % 2 === 0`), und gib per `@if` / `@else` im Template aus, ob die aktuelle Zahl **gerade** oder **ungerade** ist.
3. **Verlauf speichern:**
   - Lege ein Signal `history = signal<number[]>([])` an.
   - Füge einen Button **„Wert merken“** hinzu, der den aktuellen `count()`-Wert zum Array hinzufügt.
   - Gib alle gemerkten Werte über `@for` (inklusive `@empty`-Block) aus und achte auf einen gültigen `track`-Ausdruck (`track $index`), auch wenn dieselbe Zahl mehrfach gespeichert wird.

### Zum Nachdenken

- Wann würdest du einen Wert mit `computed()` ableiten, statt ihn bei jeder Änderung selbst zu aktualisieren?
- Warum braucht `@for` einen `track`-Ausdruck, und was könnte passieren, wenn die Liste verändert wird?

---

<div style="page-break-before: always;"></div>

## Schritt 3: Komponenten zerlegen (`input()` & `output()`)

Die Verlaufsliste wächst – Zeit, ihr eine eigene Bühne zu geben. Die Tracker-Seite behält die Daten, die Listen-Komponente kümmert sich um deren Darstellung und meldet zurück, wenn jemand etwas löschen möchte.

### Erklärung: Kommunikation zwischen Eltern- und Kind-Komponente

In modernem Angular läuft die Kommunikation zwischen Komponenten über Signal-basierte Inputs und Outputs:

- **`input<T>()` / `input.required<T>()`:** Die Eltern-Komponente reicht Daten nach unten. Im Template stehen Inputs in **eckigen Klammern**: `[items]="history()"`.
- **`output<T>()`:** Die Kind-Komponente meldet ein Ereignis nach oben. Sie ruft etwa `this.removeIndex.emit(index)` auf; die Eltern-Komponente empfängt den Wert über `$event`: `(removeIndex)="deleteItem($event)"`.
- **Standalone Imports:** Jede Komponente muss die Bausteine, die ihr Template verwendet, in ihrem `imports: [...]`-Array aufführen. Angular rät nicht, welche Komponente du meinst.

#### Syntax-Beispiel

```typescript
@Component({
  selector: 'app-history-list',
  templateUrl: './history-list.html',
})
export class HistoryList {
  items = input.required<number[]>();
  removeIndex = output<number>();
}
```

### Praxisaufgabe 3: Verlauf in eigene Komponente auslagern

Wir geben der Liste jetzt einen eigenen Zuständigkeitsbereich:

1. Generiere per CLI eine neue Komponente:
   ```powershell
   ng generate component history-list
   ```
2. Definiere in `HistoryList` einen Pflicht-Input `items = input.required<number[]>()` und einen Output `removeIndex = output<number>()`.
3. Verschiebe die `@for`-Liste in `history-list.html` und ergänze bei jedem Eintrag einen `×`-Button, der beim Klick `removeIndex.emit($index)` auslöst.
4. Importiere `HistoryList` in `app.ts` (`imports: [HistoryList]`), binde `<app-history-list [items]="history()" (removeIndex)="deleteHistoryItem($event)" />` in `app.html` ein und entferne beim Event den entsprechenden Eintrag aus dem `history`-Signal.

### Zum Nachdenken

- Warum werden die Einträge als Input an `HistoryList` übergeben, statt den Service direkt in der Listen-Komponente zu verwenden?
- In welche Richtung fließen Daten über `input()` und in welche Richtung fließen Ereignisse über `output()`?

---

<div style="page-break-before: always;"></div>

## Schritt 4: Services, Dependency Injection & `effect()`

Bis hierhin lebt der Verlauf im Arbeitsspeicher. Ein Neuladen der Seite wäre für ihn ungefähr so, als würde jemand mitten im Satz das Whiteboard abwischen. Wir lagern den gemeinsamen Zustand in einen Service aus und speichern ihn im Browser.

### Erklärung: Zentraler State & `inject()`

Komponenten kümmern sich vor allem um die Oberfläche. Gemeinsame Logik, Datenhaltung und Persistenz ziehen wir in **Services** um:

- Mit `@Injectable({ providedIn: 'root' })` stellt Angular den Service app-weit als gemeinsame Instanz bereit.
- Über `inject(MeinService)` holst du dir diese Instanz direkt in eine Komponente – ohne Konstruktor-Boilerplate.
- **`effect(() => { ... })`:** Beobachtet gelesene Signals und führt bei Änderungen eine Nebenwirkung aus. Unser kleiner Archivschreiber kann so den Verlauf automatisch in `localStorage` ablegen.

#### Syntax-Beispiel

```typescript
@Injectable({ providedIn: 'root' })
export class CounterStorage {
  history = signal<number[]>(this.loadFromStorage());

  constructor() {
    effect(() => {
      localStorage.setItem('history', JSON.stringify(this.history()));
    });
  }
}
```

### Praxisaufgabe 4: `localStorage`-Persistenz über einen Service

Der Service wird zum verlässlichen Archiv: Speichern, Entfernen und Wiederherstellen laufen künftig über dieselbe Stelle.

1. Generiere einen Service:
   ```powershell
   ng generate service counter-storage
   ```
2. Verwalte das `history`-Signal samt Methoden `add(value: number)` und `removeAt(index: number)` im `CounterStorage`-Service.
3. Initialisiere das Signal beim Start mit den Daten aus `localStorage.getItem('history')` (Fallback: `[]`).
4. Nutze `effect()` im Konstruktor des Services, um Änderungen an `history()` automatisch als JSON in `localStorage` zu speichern.
5. Injiziere `CounterStorage` per `inject()` in `App` und prüfe, ob deine gemerkten Werte nach einem Browser-Reload (`F5`) erhalten bleiben.

### Zum Nachdenken

- Welche Vorteile hat es, den Verlauf in einem Service statt direkt in einer Seiten-Komponente zu speichern?
- Warum ist das Schreiben in `localStorage` ein Seiteneffekt, und weshalb passt `effect()` dafür?

---

<div style="page-break-before: always;"></div>

## Schritt 5: Seiten vorbereiten, dann Routing & Navigation

Der Tracker hat jetzt genug erlebt, um nicht mehr auf einer einzigen Fläche herumstehen zu müssen. Wir richten zuerst eigene Seiten ein – und erst danach den Router. So lernt unser künftiger Wegweiser seine Ziele kennen, bevor er jemanden losschickt.

---

### Vorbereitung: Tracker-Seite auslagern (noch ohne Router)

Erst bekommt der Zähler ein eigenes Zuhause. Das ist noch keine Navigation: Wir räumen nur die bisherige Oberfläche aus der Root-Komponente in `TrackerPage`.

1. **Tracker-Seite erzeugen:**
   ```powershell
   ng generate component pages/tracker-page
   ```
2. **Bisherige Elemente verschieben:** Verschiebe den bisher in `App` und `app.html` aufgebauten Zähler samt Signal-Logik, Buttons und Anzeige in `TrackerPage` und `tracker-page.html`. Binde dort auch weiterhin `HistoryList` ein und verwende den `CounterStorage`-Service. Passe die relativen Importpfade an den neuen Ordner an.
   Die Importpfade müssen an den neuen Standort angepasst werden:
   ```typescript
   import { HistoryList } from '../../history-list/history-list';
   import { CounterStorage } from '../../services/counter-storage';
   ```

3. **TrackerPage vorübergehend in App anzeigen:** Importiere `TrackerPage` in `app.ts` und trage sie in `imports` ein. Ersetze den bisherigen Seiteninhalt in `app.html` vorübergehend durch `<app-tracker-page />`. Prüfe, dass der Tracker wie zuvor funktioniert. Den Router richten wir noch nicht ein.

### Danach: Statistik-Seite kurz direkt anzeigen

Auch die Statistik darf einmal auf die Bühne – zunächst per direktem Komponententausch, ganz ohne Router-Zauberei.

1. **Statistik-Seite erzeugen:**
   ```powershell
   ng generate component pages/stats-page
   ```
2. Importiere `StatsPage` vorübergehend in `app.ts` und ersetze `<app-tracker-page />` in `app.html` kurz durch `<app-stats-page />`. So siehst du die neue Komponente zunächst ohne Routing.
3. Stelle anschließend `<app-tracker-page />` wieder her und entferne den vorübergehenden `StatsPage`-Import. Jetzt sind beide Seiten vorbereitet – erst im nächsten Abschnitt beginnen wir mit dem eigentlichen Routing.

---

### Jetzt beginnt das eigentliche Routing

Jetzt sind die Seiten bereit. Der Router übernimmt ab hier die Rolle des Wegweisers: URL rein, passende Seite raus.

---

### 1. Wie der Angular-Router funktioniert & wie `Routes` ausgewertet werden

In `src/app/app.routes.ts` definierst du ein Array vom Typ `Routes` (`Route[]`). Stell dir die Einträge wie Wegweiser an einer Kreuzung vor: Angular prüft sie **von oben nach unten** und nimmt den **ersten Treffer**, der zur aktuellen URL passt.

```typescript
import { Routes } from '@angular/router';
import { TrackerPage } from './pages/tracker-page/tracker-page';
import { StatsPage } from './pages/stats-page/stats-page';

export const routes: Routes = [
  { path: '', component: TrackerPage },
  { path: 'stats', component: StatsPage },
  // Wildcard-Route immer ans Ende setzen!
  { path: '**', redirectTo: '' },
];
```

Damit der Wegweiser nicht in die falsche Straße zeigt, gelten ein paar Regeln:

- **Kein führender Slash bei `path`:** Du schreibst `'stats'`, nicht `'/stats'`. Der leere String `''` steht für die Startseite (`/`).
- **Reihenfolge zählt:** Spezifische Pfade stehen vor allgemeinen Pfaden. Die Wildcard-Route `{ path: '**', redirectTo: '' }` fängt alles ab, was vorher nicht gematcht hat – sie muss deshalb immer ganz unten stehen, sonst überschreibt sie andere Routen.
- **Lazy Loading mit `loadComponent`:** Größere Seiten müssen nicht alle sofort mitreisen. Du kannst eine Komponente erst laden lassen, wenn jemand ihre Route aufruft:

```typescript
{
  path: 'stats',
  loadComponent: () =>
    import('./pages/stats-page/stats-page').then((m) => m.StatsPage),
}

```

Das verkleinert das initiale Bundle der App – gerade bei größeren Seiten ein echter Vorteil.

---

### 2. `<router-outlet />` als Platzhalter im Template

`<router-outlet />` gehört in das Template der Root-Komponente – in diesem Kurs also in `src/app/app.html`. Denk an eine freie Stelle auf der Bühne: Genau dort setzt Angular die gerade aktive Seite ein. Die app-weite Navigation bleibt meist außerhalb davon, das Outlet steht innerhalb von `<main>`.

```html
<nav>
  <!-- routerLink-Navigation bleibt beim Seitenwechsel sichtbar -->
</nav>
<main>
  <router-outlet />
</main>
```

Damit Angular diese Bühnenöffnung erkennt und eine Seite einsetzen kann, müssen drei Dinge zusammenspielen:

1. **`RouterOutlet` importieren:** Die Root-Komponente ist standalone. Importiere die Direktive in `app.ts` und füge sie im `imports`-Array der `App`-Komponente hinzu:
   ```typescript
   import { Component } from '@angular/core';
   import { RouterOutlet } from '@angular/router';

   @Component({
     selector: 'app-root',
     imports: [RouterOutlet],
     templateUrl: './app.html',
   })
   export class App {}
   ```
   Wenn `App` bereits andere Template-Abhängigkeiten wie `RouterLink` verwendet, müssen auch diese im selben `imports`-Array stehen.
2. **Router konfigurieren:** In `app.config.ts` muss `provideRouter(routes)` im `providers`-Array stehen. Das `routes`-Array ordnet URLs wie `''` und `'stats'` den Seiten-Komponenten zu:
   ```typescript
   import { ApplicationConfig } from '@angular/core';
   import { provideRouter } from '@angular/router';
   import { routes } from './app.routes';

   export const appConfig: ApplicationConfig = {
     providers: [provideRouter(routes)],
   };
   ```
   Falls bereits andere Provider vorhanden sind, behalte sie bei und ergänze `provideRouter(routes)` im bestehenden Array.
3. **Outlet an der richtigen Stelle verwenden:** In `app.html` ersetzt `<router-outlet />` den bisherigen direkten Seitenaufruf wie `<app-tracker-page />`. Schreibe die Seiten-Komponente nicht in den Router-Outlet hinein – der Router setzt sie selbst an diese Stelle.

Wenn Angular `router-outlet` als unbekannt meldet, fehlt normalerweise `RouterOutlet` in den `imports` von `App`. Wenn das Outlet zwar erkannt wird, aber keine Seite erscheint, prüfe `provideRouter(routes)` und ob die aktuelle URL zu einer Route passt.

Sobald eine Route aktiv wird, instanziiert Angular die zugehörige Komponente und platziert sie **direkt als Geschwister-Element nach `<router-outlet />`** (nicht _darin_ verschachtelt). Alles, was in `app.html` **außerhalb** des Outlets steht (z. B. Navbar, Footer, Toast-Leiste), bleibt beim Seitenwechsel dauerhaft erhalten. Die aktive Seiten-Komponente wird beim Routenwechsel zerstört und bei der Rückkehr neu erzeugt; Singleton-Services (`providedIn: 'root'`) behalten ihren State im Speicher.

---

### 3. `routerLink`, `routerLinkActive` und `exact: true`

Ein normales `<a href="/stats">` schickt den Browser auf eine komplette neue Anfrage – inklusive möglichem Verlust von Zustand im Arbeitsspeicher. `routerLink` nimmt den Klick entgegen und lässt den Router innerhalb der App navigieren, ohne den großen Umweg über einen vollständigen Seiten-Reload.

```html
<nav class="flex gap-4">
  <a
    routerLink="/"
    routerLinkActive="text-blue-400 font-semibold underline"
    [routerLinkActiveOptions]="{ exact: true }"
  >
    Tracker
  </a>

  <a routerLink="/stats" routerLinkActive="text-blue-400 font-semibold underline"> Statistik </a>
</nav>
```

Warum `[routerLinkActiveOptions]="{ exact: true }"` bei `/` so wichtig ist:

- Standardmäßig prüft `routerLinkActive`, ob der aktuelle Pfad mit dem Link-Pfad **beginnt**.
- Auf der Route `/stats` beginnt die URL ebenfalls mit `/` – ohne `exact: true` wäre der „Tracker“-Link auf der „Statistik“-Seite also ebenfalls als aktiv markiert. Mit `{ exact: true }` leuchtet „Tracker“ nur dann aktiv, wenn die URL wirklich exakt `/` ist.

---

### 4. Programmatische Navigation mit `Router`

Manchmal soll nicht ein Link, sondern deine Programmlogik den Ortswechsel auslösen – etwa nach dem Speichern. Dafür kannst du `Router` aus `@angular/router` injizieren:

```typescript
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({ ... })
export class TrackerPage {
  private router = inject(Router);

  goToStats() {
    this.router.navigate(['/stats']);
    // Alternativ: this.router.navigateByUrl('/stats');
  }
}

```

---

### 5. Route-Parameter & `withComponentInputBinding()`

Eine URL kann mehr erzählen als nur den Namen der Seite. Bei `/entry/3` steckt zum Beispiel die ID `3` im Pfad. Mit `withComponentInputBinding()` kann Angular diesen Parameter direkt an ein `input()`-Signal der Zielkomponente weiterreichen – ohne zusätzliches `ActivatedRoute`-Boilerplate:

```typescript
// app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes, withComponentInputBinding())],
};
```

In `app.routes.ts`:

```typescript
{ path: 'entry/:id', component: EntryDetailPage }

```

In `entry-detail-page.ts`:

```typescript
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-entry-detail-page',
  template: `<p>Eintrag-ID aus der URL: {{ id() }}</p>`,
})
export class EntryDetailPage {
  // Name des input() muss zum Parameter-Namen :id in der Route passen
  id = input.required<string>();
}
```

_(Hinweis: Route-Parameter kommen aus der URL immer zunächst als `string` – bei Bedarf wandelst du sie im `computed()` mit `Number(this.id())` um.)_

---

### Detaillierte Umsetzung der Praxisaufgabe 5

#### 1. Router-Routen definieren

Lege die Zuordnungen zwischen URL und Seiten in `app.routes.ts` an (das Beispiel steht weiter oben). Registriere die Routen anschließend in `app.config.ts`, indem du `provideRouter(routes)` zu den vorhandenen `providers` hinzufügst:

```typescript
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes)],
};
```

Falls `app.config.ts` bereits weitere Provider enthält, behalte sie bei und ergänze `provideRouter(routes)` im bestehenden `providers`-Array.

#### 2. `App` (`app.ts` & `app.html`) auf Navigation + `<router-outlet />` reduzieren

In `app.ts` importierst du die Router-Direktiven:

```typescript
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

In `app.html` baust du die Navigation und den Outlet ein:

```html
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

#### 3. `TrackerPage`-Umzug überprüfen

Die bisherige Tracker-Logik wurde vor dem Routing nach `TrackerPage` verschoben. Prüfe, dass `tracker-page.ts` weiterhin `CounterStorage` per `inject(CounterStorage)` und `HistoryList` in `imports` verwendet:

```typescript
import { Component, computed, inject, signal } from '@angular/core';
import { CounterStorage } from '../../counter-storage'; // Pfad ggf. anpassen
import { HistoryList } from '../../history-list/history-list'; // Pfad ggf. anpassen

@Component({
  selector: 'app-tracker-page',
  imports: [HistoryList],
  templateUrl: './tracker-page.html',
  styleUrl: './tracker-page.css',
})
export class TrackerPage {
  private storage = inject(CounterStorage);

  count = signal(0);
  history = this.storage.history;
  isEven = computed(() => this.count() % 2 === 0);

  increment() {
    this.count.update((v) => v + 1);
  }

  decrement() {
    this.count.update((v) => Math.max(0, v - 1));
  }

  reset() {
    this.count.set(0);
  }

  saveValue() {
    this.storage.add(this.count());
  }

  deleteHistoryItem(index: number) {
    this.storage.removeAt(index);
  }
}
```

#### 4. Statistik-Logik in `StatsPage` ergänzen

Die `StatsPage` wurde vor dem Routing angelegt. Ergänze nun die Statistik-Logik. Achte bei leeren Arrays darauf, dass `Math.max(...[])` `-Infinity` und `Math.min(...[])` `Infinity` liefert – ein `if (list.length === 0)` verhindert unschöne Werte in der UI:

```typescript
import { Component, computed, inject } from '@angular/core';
import { CounterStorage } from '../../counter-storage'; // Pfad ggf. anpassen

@Component({
  selector: 'app-stats-page',
  imports: [],
  templateUrl: './stats-page.html',
  styleUrl: './stats-page.css',
})
export class StatsPage {
  private storage = inject(CounterStorage);
  private history = this.storage.history;

  totalCount = computed(() => this.history().length);

  maxValue = computed(() => {
    const list = this.history();
    return list.length > 0 ? Math.max(...list) : null;
  });

  minValue = computed(() => {
    const list = this.history();
    return list.length > 0 ? Math.min(...list) : null;
  });

  averageValue = computed(() => {
    const list = this.history();
    if (list.length === 0) return null;
    const sum = list.reduce((acc, val) => acc + val, 0);
    return Number((sum / list.length).toFixed(2));
  });
}
```

Und in `stats-page.html` kannst du die Werte per `@if` sauber anzeigen:

```html
<div class="space-y-4">
  <h1 class="text-2xl font-bold">Statistik</h1>

  @if (totalCount() === 0) {
  <p class="text-slate-400">Noch keine gemerkten Werte vorhanden.</p>
  } @else {
  <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
    <div class="p-4 rounded bg-slate-800">
      <div class="text-xs text-slate-400">Anzahl</div>
      <div class="text-xl font-semibold">{{ totalCount() }}</div>
    </div>
    <div class="p-4 rounded bg-slate-800">
      <div class="text-xs text-slate-400">Maximum</div>
      <div class="text-xl font-semibold">{{ maxValue() }}</div>
    </div>
    <div class="p-4 rounded bg-slate-800">
      <div class="text-xs text-slate-400">Minimum</div>
      <div class="text-xl font-semibold">{{ minValue() }}</div>
    </div>
    <div class="p-4 rounded bg-slate-800">
      <div class="text-xs text-slate-400">Durchschnitt</div>
      <div class="text-xl font-semibold">{{ averageValue() }}</div>
    </div>
  </div>
  }
</div>
```

### Zum Nachdenken

- Was gehört in `app.html`, und was gehört in das Template einer gerouteten Seite?
- Welche drei Dinge müssen zusammenkommen, damit eine Seite im `<router-outlet />` erscheint?
- Warum kann ein `providedIn: 'root'`-Service Daten über einen Seitenwechsel hinweg behalten, obwohl die Seiten-Komponente neu erzeugt wird?

## Schritt 6: Formulare & Validierung (Reactive Forms)

Jetzt darf der Tracker nicht nur zählen, sondern auch benannte Einträge entgegennehmen. Ein Formular ist dabei der Türsteher: Es prüft Eingaben, bevor wir sie speichern.

### Erklärung: Typsichere Formulare mit `ReactiveFormsModule`

Für Formulare mit mehreren Feldern und klaren Regeln ist `ReactiveFormsModule` der passende Werkzeugkasten:

- **`FormGroup` & `FormControl`:** Bilden Felder und ihre Werte typsicher in TypeScript ab – das Formular hat damit einen klaren Plan statt loser Eingabefelder.
- **`Validators`:** Prüfen Regeln wie „muss ausgefüllt sein“, „mindestens 1“ oder „höchstens 50 Zeichen“.
- **`formGroup` & `formControlName`:** Verbinden das HTML-`<form>` mit diesem Plan in TypeScript.

#### Syntax-Beispiel

```typescript
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-entry-form',
  imports: [ReactiveFormsModule],
  templateUrl: './entry-form.html',
})
export class EntryForm {
  form = new FormGroup({
    label: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
    value: new FormControl(1, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1)],
    }),
  });

  onSubmit() {
    if (this.form.invalid) return;
    console.log(this.form.getRawValue());
    this.form.reset();
  }
}
```

### Praxisaufgabe 6: Benannte Rundenzeiten / Notizen erfassen

Gib den gespeicherten Zahlen einen Namen und verhindere, dass ein leerer oder zu kurzer Eintrag unbemerkt durchs Formular schlüpft:

1. Erweitere dein Datenmodell von `number[]` auf ein Interface `HistoryEntry { id: string; label: string; value: number; createdAt: string }` und passe `CounterStorage` entsprechend an.
2. Erstelle ein Formular mit `ReactiveFormsModule`, über das man beim Speichern optional oder verpflichtend eine **Bezeichnung** (z. B. _„Runde 1“_, mindestens 3 Zeichen) zum aktuellen Zählerstand eingeben kann.
3. Deaktiviere den Submit-Button über `[disabled]="form.invalid"` und zeige eine rote Fehlermeldung per `@if (form.controls.label.invalid && form.controls.label.touched)` an, wenn die Eingabe zu kurz ist.

### Zum Nachdenken

- Warum liegen die Werte und Validierungsregeln eines Reactive Forms in TypeScript und nicht nur im HTML?
- Warum ist es hilfreich, eine Fehlermeldung erst anzuzeigen, wenn ein Feld `touched` wurde?

---

<div style="page-break-before: always;"></div>

## Schritt 7: HTTP-Requests, APIs & `toSignal()`

Unser Tracker verlässt jetzt sein gewohntes Zuhause im Browser und fragt einen Server nach Daten. Server sind allerdings keine Gedankenleser – und manchmal antworten sie langsam oder gar nicht. Wir planen deshalb Lade- und Fehlerzustände gleich mit ein.

### Erklärung: Backend-Kommunikation mit `HttpClient`

Für REST-APIs stellt Angular `HttpClient` bereit – unser kontrollierter Draht nach draußen:

- **Aktivierung:** In `app.config.ts` wird `provideHttpClient()` im `providers`-Array eingetragen.
- **Observables & Signals:** `http.get<T>(url)` liefert zunächst ein RxJS-`Observable`. Mit `toSignal()` (aus `@angular/core/rxjs-interop`) oder `firstValueFrom()` kannst du das Ergebnis in deine Signal-Logik einbinden.
- **`resource()` / `httpResource()` (ab Angular 19+):** Eine moderne, signalbasierte Möglichkeit, Serverdaten samt Lade- und Fehlerstatus deklarativ zu verwalten.

#### Syntax-Beispiel

```typescript
// app.config.ts
export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes), provideHttpClient()],
};

// Im Service:
@Injectable({ providedIn: 'root' })
export class TodoApiService {
  private http = inject(HttpClient);

  getTodos() {
    return this.http.get<Todo[]>('https://jsonplaceholder.typicode.com/todos?_limit=5');
  }
}
```

### Praxisaufgabe 7: Externe Daten laden & anzeigen

Zeit für den ersten Ausflug nach draußen. Die API liefert die Daten – du kümmerst dich darum, dass die App währenddessen nicht so tut, als wäre nichts passiert:

1. Aktiviere `provideHttpClient()` in deiner `app.config.ts`.
2. Erstelle einen Service `ApiService`, der Daten von einer öffentlichen Test-API abruft (z. B. `https://jsonplaceholder.typicode.com/todos?_limit=10`).
3. Erstelle eine neue Route `/todos` mit einer Komponente `TodosPage`.
4. Lade die Daten beim Öffnen der Seite, verwalte einen Ladezustand (`isLoading = signal(true)`) sowie einen möglichen Fehlerzustand (`error = signal<string | null>(null)`) und stelle die geladenen Einträge mit `@if` und `@for` sauber gestylt mit Tailwind dar.

### Zum Nachdenken

- Warum sollte eine Oberfläche Lade-, Erfolgs- und Fehlerzustände unterscheiden?
- Wann ist es sinnvoll, ein Observable mit `toSignal()` in ein Signal umzuwandeln?
- Warum ist der API-Aufruf in einem Service oft besser aufgehoben als direkt im Template oder in der Seiten-Komponente?
