# Tap2Card-Docs — offene Punkte

Stand: 09.09.2026, nach dem Redesign auf die Design-Familie
(`MarkoNoDev/docs/DESIGN_FAMILY.md`).

Am 11.09.2026 im Browser abgenommen, committet und gepusht. `README.md` und
diese Datei werden per `_config.yml` nicht mit ausgeliefert.

---

## 1. Beim nächsten App-Release

- [ ] **Datenschutz-Link in der App fehlt** — weder Android noch iOS verlinken die
      Datenschutzerklärung. Apple 5.1.1(i) und Google Play verlangen ihn auch
      *in* der App, nicht nur im Store-Eintrag. Das Review hat es bisher nicht
      bemängelt, das kann sich bei jedem Update ändern.

## 2. Store-Material

Liegt nicht in diesem Repo: App-Icon-, Feature- und Präsentationsgrafiken sind
am 11.09.2026 nach `Claude-Projects/PlayStore-AppStore-Files/Tap2Card-Graphics/`
gewandert (nicht versioniert). Hier nur, was öffentlich ausgeliefert werden soll.

## 3. Inhaltlich noch offen

- [ ] **Ein Jurist hat da nicht draufgeschaut.** Die Datenschutztexte wurden am
      09.09.2026 inhaltlich geändert (Verantwortlicher jetzt Winterthur statt
      Deutschland, iOS und App Store ergänzt, Anmeldewege benannt, Apple-Widerruf
      bei Löschung, NFC-Verhalten unter iOS). Das Datum steht jetzt konsistent auf
      dem 09.09.2026. Die Änderungen bilden ab, was der Code tut — sie sind keine
      Rechtsberatung.
- [ ] **Nicht geprüft: was Tap2Card sonst noch verarbeitet.** Für Ausgetrunken
      wurde das systematisch durchgegangen (Firebase, Maps, Billing, Auth-Provider).
      Für Tap2Card steht nur fest: Supabase, Google Play Billing, Anmeldung per
      E-Mail / Apple / Google. **Kein** Firebase, **kein** Analytics, **kein**
      Crashlytics. Ob die Policy damit vollständig ist, ist nicht abschliessend
      geprüft — die sechs In-App-Käufe (Kartendesigns) tauchen im Text
      beispielsweise nirgends auf.

## 4. Produktseite (seit 06.12.2026)

- [ ] **Social-Media-Links** in den Footer, sobald die Konten existieren
      (Plan: `Tap2Card/Marketing/SOCIAL_MEDIA.md`).
- [ ] **Deutscher App-Store-Badge auf der Kartenseite** — die Produktseite `/de/`
      hat ihn seit 06.12.2026 (`assets/img/badges/app-store-de.svg`); die Kartenseite
      `Tap2Card/web/` zeigt deutschen Nutzern noch den englischen.
- [ ] **Screenshots erneuern**, sobald sich die Oberfläche sichtbar geändert hat
      (aktuell Stand 21.07.2026, vor Settings-Redesign und Premium-Designs).
- [ ] **Terms of Service fehlen.** Ausgetrunken hat welche, Tap2Card nicht — bei
      bezahlten Designs sinnvoll.

## 5. Aufräumen, wenn Zeit ist

- [ ] `_deploy/` ist eine gitignorierte Kopie zum Hochladen und aktuell synchron.
      Da GitHub Pages ohnehin aus dem Repo baut: prüfen, ob der Ordner überhaupt
      noch einen Zweck hat.

---

## Was fertig ist

Vier Seiten im Design der Familie: Übersicht, Privacy Policy (EN),
Datenschutzerklärung (DE), Kontolöschung (zweisprachig). Sprachumschalter als
echte Links statt JS, Inhaltsverzeichnis als sticky Spalte, Berechtigungen als
Karten mit Stroke-Icons statt Emoji, Theme-Umschalter mit dem Speicherschlüssel
`markono.theme`, Print-Stylesheet.
