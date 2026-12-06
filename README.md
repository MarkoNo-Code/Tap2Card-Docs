# Tap2Card — Dokumentation

Produktseite und öffentliche Rechts- und Datenschutzseiten für die Tap2Card-App,
ausgeliefert über GitHub Pages: **https://markono-code.github.io/Tap2Card-Docs/**

Die Startseite ist seit dem 06.12.2026 die Produktseite (Ziel für Social-Media-Bios
und Posts); die bisherige Dokumentübersicht liegt unter `/legal/`. Die URLs der
Rechtstexte haben sich dabei **nicht** geändert.

Die Rechtsseiten sind aus den Store-Einträgen verlinkt. Die Seite zur Kontolöschung
ist Pflichtbestandteil für Google Play und den App Store — sie muss ohne Login
und ohne installierte App erreichbar bleiben.

## Seiten

| Datei | URL | Inhalt |
|---|---|---|
| `index.html` | `/` | Produktseite (Englisch): Funktionen, Screenshots, Store-Badges, Hilfe |
| `de/index.html` | `/de/` | Produktseite (Deutsch), inhaltlich gleich |
| `legal/index.html` | `/legal/` | Übersicht der Rechtstexte, verlinkt alle Dokumente |
| `privacy-policy.html` | `/privacy-policy.html` | Privacy Policy (Englisch) |
| `datenschutzerklaerung.html` | `/datenschutzerklaerung.html` | Datenschutzerklärung (Deutsch) |
| `terms-of-service.html` | `/terms-of-service.html` | Terms of Service (Englisch) |
| `nutzungsbedingungen.html` | `/nutzungsbedingungen.html` | Nutzungsbedingungen (Deutsch) |
| `delete-account/index.html` | `/delete-account/` | Kontolöschung, zweisprachig |

Die beiden Sprachfassungen der Datenschutzerklärung sind **getrennte Seiten**,
kein JavaScript-Umschalter. Rechtstexte sollen unter einer eigenen, zitierbaren
URL stehen und ohne JS vollständig lesbar sein; die Kopfzeile verlinkt jeweils
die andere Sprache und `hreflang` verbindet die beiden für Suchmaschinen.

## Aufbau

```
Tap2Card-Docs/
├── assets/
│   ├── css/docs.css     # das gesamte Design, ein File
│   ├── js/docs.js       # nur Theme-Umschalter und Jahreszahl
│   └── img/             # App-Icon, Favicon, Store-Badges, Screenshots
├── index.html
├── de/index.html
├── legal/index.html
├── privacy-policy.html
├── datenschutzerklaerung.html
├── terms-of-service.html
├── nutzungsbedingungen.html
├── delete-account/index.html
└── _deploy/             # lokale Kopie, gitignored
```

Kein Build, keine Abhängigkeiten. Eine Datei im Browser öffnen ist die komplette
Entwicklungsschleife. Jede Seite trägt im `<head>` ein winziges Inline-Skript,
das das gespeicherte Farbschema vor dem ersten Paint setzt — ohne das blitzt beim
Laden das falsche Theme auf.

`_deploy/` ist eine lokale Kopie zum Hochladen und steht in `.gitignore`. Wenn du
Seiten änderst, spiegle sie dorthin, sonst laufen die beiden auseinander.

## Produktseite

- **Screenshots** in `assets/img/screens/` sind die Play-Store-Screenshots vom
  21.07.2026, als JPEG verkleinert (449 × 1000). Deren Ordner gibt es nicht mehr;
  die aktuellen Store-Bilder liegen in `Tap2Card/Design/Store-Graphics/`. Wenn
  sich die Oberfläche ändert, neu aufnehmen und ersetzen.
- **Store-Badges** in `assets/img/badges/` sind die offiziellen, unverändert — eine
  Kopie derselben Dateien wie in `Tap2Card/web/assets/badges/`.
- **Store-Links:** Play `com.tap2card`, App Store `id6760622313` (dieselben wie auf
  der Kartenseite `tap2card.markono.dev`). Das `apple-itunes-app`-Meta zeigt in
  Safari das App-Banner.
- **Zwei Sprachen als getrennte Seiten**, wie bei der Datenschutzerklärung: `/` Englisch,
  `/de/` Deutsch, verbunden über den EN/DE-Umschalter und `hreflang`. Ändert sich eine,
  die andere nachziehen. Das Deutsch duzt und nimmt die Begriffe aus der App
  (`values-de/strings.xml`: „Kontakte“, „Stil“, „Premium-Design“, „NFC-Tag“) und
  kommt ohne ß aus, damit es in Deutschland und der Schweiz gleich gut passt.
- **App-Store-Badges:** `app-store-en.svg` und `app-store-de.svg` sind Apples offizielle
  Badges (`Download_on_the_App_Store_Badge_…_092917`), unverändert. Der deutsche kommt von
  `toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/de-de`.
- **Telefonrahmen:** Die Screenshots haben oben ein leeres Band (ohne Statusleiste
  aufgenommen) und unten den leeren Gestenbereich. `.phone` zeichnet beides darüber:
  `assets/img/phone-status.svg` als Statusleiste, die Gestenleiste per CSS. Neue
  Screenshots ebenfalls ohne Statusleiste aufnehmen, sonst steht sie doppelt da.
- Aussagen über Funktionen nur, wenn der Code sie trägt (z. B. sucht die Kartensuche
  in Name, Position, Firma und E-Mail).

## Design-Familie

Diese Seiten gehören zu einer Familie aus drei Sites — markono.dev, Tap2Card-Docs
und Ausgetrunken-Docs. Sie teilen Struktur, Komponentennamen, Token-Vokabular und
die Theme-Mechanik; unterschiedlich sind nur Akzentfarbe, Grund und Schriftton.

**Kanonische Beschreibung: `MarkoNoDev/docs/DESIGN_FAMILY.md`** in `Claude-Projects`.
Dort steht auch, warum es bewusst *keine* gemeinsame CSS-Datei gibt und was beim
Ändern in allen drei Sites nachgezogen werden muss.

Die Akzentfarben stammen aus `Tap2Card/Android/.../ui/theme/Color.kt`:
Teal `#05556F` für hell, Türkis `#56C1D9` für dunkel. Keine Farbe wird für die
Website erfunden.

## Kontakt

tap2card@markono.dev

---

© 2026 Marko Nonninger. Alle Rechte vorbehalten.
