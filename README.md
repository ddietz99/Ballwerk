[README.md](https://github.com/user-attachments/files/36778513/README.md)
# Ballwerk – Fußball-Mattentraining

Eine statische, installierbare Web-App. Enthalten sind die Trainings-App (animierte Übungen, eigene Trainings, Punkte und Erfolge) und der experimentelle Kameratest für eine Matte mit sechs nummerierten Positionen.

Kein Build, kein Server, keine kostenpflichtige Software und kein API-Schlüssel erforderlich.

## 1. Kostenlos auf GitHub Pages veröffentlichen

1. Melde dich bei GitHub an und erstelle unter **New repository** ein Repository, z. B. `ballwerk`. Wähle für GitHub Free **Public**.
2. Entpacke das ZIP-Archiv auf deinem Computer.
3. Öffne das Repository in GitHub. Wähle **Add file → Upload files**. Lade alle Dateien und den Ordner `icons` aus dem entpackten Projekt in die oberste Ebene hoch (nicht das ZIP und nicht einen zusätzlichen übergeordneten Ordner). Falls `.nojekyll` im Dateimanager verborgen ist, kannst du diese leere Datei direkt in GitHub anlegen. Sie ist für diesen einfachen Dateiaufbau optional.
4. **Commit changes** (z. B. in den Branch `main`).
5. Öffne **Settings → Pages**. Unter **Build and deployment → Source** wähle **Deploy from a branch**. Als Branch `main`, als Ordner `/(root)`, dann **Save**.
6. Warte auf den veröffentlichten Link. Er hat bei einem Projekt-Repository normalerweise die Form `https://DEIN-GITHUB-NAME.github.io/ballwerk/`. Wähle bzw. kontrolliere **Enforce HTTPS** in den Pages-Einstellungen.

Die offiziellen Schritte stehen unter https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site .

## 2. Auf dem Smartphone oder Tablet installieren

- Android (z. B. Chrome): Öffne die GitHub-Pages-Adresse direkt im Browser. Tippe auf **App installieren** oder wähle diese Option im Browsermenü. Wenn der Browser keine Installationsoption anbietet, gibt es meist **Zum Startbildschirm hinzufügen**.
- iPad/iPhone: Öffne die Adresse in Safari, tippe auf **Teilen**, dann **Zum Home-Bildschirm**.
- Auf dem Computer kannst du sie einfach im Browser benutzen.

Die App lädt beim ersten erfolgreichen Online-Aufruf ihre beiden Ansichten in den lokalen Offline-Cache. Nach abgeschlossener Einrichtung sind Training und Kameratest grundsätzlich auch ohne Internet nutzbar, sofern die Browser-/Geräteberechtigungen für den Kamerazugriff bestehen. Installation und Offline-Cache hängen vom Browser ab; ein erster Aufruf online ist notwendig.

## 3. Trainingsfortschritt und Sicherung

Punkte, abgeschlossene Übungen, Trainingszeit, Trainingskalender, Wochenziele, Levels, eigene Übungen und der aktuelle Plan werden **lokal im Browser auf dem benutzten Gerät** gespeichert. Sie bleiben bei normalen Seitenaktualisierungen und beim Schließen der App erhalten. Eine neue Hosting-Adresse, ein anderer Browser oder ein anderes Gerät hat einen eigenen Speicher; eine Neuinstallation oder das Löschen von Browserdaten kann den bisherigen Speicher entfernen.

- Unter **Erfolge → Fortschritt sichern** lässt sich eine Komplettsicherung (JSON) aus Plan, Übungen, Einstellungen und Fortschritt herunterladen und auf einem anderen Gerät wiederherstellen.
- Die bisherigen getrennten Export-/Importoptionen sind weiterhin vorhanden, damit du bestehende Fortschritte von der bisherigen ChatGPT-Webversion übernehmen kannst.
- Für den Umzug: Exportiere dort den bisherigen Trainingsplan und den Fortschritt als JSON. Öffne die neue GitHub-Pages-Adresse und importiere beide Dateien in den jeweils passenden Bereichen.
- Optional kannst du unter **Erfolge** den Browser um dauerhafte Speicherung bitten. Der Browser entscheidet, ob das gewährt wird. Regelmäßige private Sicherungen bleiben sinnvoll.

**Keine Trainingsdaten in GitHub hochladen!** Veröffentliche ausschließlich die Projektdateien. Deine Sicherungsdateien gehören auf ein privates Gerät oder in einen privaten, geschützten Ordner. Die öffentlich zugängliche App enthält keine Namen, Fotos, Aufnahmen, API-Schlüssel oder persönlichen Trainingsprotokolle. Alle Fortschritte werden erst auf dem jeweiligen Gerät erzeugt.

Es gibt derzeit keine Anmeldung, kein automatisches Cloud-Backup und keine Synchronisierung zwischen Geräten. Der PWA-Cache enthält Programmdateien, nicht Trainingsvideos.

## 4. Kameratest

Öffne **Kamera-Test** im Hauptmenü. Die Anordnung entspricht 3–4–5 vorne und 2–1–6 auf der Spielerseite.

- Smartphone stabil und möglichst steil über der Matte ausrichten.
- Kamera im Browser freigeben (kein Audio).
- Den Ball nacheinander auf 3, 5, 6 und 2 legen, im Bild jeweils die Ballmitte antippen.
- Farbverfolgung beobachten, bei Bedarf Ballgröße/Empfindlichkeit justieren.
- Zieltest starten.

Die Erkennung ist ein Prototyp: farbige, ungefähr runde Flächen werden lokal verfolgt. Es werden keine Bilder oder Videos aufgenommen, gespeichert oder zur Analyse hochgeladen. Der Kameratest vergibt noch keine Trainingspunkte und prüft die Ballposition, nicht den verwendeten Fuß. Die Kamera wird beim Verlassen der Seite gestoppt. Die Praxistauglichkeit mit einem echten Ball muss überprüft werden.

## 5. Dateien und Updates

```
index.html                 Trainings-App
camera.html                experimenteller Kameratest
manifest.webmanifest       installierbare Web-App (PWA)
pwa.js                     Einrichtungs- und Installationslogik
sw.js                      Offline-Cache
icons/                     App-Symbole
.nojekyll                  statischer Dateimodus für GitHub Pages
README.md                  Anleitung
```

Um eine neue Version zu veröffentlichen, die entsprechenden Dateien im GitHub-Repository ersetzen und committen. Die Pfade sind relativ und funktionieren auch unter `/<repository>/`. Der Offline-Cache aktualisiert Online-Aufrufe; bei größeren Änderungen kannst du zusätzlich den Wert `BUILD` in `sw.js` auf eine neue eindeutige Versionsnummer setzen. Vor einem Update empfiehlt sich eine private Komplettsicherung des Trainingsfortschritts.

Das Paket enthält keine ChatGPT-Site-Konfiguration, kein Git-Verzeichnis, keine Zugangsdaten und keine persönlichen Bilder.
