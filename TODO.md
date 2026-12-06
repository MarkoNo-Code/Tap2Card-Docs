# Tap2Card-Docs — offene Punkte

Stand: 09.09.2026, nach dem Redesign auf die Design-Familie
(`MarkoNoDev/docs/DESIGN_FAMILY.md`).

Am 11.09.2026 im Browser abgenommen, committet und gepusht. `README.md` und
diese Datei werden per `_config.yml` nicht mit ausgeliefert.

---

## 1. Beim nächsten App-Release

- [ ] **In-App-Links ausliefern.** Seit 06.12.2026 auf `main` (`15b2c3e`): Anmeldebildschirm
      („Mit dem Fortfahren stimmst du den Nutzungsbedingungen zu …“) und Einstellungen → Über
      die App, beide Plattformen, Sprache nach Gerät. Kommt mit dem nächsten Release; bis dahin
      fehlt der Datenschutz-Link in der App, den beide Stores verlangen.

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

## 3b. Nutzungsbedingungen (seit 06.12.2026)

- [ ] **Juristisch nicht geprüft**, wie die Datenschutztexte. Bilden ab, was der
      Code tut (Käufe am Konto, Rücknahme bei Store-Erstattung, Löschung mit
      30 Tagen Frist, 30 Tage Link-Sichtbarkeit, Tags unbefristet).
- [ ] **Mindestalter 16** ist eine Festlegung, keine Vorgabe aus dem Code — die
      App prüft kein Alter. Datenschutzerklärung nennt bisher keins; nachziehen.
- In-App-Links: siehe §1.
- Bewusst **kein Schiedsgerichtsvorbehalt** (anders als Ausgetrunken): gegenüber
  Verbrauchern in CH/EU kaum durchsetzbar. Gerichtsstand Winterthur plus
  Verbrauchergerichtsstand.

## 4. Produktseite (seit 06.12.2026)

- [ ] **Social-Media-Links** in den Footer, sobald die Konten existieren
      (Plan: `Tap2Card/Marketing/SOCIAL_MEDIA.md`).
- [ ] **Screenshots erneuern**, sobald sich die Oberfläche sichtbar geändert hat
      (aktuell Stand 21.07.2026, vor Settings-Redesign und Premium-Designs).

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
