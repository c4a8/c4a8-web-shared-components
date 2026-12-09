# Surface-Farbkonzept (Corp)

Quelle: Figma **Corp Library**, Seiten „Overview glueckkanja Corp Buttons on different Surfaces" und „… Corp Stage on different Surfaces" (node `2470-2`). Gilt für die Corp-Seite (glückkanja); die Produkt-Themes behalten vorerst ihr bisheriges `on-surface`-Verhalten.

Implementierung: `nuxt/src/assets/scss/components/_surface.scss` · Storybook: `Components/Cta → Surface Overview`

## Idee

Eine Sektion deklariert ihre Hintergrundfarbe **einmal** per Klasse; Buttons, Links, Headlines, Copy und Text-Highlights darin bekommen ihre Farben automatisch über CSS-Variablen-Vererbung. Kein `on-surface` mehr pro Button.

```html
<section class="surface-yellow">
  <cta text="Mehr erfahren" skin="primary" />      <!-- mid-blue, Hover #00508B -->
  <cta text="Kontakt" skin="secondary" />          <!-- Outline mid-blue -->
</section>
```

Für Ausnahmefälle kann ein einzelner Button direkt auf eine Surface gesetzt werden — die Klasse am Element gewinnt immer gegen den Container:

```html
<cta text="Mehr erfahren" skin="primary" :classes="'on-petrol'" />
```

## Die Flächen

`gk-blue (#0072C6)` ist bewusst **keine** Hintergrundfarbe — es gibt dafür keine Button-/Link-Regeln. Überall, wo gk-blue bisher als Hintergrund diente, wird stattdessen `gk-light-blue (#5CBBFF)` verwendet (als Akzentfarbe — Buttons, Borders, Highlight-Balken, Icons — bleibt gk-blue erlaubt).

| Klasse | Hintergrund | Primary (Initial → Hover) | Secondary (Initial → Hover) |
|---|---|---|---|
| `surface-light-blue` | gk-light-blue `#5CBBFF` | Weiß → Weiß-50, Text light-blue | Weiß → Weiß-80 |
| `surface-dark-blue` | gk-dark-blue `#000520` | light-blue → mid-blue, Text weiß | light-blue → mid-blue |
| `surface-yellow` | gk-yellow `#FCD116` | mid-blue → `#00508B`, Text weiß | mid-blue → `#00508B` |
| `surface-green` | gk-green `#ACD653` | mid-blue → `#00508B`, Text weiß | mid-blue → `#00508B` |
| `surface-orange` | gk-orange `#F8842C` | Weiß → Weiß-80-Tint, Text `#C66A23` | Weiß → Weiß |
| `surface-red` | gk-red `#E44418` | Weiß → Weiß-80-Tint, Text gk-red | Weiß → Weiß |
| `surface-purple` | gk-violet `#543B9C` | Weiß → Weiß-80-Tint, Text gk-violet | Weiß → Weiß |
| `surface-petrol` | gk-petrol `#008187` | Weiß → Weiß-80-Tint, Text gk-petrol | Weiß → Weiß |

`surface-light-blue` (die klassische gk-Hero-Fläche) kommt aus dem Stage-Artboard und entspricht dem heutigen gk-`on-surface`-Verhalten. Auf dem weißen Primary-Button ist der Text auf Orange nicht gk-orange, sondern das dunklere `#C66A23` (rj-dark-orange) — gk-orange hätte auf Weiß zu wenig Kontrast.

## Stage: Text, Links und Highlights

Aus dem Stage-Artboard definiert jede Surface zusätzlich:

| Klasse | Headline + Copy | Links (Initial → Hover) | Highlight-Balken |
|---|---|---|---|
| `surface-light-blue` | gk-dark-blue | Weiß → Weiß-80 | gk-yellow |
| `surface-dark-blue` | Weiß | light-blue → mid-blue | gk-mid-blue |
| `surface-yellow` | gk-dark-blue | mid-blue → `#00508B` | gk-orange |
| `surface-green` | gk-dark-blue | mid-blue → `#00508B` | gk-yellow |
| `surface-orange` | gk-dark-blue | Weiß → Weiß | gk-yellow |
| `surface-red` | gk-dark-blue | Weiß → Weiß | gk-orange |
| `surface-purple` | Weiß | Weiß → Weiß | gk-orange |
| `surface-petrol` | Weiß | Weiß → Weiß | gk-orange |

Die Link-Farbe folgt immer der Secondary-Button-Farbe. Der Highlight-Balken ist die `highlight-underline`/`highlight-animated`-Markierung (Overline-Tag der Stage); die Textfarbe des Tags folgt der Copy-Farbe.

## Mechanik

Die `surface-*`-Klasse setzt die Hintergrundfarbe, die Textfarbe (`color: var(--color-copy)`) und remappt die semantischen Tokens (`--color-primary*`, `--color-secondary*`, `--color-copy-on-*`, `--color-svg-icon*`, `--color-headlines`, `--color-copy`, `--color-link*`, `--color-highlight-second/-underline/-animated`) für ihren Teilbaum. `cta.vue` bleibt unverändert — es liest weiter dieselben Tokens. Die `on-<name>`-Klassen am Button remappen nur die Button-Tokens, nicht die Stage-Tokens.

- Die `*-on-surface`-Tokens werden innerhalb einer Surface auf dieselben Werte remappt: ein Button, der (noch) `onSurface` gesetzt hat, sieht dadurch identisch aus. Für neue Aufrufstellen `onSurface` weglassen.
- Verschachtelte, unterschiedliche Surfaces werden nicht unterstützt (Auflösung nach Quelltext-Reihenfolge, nicht nach DOM-Nähe).
- Die Werte sind noch nicht als Figma-Variablen modelliert; wenn das Konzept dort als Variablen angelegt wird, sollten die Mappings in den Token-Sync (`nuxt/scripts/sync-figma-tokens.mjs`) wandern.
