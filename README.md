# Unsere Hochzeit · Oliven & Liebe

Eine fertige, responsive Hochzeitseinladung in Olivgrün, Salbei und warmem Creme. Ohne Installation oder Build-Schritt; alle Schriften und Illustrationen funktionieren ohne externe Downloads.

## 1. Eure Inhalte eintragen

Öffnet `config.js` in einem Texteditor. Das Hochzeitsdatum und die Rückmeldefrist sind leer und werden ausgeblendet. Prüft vor dem Versand den Eingang der Rückmeldungen in Formspree und ergänzt bei Bedarf Datum, Uhrzeiten und Rückmeldefrist. Dort stehen Namen, Datum, Ort, Rückmeldefrist, Texte, Tagesablauf, Hotelempfehlungen und Kontaktadresse. Alle Angaben in eckigen Klammern sind Platzhalter. Anführungszeichen bei Änderungen beibehalten; ein Apostroph in einem Text muss bei einfachen Anführungszeichen als `\'` geschrieben werden.

Bei Hotels fügt ihr in `url: ''` den vollständigen HTTPS-Link ein, z. B. den direkten Booking-Link zur Unterkunft. Die drei Zimmerkategorien des Lime Hotel Faliraki sind bereits verlinkt. Ohne Link erscheint „Unsere Empfehlung folgt in Kürze“. Die Karten sind keine Buchungsmaschine: Die Gäste buchen selbst beim Anbieter.

Weitere Hotelkarten könnt ihr durch Kopieren eines Eintrags in der Liste `hotels` ergänzen. Die Anzahl ist nicht auf drei beschränkt. Eigene Farben stehen oben in `style.css`.

Zur lokalen Ansicht `index.html` per Doppelklick öffnen. Für die echte Rückmeldung die veröffentlichte Seite verwenden.

## 2. Rückmeldungen aktivieren – wichtig

Der Formspree-Endpunkt `https://formspree.io/f/mkjokrro` ist in `config.js` eingetragen. Beim Klick auf „Rückmeldung senden“ schickt `app.js` die Formulardaten per JavaScript (`fetch`, POST) direkt an Formspree. Die Bestätigung erscheint auf derselben Seite. Es ist keine zusätzliche Bibliothek nötig.

- **Zusage:** eigener Vorname, ein Pflichtfeld pro Begleitung und die automatisch berechnete Gesamtzahl.
- **Absage:** eigener Vorname und Absage. Die übermittelte Personenzahl ist 0.
- Die Rückmeldungen findet ihr im Formspree-Dashboard unter dem Formular mit der ID `mkjokrro`. Testet auf der veröffentlichten Seite eine Zusage und eine Absage und prüft dort den Eingang.

## 3. Auf GitHub hochladen und veröffentlichen

Das Projekt ist vorbereitet. Ein Repository in eurem GitHub-Konto muss noch erstellt werden, falls das nicht über eine verbundene GitHub-Integration erfolgt ist.

1. https://github.com/new öffnen, ein Repository mit dem Namen `unsere-hochzeit` erstellen. Für GitHub Free kann hierfür ein öffentliches Repository verwendet werden. README beim Anlegen aktivieren, damit die Oberfläche direkt Dateien zum Hochladen anbietet.
2. In der Repository-Ansicht **Add file → Upload files** wählen.
3. Den Inhalt dieses Projektordners hochladen: `index.html`, `style.css`, `config.js`, `app.js`, `assets/`, `README.md` und optional `.nojekyll`. `index.html` muss direkt im Hauptverzeichnis des Repositorys liegen, nicht in einem zusätzlichen Unterordner. Die ZIP-Datei selbst nicht hochladen.
4. **Commit changes** wählen und auf den Branch `main` speichern.
5. **Settings → Pages → Build and deployment** öffnen.
6. Unter **Source** die Option **Deploy from a branch** auswählen.
7. **Branch: main**, **Folder: /(root)** einstellen und **Save** wählen.
8. Warten, bis GitHub Pages fertig ist. Die genaue Adresse findet ihr unter **Settings → Pages**. Bei diesem Repositorynamen ist sie gewöhnlich `https://DEIN-GITHUB-NAME.github.io/unsere-hochzeit/`.
9. Seite auf Handy und Laptop aufrufen, alle Hotellinks und das Formular prüfen. Den Link erst danach an Gäste senden.

Die Seite ist nach der Veröffentlichung im Internet erreichbar. `noindex` bittet Suchmaschinen um Nichtaufnahme, ist aber kein Passwortschutz. Es ist keine eigene Domain notwendig. Eine Passwortfunktion ist nicht enthalten.

## Alternativ: mit Git hochladen

Das folgende Beispiel setzt Git und GitHub CLI sowie ein angemeldetes GitHub-Konto voraus. Im Projektordner ausführen. Der Befehl erstellt ein öffentliches Repository; ihr könnt die Sichtbarkeit entsprechend eurem GitHub-Tarif anders wählen.

```sh
git init -b main
git add .
git commit -m "Hochzeitseinladung mit Olivenmotiv"
gh repo create unsere-hochzeit --public --source=. --remote=origin --push
```

Danach GitHub Pages wie oben in den Repository-Einstellungen aktivieren. Das Repository ist kein GitHub-Projects-Board; es enthält den Website-Quellcode.

## Quellen / Einrichtung

- GitHub Pages veröffentlichen: https://docs.github.com/de/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- GitHub Pages erstellen: https://docs.github.com/de/pages/getting-started-with-github-pages/creating-a-github-pages-site
- Formspree-Formulare: https://help.formspree.io/articles/building-your-form/submit-forms-with-javascript-ajax
- Formspree-Limits: https://help.formspree.io/articles/form-and-project-settings/system-limits

## Dateien

- `index.html`: Aufbau und Formular
- `config.js`: alle persönlichen Inhalte, Hotellinks und Formular-URL
- `style.css`: Farben, Layout und mobile Ansicht
- `app.js`: sichere Inhaltsanzeige und Rückmeldung
- `assets/olive.svg`: eigene Olivenzweig-Illustration

Keine Datenbank, kein Node-Projekt, keine Paketinstallation und kein Build nötig. Die Website benötigt JavaScript für konfigurierte Inhalte und Rückmeldungen.
