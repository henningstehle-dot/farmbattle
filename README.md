# FarmBattle 0.1.0
Design-Testversion mit lokalen Beispieldaten. Keine Anmeldung, keine echten Duelle, keine Datenbank.

## Lokal testen
ZIP entpacken und index.html öffnen. Für PWA-Funktionen einen HTTP-Server verwenden: `python -m http.server 8000` im Projektordner; anschließend localhost:8000 im Browser öffnen.

## GitHub Pages
1. Neues öffentliches Repository `farmbattle` anlegen.
2. Alle Dateien und den Ordner assets aus dem ZIP direkt in die Wurzel des Repositorys hochladen (nicht einen übergeordneten Ordner).
3. Settings → Pages → Deploy from a branch → main → / (root) → Save.
4. Nach erfolgreichem Deployment die unter Pages angezeigte Adresse öffnen. Auf dem Smartphone kann die App über das Browser-Menü zum Startbildschirm hinzugefügt werden.

## Technik
HTML, CSS und JavaScript ohne Build-Schritt oder externe Bibliotheken. Für diese frühe Designversion bewusst statt React/TypeScript gewählt. Die spätere Architektur bleibt offen. PWA-Manifest und einfacher Offline-Cache vorhanden; Installation und Offline-Verhalten auf realen Geräten noch zu testen.

## Änderungsprotokoll
0.1.0: Dashboard, Original-Logoentwürfe, App-Icon, responsive Navigation, Beispielstatistiken, Abzeichen, Platzhalteransichten und Benachrichtigungsdialog. Landschaft als eigene SVG-Illustration.
