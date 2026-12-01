# Zetamaths

Dépôt public pré-configuré pour héberger **Zetamaths** en tant qu’application web (PWA hors-ligne + GitHub Pages + lanceurs Windows / Mac / Linux).

## Structure prête à l’emploi

```text
Zetamaths/
├── index.html                 # Point d'entrée PWA
├── manifest.webmanifest       # Manifeste d'installation mobile & bureau
├── sw.js                      # Service Worker hors-ligne
├── css/
│   ├── tailwind.css           # CSS compilé localement (zéro CDN)
│   └── design-system.css      # Thème clair & sombre
├── js/
│   ├── data.js                # Données pédagogiques Zetamaths
│   └── app.js                 # Logique applicative
├── icons/                     # Icônes Zetamaths (SVG + PNG 180/192/512)
├── server.js                  # Serveur local zéro dépendance
├── package.json               # `npm start`
├── Lancer-App-Windows.bat     # Lanceur fenêtre d'application Windows
├── Lancer-App-Mac.command     # Lanceur fenêtre d'application macOS
└── Lancer-App-Linux.sh        # Lanceur fenêtre d'application Linux
```

## Déployer votre contenu Zetamaths

Dans votre conversation Antigravity Zetamaths, remplacez `index.html`, `css/`, `js/` (et mettez à jour `CORE_ASSETS` dans `sw.js` si vous ajoutez des fichiers), puis poussez sur la branche `main` : GitHub Pages mettra automatiquement le site en ligne à jour.
