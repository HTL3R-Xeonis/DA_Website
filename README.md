# Xeonis Website

Kompakte Landingpage fuer die HTL 3 Rennweg Diplomarbeit **Xeonis**.

## Inhalt
- `index.html`: Startseite mit Hero, Projektzielen, Ergebnis, Projektstatus, Rackplan (3D) und Sponsoren
- `team.html`: Teamvorstellung
- `en/`: englische Fassung der drei Seiten (`en/index.html`, `en/team.html`, `en/impressum-kontakt.html`), gleicher Aufbau, gleiche CSS-/JS-/Bild-Dateien über `../`. Der Umschalter `DE`/`EN` steht in der Navigation jeder Seite, es gibt keine automatische Weiterleitung nach Browser-Sprache. Die Seiten tragen `<html lang="en" data-base="../">`: `js/stats.js` und `js/rack.js` wählen daran Sprache und Pfad (Zahlen- und Datumsformat, Rollen und Beschriftungen des Racks stehen in `DEVICES` als `role_en`, `count_en`, `name_en`). Das Impressum ist rechtlich in der deutschen Fassung maßgeblich, die englische weist darauf hin. Wer einen Text ändert, ändert ihn in beiden Fassungen. `hreflang`-Verweise stehen in allen sechs Seiten und in `sitemap.xml`; das Vorschaubild `assets/og-image.png` ist für beide Sprachen dasselbe
- `impressum-kontakt.html`: Impressum und Kontakt
- `css/style.css`: Gesamtes Styling (inkl. responsive Regeln)
- `js/main.js`: Mobile Navigation + Reveal-Animation + Screenshot-Leiste (wandert alle 2,6 s von rechts nach links von Bild zu Bild, bleibt bei Bedienung durch Maus, Finger, Rad, Tastatur oder Bildlaufleiste stehen und läuft nach 5 s ohne Eingabe weiter; mit „reduzierte Bewegung“ läuft sie nie von selbst)
- `css/rack.css`, `js/rack.js`: drehbares 3D-Rack (reines CSS 3D, ohne Bibliothek), jedes Gerät als Körper mit eigener Tiefe, dazu schematisch nachgebaut: Doppelboden, Gehäuse mit Füßen, Steckdosenleisten und eine Beleuchtung, die sich mit dem Drehwinkel ändert. Die Geräte stehen im Array `DEVICES` in `js/rack.js` (Name, Rolle, Höheneinheiten, Tiefe in mm; die Tiefen sind geschätzt und gehören nachgemessen), die Rack-Maße in `css/rack.css`
- `assets/rack/`: Vorder- und Rückseite des Racks aus dem Rackplan (`Xeonis_Rackplan_TOFT_Vorder_Rückseite.pdf`), freigestellt und pixelgleich als verlustfreies WebP
- `css/arch.css`: interaktive Übersicht „Der Aufbau Ginnungagaps“ (Radio-Eingaben, Auswahl per Klick, Tastatur oder – mit kleinem JS in `js/main.js` – schon beim Darüberfahren mit der Maus, `:checked`-Selektoren, auf Handys und Hochkant-Tablets bis 860 px ausgeblendet)
- `css/contact.css`: Seite „Kontakt, Impressum & Datenschutz“ (Karten, Fakten als Beschreibungsliste, Datenschutzabschnitt `#datenschutz`)
- `assets/ui/`: Screenshots von Igdrasyl für die Leiste, unverändert (nicht neu kodieren)
- `css/results.css`, `js/stats.js`: Abschnitte „Ergebnis“ (Komponenten mit Links zu GitHub) und „Projektstatus“ (Zahlen)
- `scripts/build_github_stats.py`, `.github/workflows/github-stats.yml`, `data/github-stats.json`: Die Zahlen (Repositories, Commits, Zeilen Code, davon Tests, Releases, Mitwirkende, Sprachen) stammen aus den öffentlichen Repositories der Organisation. Eine GitHub Action erzeugt die Datei täglich und committet sie bei Änderungen; von Hand: `python3 scripts/build_github_stats.py` (braucht `gh` oder `GITHUB_TOKEN`). Codezeilen = nicht leere Zeilen in Quellcode-Dateien (Python, JavaScript, HTML, CSS, Shell, ...) ohne eingebundene Fremdbibliotheken (`vendor`, `node_modules`); bei TopologyBuilder zählt der Entwicklungszweig `Mjonyr`
- `data/hardware.json`: Hardware-Zahlen (Server, TB Speicher, GB Arbeitsspeicher), von Hand gepflegt; Werte mit `null` werden auf der Seite nicht gezeigt
- `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`, `assets/og-image.png`: Symbole und Vorschaubild für Link-Vorschauen (Open Graph), aus dem Xeonis-Logo erzeugt
- `assets/`: Bilder und Logos (PNG-Bilder liegen als verlustfreies WebP vor, pixelgleich)

