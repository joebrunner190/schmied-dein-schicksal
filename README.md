# Forge — Deine tägliche Praxis

Ein Tracker für Kraft, Atem, Gewicht und Alkohol-Check-ins. Läuft als
installierbare Web-App (PWA), komplett offline, ohne Konto und ohne Server.

**Alle Daten bleiben auf dem Gerät.** Nichts wird übertragen, es gibt keine
externen Skripte und keine Analyse-Dienste. Der Speicher hängt am Browser —
darum regelmäßig über *Logbuch → JSON exportieren* sichern.

## Aufs iPhone bringen

1. Die veröffentlichte Adresse in **Safari** öffnen (nicht Chrome — nur Safari
   darf auf iOS zum Home-Bildschirm hinzufügen).
2. Teilen-Symbol → **Zum Home-Bildschirm**.
3. Die App startet danach ohne Browserleiste und funktioniert offline.

Für den Ton bei der Atemübung: den **Klingelton-Schalter** an der linken
Gehäuseseite ausschalten. iOS stummt Web-Audio sonst hart.

## Aufbau

Eine einzige `index.html` mit eingebettetem CSS und JavaScript, dazu ein
Service Worker für den Offline-Betrieb. Kein Framework, kein Build-Schritt —
Datei ändern, neu laden, fertig.

| Datei | Zweck |
|---|---|
| `index.html` | Die komplette App |
| `sw.js` | Offline-Cache |
| `manifest.json` | Installierbarkeit, Symbole, Schnellaktionen |
| `icon-*.png` | App-Symbole (180 für iOS, 192/512 fürs Manifest) |

### Beim Ändern wichtig

In `sw.js` die `VERSION` hochzählen. Sonst liefert der Cache auf bereits
installierten Geräten weiter die alte Fassung aus.

## Trainingslogik

Der Plan startet bei etwa der Hälfte dessen, was locker möglich ist. Erst nach
**zwei sauberen Einheiten** steigt das Ziel eine Stufe; nach zwei als *zu schwer*
markierten Einheiten sinkt es wieder. Ist die Wiederholungsgrenze erreicht,
kommt ein Satz dazu, danach die nächstschwerere Variante.

Die **Minimalversion** (ein Satz je Übung) hält die Gewohnheit am Leben, ohne
das Ziel zu erhöhen — für Tage, an denen sonst gar nichts passieren würde.

## Atemübung

Angelehnt an die Wim-Hof-Methode: mehrere Runden kräftiges Atmen, dann die
Luft nach dem Ausatmen anhalten, dann ein tiefer Recovery-Atemzug.

> Diese Technik kann Benommenheit und in seltenen Fällen Ohnmacht auslösen.
> Nur im Sitzen oder Liegen üben — **niemals** im Wasser, unter der Dusche,
> beim Autofahren oder irgendwo, wo ein Sturz gefährlich wäre.
