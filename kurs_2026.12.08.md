# Angular Kompakt-Kurs: Von „Huch, es klickt!“ zur echten Web-App

Schnapp dir einen Kaffee (oder zwei, falls TypeScript mal wieder streng guckt). In diesem Kurs bauen wir keinen langweiligen Taschenrechner aus den 90ern, sondern einen **Runden- & Werte-Tracker**, der Schritt für Schritt erwachsen wird.

Am Anfang kann er nur bis drei zählen. Dann bekommt er ein Kurzzeit- und Langzeitgedächtnis, zieht in eigene Zimmer um, bekommt einen Türsteher für seine Formulare und telefoniert am Ende sogar mit einem echten Server.

Und keine Sorge: Wenn Angular unterwegs mal rot aufleuchtet und meckert, hat es meistens keinen schlechten Tag, sondern will dir nur sagen: _„Hey, du hast vergessen, die beiden Kabel zusammenzustecken!“_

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

- **`selector` (Der Rufname):** Unter diesem HTML-Tag-Namen kannst du die Komponente später einbauen. In `src/index.html` steht `<app-root></app-root>` – genau dort schlüpft deine `App` beim Start hinein. _(Kleiner Merksatz: Wenn du eine Komponente später nur über den Router aufrufst, braucht sie im Template keinen eigenen HTML-Tag – einen Selector hat sie trotzdem.)_

- **`templateUrl` (Das Gesicht):** Zeigt auf die HTML-Datei der Komponente. Der Pfad `./app.html` startet immer im selben Ordner wie die `.ts`-Datei. Für winzige Einzeiler geht alternativ `template: '<p>Hallo!</p>'` – aber **entweder** `templateUrl` **oder** `template`, niemals beide gleichzeitig, sonst weiß Angular nicht, wem es glauben soll.

- **`styleUrl` (Das Outfit):** Optionales CSS nur für diese eine Komponente. Wenn du alles über globale Styles oder Tailwind erledigst, darf diese Zeile auch einfach fehlen.

In diesem Kurs treten TypeScript-Klasse und HTML-Template meistens als unzertrennliches Duo auf – fast wie bei den Sith: Immer zu zweit sie sind, ein Logik-Teil und ein Anzeige-Teil.

### Was steckt unter der Motorhaube? (Vite, esbuild & Standalone)

Seit **Angular 17** hat Angular ordentlich Ballast abgeworfen:

- **esbuild & Vite:** Kümmern sich im Hintergrund blitzschnell ums Bauen und den Live-Reload im Browser. Du musst keine `vite.config.ts` selbst zusammenbasteln – die Angular CLI regelt das über `angular.json`.

- **Standalone Components:** Früher musste jede Komponente erst bei einem `NgModule` vorstellig werden und einen Passierschein abholen. Heute sind Komponenten **Standalone** – sie bringen ihre eigenen `imports` einfach selbst mit.

### Projekt anlegen & starten

```powershell
npm install -g @angular/cli
ng new mein-lernprojekt
# Tipp für den Start: Tailwind CSS auswählen, SSR/SSG mit N (No) überspringen

cd mein-lernprojekt
ng serve
```

Ab auf `http://localhost:4200`! Wenn dort zunächst die hübsche Angular-Willkommensseite winkt: Alles bestens, der Motor schnurrt.

### Wichtige Zimmer in `src/app`

- `app.ts`: Das Gehirn deiner Einstiegs-Komponente.

- `app.html`: Das HTML-Gerüst dazu.

- `app.css`: Lokale CSS-Regeln nur für `App`.

- `app.config.ts`: Der Sicherungskasten der gesamten App – hier schalten wir später Router und HTTP scharf.

### Praxisaufgabe 1: Dein erster reaktiver Zähler mit Signals

Zeit, die Demo-Seite rauszuwerfen und den ersten Klick zum Leben zu erwecken:

1. Lege in `app.ts` ein Signal `count = signal(0)` an (denk an `import { Component, signal } from '@angular/core';`) und schreibe eine Methode `increment()`, die den Wert mit `this.count.update((v) => v + 1)` hochzählt.

2. Zeige den Wert in `app.html` mit `{{ count() }}` an. **Wichtig:** Ein Signal ist wie eine kleine Box – um reinzuschauen, musst du sie mit `()` öffnen!

3. Verpasse einem Button `(click)="increment()"` und beobachte im Browser, wie die Zahl ohne Neuladen hochklettert.

### Kurz nachgehakt

- Warum schreiben wir im Template `{{ count() }}` mit runden Klammern statt nur `{{ count }}`?

- Was passiert, wenn du in `app.ts` versehentlich `template` **und** `templateUrl` gleichzeitig angibst?

## Schritt 2: Signals weiterdenken & Template-Control-Flow

Nur hochzählen ist auf Dauer ungefähr so spannend wie Farbe beim Trocknen zuzusehen. Jetzt bekommt unser Zähler ein Minus, einen Reset-Knopf und ein erstes Kurzzeitgedächtnis – und das Template lernt, selbst Entscheidungen zu treffen.

### `computed()`, `@if` und `@for` – die neuen Superkräfte

- **`computed()` (Der automatische Taschenrechner):** Du willst wissen, ob `count()` gerade ist oder wie groß das Doppelte ist? Speicher das bloß nicht in einem zweiten Signal, das du dann ständig von Hand nachziehen musst! Mit `computed()` definierst du eine Formel – Angular berechnet das Ergebnis nur dann neu, wenn sich die darin gelesenen Signals wirklich geändert haben.

- **`@if` / `@else` (Die Weiche im HTML):** Statt des alten `*ngIf`-Zaubers schreibst du heute lesbare Blöcke direkt ins Template – fast wie in normalen Programmiersprachen.

- **`@for` / `@empty` (Die Schleife mit eingebautem Leer-Plan):** Wiederholt HTML für jedes Element einer Liste. Und falls die Liste leer ist, springt automatisch `@empty` ein – ganz ohne extra `@if (list.length === 0)`.

  - **Warum `track` Pflicht ist:** Stell dir `@for` wie einen Platzanweiser im Kino vor. Wenn ein Eintrag gelöscht oder verschoben wird, will Angular nicht alle 500 Stühle abreißen und neu aufbauen, sondern genau den einen Stuhl anfassen.

  - Bei Objekten mit eindeutiger ID nimmst du `track item.id`.

  - Bei einfachen Zahlen-Arrays (`number[]`), in denen dieselbe Zahl mehrfach vorkommen kann (z. B. `[5, 5, 5]`), nimmst du `track $index`, damit jede Position eindeutig bleibt.

#### So sieht’s im Code aus

```typescript
doubleCount = computed(() => this.count() * 2);
```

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

2. **Gerade oder ungerade?** Erstelle ein `computed`-Signal `isEven = computed(() => this.count() % 2 === 0)` und zeige mit `@if` / `@else` im Template an, ob die Zahl gerade oder ungerade ist.

3. **Verlauf merken:**

   - Lege `history = signal<number[]>([])` an.

   - Ein Button **„Wert merken“** hängt den aktuellen `count()`-Wert an das Array an (`this.history.update((list) => [...list, this.count()])` – wir bauen also ein neues Array statt das alte heimlich umzubiegen!).

   - Gib die Liste mit `@for` (inklusive `@empty` und `track $index`) aus.

### Kurz nachgehakt

- Warum nutzen wir beim Hinzufügen `[...list, this.count()]` statt `list.push(...)`?

- Wann greifst du zu `computed()` statt zu einem normalen `signal()`?

## Schritt 3: Komponenten zerlegen (`input()` & `output()`)

Deine `app.html` wird langsam voll. Wenn eine Komponente gleichzeitig zählt, rechnet, Listen malt und Kaffee kocht, wird es Zeit für Arbeitsteilung!

Wir machen es wie bei einem guten Restaurant:

- **Die Eltern-Komponente** ist der Küchenchef: Sie hat die Zutaten (`history()`) und entscheidet, was gelöscht wird.

- **Die Kind-Komponente (`HistoryList`)** ist der Kellner: Sie bekommt den Teller (`input()`) und sagt in der Küche Bescheid, wenn ein Gast einen Eintrag abbestellt (`output()`). Sie löscht aber **nicht** selbst im fremden Kühlschrank herum!

### Daten rein (`input()`), Events raus (`output()`)

- **`input<T>()` / `input.required<T>()`:** Der Briefschlitz der Kind-Komponente. Alles, was von oben nach unten in eine Komponente hineinfließt, steht im Template in **eckigen Klammern**: `[items]="history()"`.

- **`output<T>()`:** Die Klingel nach oben. Wenn in `HistoryList` jemand auf `×` klickt, feuert sie `this.removeIndex.emit(index)`. Die Eltern-Komponente lauscht mit **runden Klammern** darauf und fängt den Wert über `$event` auf: `(removeIndex)="deleteHistoryItem($event)"`.

- **Merkhilfe für Klammern:** `[eckig]` = Daten gehen **in** die Komponente rein; `(rund)` = Ereignisse kommen **aus** der Komponente raus.

- **Vergiss `imports` nicht!** Wenn `App` im HTML `<app-history-list />` benutzen will, muss `HistoryList` in `app.ts` im `imports: [...]`-Array stehen. Sonst guckt Angular dich fragend an: _„Kenn ich nicht, hab ich nicht eingeladen.“_

#### So sieht’s im Code aus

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

### Praxisaufgabe 3: Die Verlaufsliste zieht in ihre eigene Komponente

1. Lass dir von der CLI eine neue Komponente bauen:

   ```powershell
   ng generate component history-list
   ```

2. Definiere in `HistoryList` einen Pflicht-Input `items = input.required<number[]>()` und den Output `removeIndex = output<number>()`.

3. Verschiebe deine `@for`-Schleife nach `history-list.html` (denk daran, dort jetzt `items()` statt `history()` zu lesen!) und setze hinter jeden Eintrag einen `×`-Button, der beim Klick `removeIndex.emit($index)` auslöst.

4. Importiere `HistoryList` in `app.ts`, binde `<app-history-list [items]="history()" (removeIndex)="deleteHistoryItem($event)" />` in `app.html` ein und filtere in `deleteHistoryItem(indexToRemove: number)` den Eintrag sauber heraus:

   ```typescript
   this.history.update((list) => list.filter((_, idx) => idx !== indexToRemove));
   ```

### Kurz nachgehakt

- Warum darf `HistoryList` das `items()`-Signal nicht selbst überschreiben, sondern meldet nur per `output()` den Index nach oben?

- Was bedeutet der Unterstrich `_` in `.filter((_, idx) => idx !== indexToRemove)`?

## Schritt 4: Services, Dependency Injection & `effect()`

Bisher hat unsere App ein echtes Goldfisch-Gedächtnis: Einmal `F5` gedrückt, und alle gemerkten Runden sind futsch. Außerdem wollen wir gleich eine zweite Seite für Statistiken bauen – und die braucht Zugriff auf **denselben** Verlauf!

Genau dafür gibt es **Services** – gemeinsame Daten- und Logik-Zentralen im Hintergrund, auf die jede Komponente zugreifen kann _(wer C# kennt: genau wie ein Singleton im Dependency-Injection-Container)_.

### Zentraler Speicher + automatischer Archivschreiber (`effect()`)

- **`@Injectable({ providedIn: 'root' })`:** Sagt Angular: _„Erstelle genau **eine** Instanz dieses Services für die gesamte App und gib sie jedem, der danach fragt.“_

> ### Kurz & knackig (für Bulletpoints)
>
> - **Was ist überhaupt eine Instanz?** Eine Klasse (wie `CounterStorage`) ist erst einmal nur der **Bauplan** – die fertige, lebende Kopie im Speicher ist die **Instanz**.
> - **`@Injectable({ providedIn: 'root' })`:** Sagt Angular: _„Erstelle genau **eine** gemeinsame Instanz dieses Services für die gesamte App und gib jedem, der danach fragt, dieselbe (nicht die gleiche) Kopie.“_
>
> Wo liegt der unterschied zwischen die selbe oder die gleiche?
>
> - gleiche Tasse: Wenn du zwei Tassen hast, die beide aus demselben Guss stammen, sehen sie gleich aus – aber es sind **zwei verschiedene Tassen**. Jede kann separat gefüllt oder geleert werden.<br>Sie haben zwar denselben Bauplan (Eigenschaften/propertys), aber **unterschiedlichen Inhalt** (Wert der Eigenschaft/value).
> - dieselbe Tasse: Wenn du nur **eine** Tasse hast und sie an zwei Orten benutzt, greifen beide auf **denselben Inhalt** zu. Wenn du sie leerst, hat niemand mehr was zu trinken.
>
> **`inject(CounterStorage)`:** Greift nicht zum Schraubenschlüssel, um ein neues `CounterStorage` zusammenzubauen, sondern holt sich einfach die bereits existierende Instanz aus dem Angular-Regal. Vorrausgesetzt, es existiert schon eine – und das tut es, weil wir `providedIn: 'root'` gesetzt haben.
>
> ### Mit Alltagsbild (für Einsteiger)
>
> Denk an ein Kochbuch: Das Rezept auf dem Papier ist die **Klasse** (`CounterStorage`). Wenn du daraus tatsächlich einen Kuchen bäckst, steht auf dem Tisch ein konkreter Kuchen – das ist die **Instanz**. Mit `providedIn: 'root'` backt Angular **einen** gemeinsamen Kuchen für die ganze WG, und über `inject(CounterStorage)` bekommt jede Seite genau dieselbe Gabel an diesem einen Kuchen, statt dass jedes Zimmer seinen eigenen bäckt.
>
> ### Was das für deinen Verlauf (`history`) bedeutet
>
> Weil `TrackerPage` und `StatsPage` beide `inject(CounterStorage)` nutzen, schauen beide auf **denselben** Kuchen im Speicher: Wenn du auf der Tracker-Seite einen Wert merkst, kennt die Statistik-Seite ihn sofort – ganz ohne versteckte Kopien oder doppelte Datenstände.

- **`inject(CounterStorage)`:** Dein Bestellschein in Komponenten (oder anderen Services). Kein langer Konstruktor nötig – du schreibst einfach `private storage = inject(CounterStorage);` als Klassenfeld.

- **`effect(() => { ... })`:** Das Gegenstück zu `computed()`. Während `computed()` einen **neuen Wert ausrechnet**, führt `effect()` eine **Aktion nach außen** aus (einen sogenannten _Seiteneffekt_), sobald sich ein darin gelesenes Signal ändert – zum Beispiel den Verlauf als JSON-Text in `localStorage` zu speichern.

  - **Wichtig:** `effect()` braucht einen sogenannten _Injection Context_. Im `constructor()` des Services ist dieser Kontext automatisch aktiv – deshalb steht `effect()` dort genau richtig.

  - **Nicht vergessen:** `localStorage` kann nur Text (Strings) speichern! Also erst das Signal mit `this.history()` auslesen und dann mit `JSON.stringify(...)` verpacken (und beim Laden mit `JSON.parse(...)` wieder auspacken).

#### So sieht’s im Code aus

```typescript
// src/app/counter-storage.ts (oder services/counter-storage.ts)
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

1. Erstelle den Service:

   ```powershell
   ng generate service counter-storage
   ```

2. Verwalte `history`, `add(value: number)` und `removeAt(index: number)` im `CounterStorage`-Service.

3. Lade beim Start die vorhandenen Daten aus `localStorage` (und gib `[]` zurück, falls noch nichts gespeichert ist).

4. Speichere Änderungen an `this.history()` per `effect()` im `constructor()` automatisch in `localStorage`.

5. Hole dir `CounterStorage` per `inject(CounterStorage)` in `App` und teste, ob deine Werte nach `F5` brav wieder auftauchen.

> _Kurz sortiert: inject() schnappt dir Services und Logik für die TypeScript-Klasse, während imports (oben im @Component-Decorator, nicht im Konstruktor) deinem HTML verrät, welche eigenen Tags und Direktiven es kennen darf._

### Kurz nachgehakt

- Warum markieren wir `loadFromStorage()` und `storageKey` im Service als `private`?

- Warum gehört `localStorage.setItem(...)` in ein `effect()` und nicht in ein `computed()`?

## Schritt 5: Seiten vorbereiten, dann Routing & Navigation

Unsere App wird jetzt zur **SPA (Single Page Application)**. Das heißt: Der Browser lädt die Seite beim Start **ein einziges Mal**. Wenn du danach auf „Statistik“ klickst, tauscht Angular blitzschnell nur den Inhalt in der Mitte aus – ohne weißen Bildschirm, ohne Server-Neuladen und ohne dass dein `CounterStorage` sein Gedächtnis verliert.

Bevor wir aber den Router als Verkehrspolizisten einstellen, richten wir erst einmal sauber zwei eigene „Seiten“-Komponenten ein und testen sie ganz bodenständig direkt im Template. So siehst du sofort, **warum** der Router uns gleich das Leben rettet!

### Etappe A: Tracker in eine eigene Seite umziehen (noch ohne Router)

1. **Tracker-Seite anlegen:**

   ```powershell
   ng generate component pages/tracker-page
   ```

2. **Code umziehen:** Verschiebe deinen Zähler (Signals, Methoden, HTML, `HistoryList` und `CounterStorage`) aus `App` in `TrackerPage` (`tracker-page.ts` und `tracker-page.html`).
   _Achtung bei den Importpfaden!_ Weil `TrackerPage` jetzt eine Etage tiefer in `src/app/pages/tracker-page/` wohnt, musst du zweimal `../` hochklettern:

   ```typescript
   import { HistoryList } from '../../history-list/history-list';
   import { CounterStorage } from '../../counter-storage'; // ggf. '../../services/counter-storage'
   ```

3. **Kurz in `App` einhängen:** Importiere `TrackerPage` in `app.ts` (`imports: [TrackerPage]`) und schreibe in `app.html` vorübergehend nur `<app-tracker-page />`. Läuft alles noch wie vorher? Perfekt!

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

- **Kein führender Slash:** Im `routes`-Array schreibst du `'stats'`, nicht `'/stats'`. Der leere String `''` steht für die Startseite (`/`).

- **Bonus-Wissen (Lazy Loading):** Bei großen Seiten kannst du statt `component: StatsPage` auch `loadComponent: () => import('./pages/stats-page/stats-page').then(m => m.StatsPage)` schreiben – dann wird der Code dieser Seite erst heruntergeladen, wenn wirklich jemand draufklickt.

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

_(Falls in deiner `app.config.ts` schon andere Provider drinstehen, lass sie einfach drin und ergänze `provideRouter(routes)` im Array.)_

#### 3. Die Bühne & die Wegweiser: `src/app/app.ts` und `src/app/app.html`

In `app.html` bleibt alles stehen, was auf **jeder** Seite sichtbar sein soll (z. B. die Navigationsleiste). Dort, wo die Seiten wechseln sollen, setzt du den Platzhalter `<router-outlet />`. Angular schiebt die aktive Komponente automatisch direkt **unterhalb** dieses Platzhalters ins DOM.

- **Wichtig für Links:** Nimm niemals `<a href="/stats">`, sonst lädt der Browser die komplette Seite neu! Mit `routerLink="/stats"` fängt Angular den Klick ab und wechselt die Seite intern.

- **Der `exact: true`-Trick:** `routerLinkActive` hebt den aktiven Link optisch hervor. Da `/stats` ebenfalls mit `/` anfängt, wäre der Link `routerLink="/"` ohne `[routerLinkActiveOptions]="{ exact: true }"` **immer** mitbeleuchtet. Mit `exact: true` leuchtet „Tracker“ wirklich nur auf `/`.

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

_(Bonus-Wissen für später: Wenn du aus TypeScript heraus navigieren willst – etwa nach dem Speichern –, injizierst du `private router = inject(Router)` und rufst `this.router.navigate(['/stats'])` auf. Und wenn du mal URL-Parameter wie `/entry/:id` brauchst, reicht `provideRouter(routes, withComponentInputBinding())` in `app.config.ts`, um `:id` direkt als `id = input.required<string>()` in der Zielkomponente zu empfangen!)_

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

### Kurz nachgehakt

- Warum wäre der Link `routerLink="/"` auf `/stats` ohne `[routerLinkActiveOptions]="{ exact: true }"` ebenfalls aktiv markiert?

- Warum behalten deine gespeicherten Werte ihren Zustand beim Wechsel zwischen `/` und `/stats`, obwohl `TrackerPage` dabei zerstört und neu erzeugt wird?

## Schritt 6: Formulare & Validierung (Reactive Forms)

Bisher speichern wir nur nackte Zahlen. Was war die `42` noch gleich? Die Anzahl der Kaffeetassen oder die beste Rundenzeit? Zeit, jedem Eintrag einen Namen zu geben – und einen **Türsteher** einzustellen, der leere oder unsinnige Eingaben gar nicht erst durchlässt!

In Angular gibt es dafür **Reactive Forms** (`ReactiveFormsModule`). Dabei definierst du den Bauplan des Formulars typsicher in TypeScript statt wild im HTML herumzuraten:

- **`FormGroup`:** Das ganze Formular (unser Klemmbrett).

- **`FormControl`:** Ein einzelnes Eingabefeld auf dem Klemmbrett (mit Startwert und Regeln).

- **`Validators`:** Die Prüfregeln für den Türsteher – z. B. `Validators.required` (Pflichtfeld) oder `Validators.minLength(3)` (mindestens 3 Zeichen).

- **`formGroup` & `formControlName`:** Die Steckverbindungen im HTML, die das `<form>`-Tag und die `<input>`-Felder mit deinem TypeScript-Klemmbrett verdrahten.

#### So sieht’s im Code aus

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
  });

  onSubmit() {
    if (this.form.invalid) return;
    const { label } = this.form.getRawValue();
    console.log('Gespeichert:', label);
    this.form.reset();
  }
}
```

### Praxisaufgabe 6: Benannte Einträge erfassen

1. **Datenmodell aufwerten:** Erstelle ein Interface:

   ```typescript
   export interface HistoryEntry {
     id: string;
     label: string;
     value: number;
     createdAt: string;
   }
   ```

   Passe `CounterStorage` und `HistoryList` (inklusive `track entry.id` in `@for`!) auf `HistoryEntry[]` an. Für `id` kannst du einfach `crypto.randomUUID()` nutzen.

2. **Formular bauen:** Importiere `ReactiveFormsModule` in `TrackerPage` und lege eine `FormGroup` mit einem Pflichtfeld `label` (mindestens 3 Zeichen) an.

3. **Türsteher aktivieren:**

   - Sperre den Speicher-Button mit `[disabled]="form.invalid"`.

   - Zeige eine freundliche rote Hinweiszeile erst dann an, wenn der Nutzer das Feld schon angeklickt und wieder verlassen hat (`touched`):

     ```html
     @if (form.controls.label.invalid && form.controls.label.touched) {
     <p class="text-sm text-rose-400">Bitte mindestens 3 Zeichen eingeben.</p>
     }
     ```

### Kurz nachgehakt

- Warum nervt es Nutzer, wenn wir `touched` weglassen und sofort beim Laden der Seite rote Fehlermeldungen anzeigen?

- Welchen Vorteil bringt `nonNullable: true` beim `FormControl`, wenn du später `this.form.reset()` aufrufst?

## Schritt 7: HTTP-Requests, APIs & `toSignal()`

Jetzt wagt sich unsere App vor die Haustür ins Internet! Wir fragen eine echte REST-API nach Daten.

Dabei gilt eine goldene Regel für alle Netzwerk-Anfragen: **Das Internet ist kein Sofort-Automat.** Manchmal dauert die Antwort zwei Sekunden (Ladezustand), manchmal ist der Server im Feierabend (Fehlerzustand), und im besten Fall kommen die Daten sauber an (Erfolgszustand). Eine gute Oberfläche fängt alle drei Fälle ab.

### `HttpClient`, Observables & der Brückenschlag zu Signals

- **Aktivieren in `app.config.ts`:** Genau wie beim Router trägst du `provideHttpClient()` in das `providers`-Array ein.

- **`HttpClient` injizieren:** `private http = inject(HttpClient);` – und schon kannst du `this.http.get<Todo[]>(url)` aufrufen.

- **Observable vs. Signal:** `HttpClient` liefert aus Tradition ein RxJS-`Observable` zurück (quasi einen Datenstrom, den man abonnieren muss). Damit du im Template trotzdem entspannt mit Signals arbeiten kannst, gibt es zwei bequeme Wege:

  1. Du verwaltest `todos = signal<Todo[]>([])`, `isLoading = signal(true)` und `error = signal<string | null>(null)` im Service oder in der Komponente und befüllst sie im `.subscribe({ next: ..., error: ... })`.

  2. Oder du wandelst ein Observable mit `toSignal()` (aus `@angular/core/rxjs-interop`) direkt in ein Signal um – bzw. nutzt ab Angular 19+ die neuen deklarativen Helfer `resource()` / `httpResource()`.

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
**Antwort:** `count` ist ein Signal. Mit `count()` lesen wir den aktuellen Wert aus dem Signal. Ohne Klammern würde das Template nicht den Zählerstand anzeigen.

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

### Schritt 6: Formulare & Validierung (Reactive Forms)

**Frage 1: Warum nervt es Nutzer, wenn wir `touched` weglassen und sofort beim Laden der Seite rote Fehlermeldungen anzeigen?**  
**Antwort:** Beim ersten Anzeigen hat der Nutzer noch gar keine Gelegenheit gehabt, etwas einzugeben. Sofortige Fehlermeldungen wirken daher wie ein Vorwurf für einen Fehler, den er noch nicht machen konnte. `touched` hilft, Hinweise erst nach der Interaktion einzublenden.

**Frage 2: Welchen Vorteil bringt `nonNullable: true` beim `FormControl`, wenn du später `this.form.reset()` aufrufst?**  
**Antwort:** Ein nicht-nullbares Control wird beim Zurücksetzen auf seinen Startwert zurückgesetzt, statt `null` anzunehmen. Dadurch bleibt auch der TypeScript-Typ des Feldwerts ohne `null`.

### Schritt 7: HTTP-Requests, APIs & `toSignal()`

**Frage 1: Warum ist es eine super Idee, beim Testen die API-URL einmal absichtlich falsch zu schreiben?**  
**Antwort:** So testest du nicht nur den Erfolgsfall, sondern auch, ob deine App einen Netzwerkfehler erkennt und verständlich anzeigt. Eine gute Fehleransicht sollte nicht erst dann auffallen, wenn ein echter Server ausfällt.

**Frage 2: Warum lagern wir `http.get(...)` in einen eigenen Service aus, statt die URL direkt in `TodosPage` zu hartcodieren?**  
**Antwort:** Der Service bündelt den Zugriff auf die API an einer Stelle. Dadurch kann die Seite sich auf die Darstellung konzentrieren, und URL oder Ladeverhalten lassen sich leichter wiederverwenden, testen und später ändern.
