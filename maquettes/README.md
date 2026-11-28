# Maquettes web — Alex Boud

Galerie interactive de six directions artistiques pour le site professionnel d’Alex Boud.

## Contenu

- 6 maquettes visuellement distinctes
- Sélecteur commun entre les directions
- Aperçu Desktop / Mobile
- Navigation sticky
- Menu hamburger adapté à chaque style
- Interface responsive

## Développement

Depuis le dossier racine `APPLICATION-ALEXBOU` :

```powershell
npm --prefix .\maquettes install
npm --prefix .\maquettes run typecheck
npm --prefix .\maquettes run build
```

Ou, après être entré dans le sous-projet :

```powershell
cd .\maquettes
npm install
npm run typecheck
npm run build
```

Après compilation, ouvrir [index.html](./index.html) dans un navigateur. Le build génère `dist/main.js` à partir de `assets/js/main.ts`.

## Structure

```text
maquettes/
├── index.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── img/
│   │   └── .gitkeep
│   └── js/
│       └── main.ts
├── tsconfig.json
└── package.json
```
