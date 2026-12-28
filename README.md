# Wallborn — GitHub Pages

Cette version du site Wallborn est entièrement statique et se déploie gratuitement avec GitHub Pages depuis un dépôt public.

## Publication rapide

1. Créez un dépôt GitHub public.
2. Décompressez cette archive et envoyez tous les fichiers à la racine du dépôt.
3. Dans **Settings → Pages → Build and deployment**, choisissez **GitHub Actions**.
4. Envoyez une modification sur la branche `main`, ou lancez manuellement le workflow **Deploy Wallborn to GitHub Pages** dans l’onglet **Actions**.

Le site sera disponible à l’adresse `https://VOTRE-COMPTE.github.io/NOM-DU-DEPOT/`. Le workflow configure automatiquement ce sous-chemin.

## Utiliser votre propre domaine

1. Dans **Settings → Secrets and variables → Actions → Variables**, ajoutez une variable nommée `CUSTOM_DOMAIN` contenant uniquement votre domaine, par exemple `wallborn-game.com`.
2. Dans **Settings → Pages → Custom domain**, saisissez le même domaine.
3. Configurez chez votre registrar les enregistrements DNS indiqués par GitHub.
4. Relancez le workflow.

Le workflow crée automatiquement le fichier `CNAME` dans le site publié et retire le sous-chemin du dépôt lorsque cette variable est présente.

## Lancer le site localement

Prérequis : Node.js 22.13 ou plus récent et pnpm.

```bash
pnpm install
pnpm dev
```

## Modifier le site

- Textes anglais, français, russe et chinois simplifié : `app/site-copy.ts`
- Styles : `app/globals.css`
- Métadonnées et aperçu social : `app/localized-metadata.ts`
- Images : `public/`
- Lien de la démo : constantes de téléchargement dans `app/home.tsx`

Le site ne nécessite ni serveur, ni base de données, ni compte Cloudflare.

## Website localization

The landing page and the four crawlable language routes share one template: `app/home.tsx` and `app/site-copy.ts`. Root defaults to English and detects the visitor's stored or supported browser language; explicit routes `/en/`, `/fr/`, `/ru/` and `/zh-cn/` always show that language. Each route is statically exported with its own HTML language, metadata, alternate-language links and real accessible language links. The site's language choice does not modify the downloaded game's preferences or published build.

Shared in-game terms are generated from the game’s reviewed PO catalogs, not independently translated. After updating game terminology, run `node scripts/sync-game-terms.mjs <path-to-WallBorn/locale>`, review the diff, and refresh the website prose if necessary. The small generated module is `app/game-terms.ts`.

Chinese text uses a self-hosted WOFF2 subset of the same official Noto Sans SC variable font used by the game (https://github.com/google/fonts/tree/main/ofl/notosanssc). The renamed WallBorn Han Web derivative is OFL-licensed; see `public/fonts/NotoSansSC-OFL.txt`. The generator pins the upstream font and license hashes, and includes every CJK character in the website text and game term module. If Chinese copy changes, use Python 3 and `fonttools[woff]==4.69.1` with `brotli==1.2.1`, then run `python scripts/build-web-chinese-font.py --font NotoSansSC-wght.ttf --license OFL.txt`. No external font request at runtime.

After building, run `node scripts/check-static-localization.mjs /wallborn-game` for the public Pages base path (omit the argument for a root deployment). This verifies all routes, native headings and boss name, language links, unchanged current public build download IDs, checksum link and local assets. A future release that changes download IDs or build identifier should update the corresponding expected values in this test.
