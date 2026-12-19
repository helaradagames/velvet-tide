# VELVET TIDE — Open Horizons
HELARADA GAMES · Web-App / PWA

## GitHub Pages
1. ZIP entpacken. Alle Inhalte (nicht den übergeordneten Ordner) in den Repository-Stamm hochladen.
2. Settings → Pages → Build and deployment → Deploy from a branch → main → / (root) → Save.
3. Die von GitHub Pages angezeigte HTTPS-Adresse in Safari öffnen.
4. Optional: Safari → Teilen → Zum Home-Bildschirm.

Keine Build-Schritte, externen Bibliotheken oder API-Schlüssel erforderlich. Der Service Worker ermöglicht Offline-Start nach erfolgreichem erstmaligem Laden über HTTPS. Spielstände sind nicht dauerhaft gespeichert. GitHub Pages benötigt ein dafür geeignetes Repository bzw. einen geeigneten Tarif.

## Steuerung
Virtueller Joystick oder WASD/Pfeiltasten. In der Nähe eines Ortes Interagieren bzw. E drücken. Zwei Finger zum Zoomen. Charaktereditor, Tasche, Logbuch und Beziehungen im Dock.

## Lokal testen
`python3 -m http.server 8000` im Ordner ausführen und `http://localhost:8000` öffnen.
