'use client';

import { useEffect, useState } from 'react';

type Lang = 'en' | 'fr';
const WINDOWS_DOWNLOAD_URL = 'https://drive.google.com/uc?export=download&id=1x0EKn-56KEzbmFkhcKEi1tWkKWGmW2P2';
const LINUX_DOWNLOAD_URL = 'https://drive.google.com/uc?export=download&id=1g40Tf6ZRPZ1AyF7gtbShMAtrOV84zcxc';
const WINDOWS_ARCHIVE_URL = 'https://drive.google.com/uc?export=download&id=16npSKSXyS0b2SNCDMNxroptBW1qhlQWd';
const PUBLIC_BUILD_ID = 'c6a9254ab4cb';
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const asset = (path: string) => `${BASE_PATH}${path}`;

const copy = {
  en: {
    nav: ['The game', 'The rivals', 'Screenshots'],
    status: 'ALPHA · WINDOWS + LINUX',
    eyebrow: 'A strategy roguelike of walls, wills & divine mischief',
    title: ['Outrun the rules.', 'Build the impossible.'],
    intro: 'The tabletop corridor game you love — twisted into a ruthless, run-based duel where walls become weapons, shortcuts become miracles, and every opponent rewrites the board.',
    download: 'Download for Windows',
    downloadMeta: 'Windows x64 · 176 MB · .exe',
    linuxDownload: 'Download for Linux',
    linuxDownloadMeta: 'Linux x86_64 · 95 MB · .tar.gz',
    windowsArchive: 'Windows ZIP (105 MB, instructions & licenses)',
    checksumLabel: 'SHA-256 checksums',
    buildLabel: 'Build',
    godotThanks: 'Made with Godot Engine 4.7. Thank you to the Godot community!',
    godotAttribution: 'Godot logo © 2017 Andrea Calabró · CC BY 4.0',
    gameplayLabel: 'ACTUAL GAMEPLAY',
    chainTitle: 'One move. A chain reaction.',
    chainBody: 'A Spring launches the pawn onto a Conveyor. The resulting movement sets off a Proximity and Recoil combination, then three Fuse explosions.',
    chainAlt: 'Actual Wallborn gameplay showing a pawn moving through devices and setting off a chain explosion.',
    scroll: 'Descend into the labyrinth',
    gameKicker: 'A familiar duel. A completely broken rulebook.',
    gameTitle: 'Quoridor — if the gods got bored.',
    gameOneLiner: 'A turn-based strategy game: each turn, move your pawn or play one Action from your hand.',
    gameBody: 'Reach the far side before your rival. Place walls to carve the path. That part is simple. Then Wallborn hands you a deck of impossible tools and asks: what if every sacred rule could bend?',
    gamePoints: [
      ['Run the walls', 'Vault, swing, grapple and sprint along the very barriers meant to stop you.'],
      ['Weaponize the maze', 'Build long, ghost, spiky and armored walls — then rotate, salvage or demolish them.'],
      ['Raise a fortress', 'Shape the battlefield turn by turn until your route is a shortcut and theirs is a prison.'],
    ],
    stats: [
      ['32', 'Relics', 'Combine blessings with dozens of Actions'],
      ['32', 'Route events', 'Including 6 tactical board challenges'],
      ['3', 'Acts to conquer', 'Combat · Event · Prayer · Boss'],
      ['8', 'Opponent archetypes', 'Distinct AI decks and tactics'],
    ],
    enemiesKicker: 'The board fights back',
    enemiesTitle: 'Increasingly wild opponents.',
    enemiesBody: 'A cautious mason is only the beginning. Every adversary arrives with a disclosed identity, a distinct loadout and one more reason to abandon your perfect plan.',
    enemies: ['The Rampart Keeper', 'Wallrunner Behemoth', 'Tar Baron', 'Rimblade Ice Colossus'],
    galleryKicker: 'From the current alpha',
    galleryTitle: 'Every match becomes its own monument.',
    galleryHint: 'Select a screenshot to inspect the board',
    galleryAlts: ['A chain of Fuse explosions changes the battlefield', 'Vault Pole into a Spring and Corner Bumper', 'The Rimblade Ice Colossus on a frozen board', 'Spreading Tar in a fight against the Tar Baron'],
    setupAlt: 'Wallborn combat just before a pawn moves onto a Spring and Conveyor device chain.',
    alphaKicker: 'The walls are still rising',
    alphaTitle: 'Play the latest alpha.',
    alphaBody: 'Wallborn is in active development in Godot 4.7. The full three-act structure and core systems are playable now; balance, AI and content continue to grow with every run.',
    alphaNotes: ['Windows & Linux x64', 'Free alpha', 'Keyboard & mouse', 'Easy · Medium · Hard'],
    alphaCta: 'Break into the demo',
    faqTitle: 'Before you enter',
    faq: [
      ['What is Wallborn?', 'A single-player strategy roguelike inspired by the tabletop game Quoridor, built around walls, movement Actions, Relics, Faith and escalating AI duels.'],
      ['Is this the finished game?', 'Not yet. This is a playable alpha, actively changing. Expect rough edges alongside fully working runs.'],
      ['How do I start?', 'On Windows, download and open WallBorn.exe. On Linux, extract the archive and run WallBorn.sh (or execute WallBorn.x86_64). Start a New Run. No installer is required. Google Drive may ask you to confirm a large file download.'],
    ],
    footerLine: 'Built by a Quoridor fan who wanted to break every rule.',
    inspired: 'Independently made and inspired by Quoridor. Not affiliated with its creators or publishers.',
  },
  fr: {
    nav: ['Le jeu', 'Les rivaux', 'Captures'],
    status: 'ALPHA · WINDOWS + LINUX',
    eyebrow: 'Un roguelike stratégique de murs, de volonté et de folie divine',
    title: ['Contournez les règles.', 'Bâtissez l’impossible.'],
    intro: 'Le jeu de couloir sur plateau que vous aimez — transformé en duel impitoyable où les murs deviennent des armes, les raccourcis des miracles et chaque adversaire réécrit le terrain.',
    download: 'Télécharger pour Windows',
    downloadMeta: 'Windows x64 · 176 Mo · .exe',
    linuxDownload: 'Télécharger pour Linux',
    linuxDownloadMeta: 'Linux x86_64 · 95 Mo · .tar.gz',
    windowsArchive: 'ZIP Windows (105 Mo, instructions et licences)',
    checksumLabel: 'Sommes SHA-256',
    buildLabel: 'Version',
    godotThanks: 'Réalisé avec Godot Engine 4.7. Merci à toute la communauté Godot !',
    godotAttribution: 'Logo Godot © 2017 Andrea Calabró · CC BY 4.0',
    gameplayLabel: 'CAPTURE DU JEU',
    chainTitle: 'Un déplacement. Une réaction en chaîne.',
    chainBody: 'Un ressort propulse le pion sur un convoyeur. Le déplacement déclenche ensuite des charges de proximité, de recul et trois explosions en chaîne.',
    chainAlt: 'Capture de Wallborn montrant un pion qui traverse des dispositifs et déclenche une réaction en chaîne.',
    scroll: 'Descendre dans le labyrinthe',
    gameKicker: 'Un duel familier. Des règles complètement brisées.',
    gameTitle: 'Quoridor — si les dieux s’ennuyaient.',
    gameOneLiner: 'Un jeu de stratégie au tour par tour : à chaque tour, déplacez votre pion ou jouez une Action de votre main.',
    gameBody: 'Atteignez l’autre rive avant votre rival. Posez des murs pour tracer le chemin. Jusque-là, tout va bien. Puis Wallborn vous donne un deck d’outils impossibles et pose une question : et si chaque règle sacrée pouvait plier ?',
    gamePoints: [
      ['Courez sur les murs', 'Sautez, pivotez, agrippez-vous et sprintez le long des barrières censées vous arrêter.'],
      ['Armez le labyrinthe', 'Bâtissez des murs longs, fantômes, piquants et blindés — puis tournez, recyclez ou démolissez-les.'],
      ['Élevez une forteresse', 'Façonnez le terrain jusqu’à ce que votre route soit un raccourci et la leur une prison.'],
    ],
    stats: [
      ['32', 'Reliques', 'Combinez des bénédictions avec des dizaines d’Actions'],
      ['32', 'Événements de route', 'Dont 6 défis tactiques sur plateau'],
      ['3', 'Actes à conquérir', 'Combat · Événement · Prière · Boss'],
      ['8', 'Archétypes adverses', 'Arsenaux et tactiques IA distincts'],
    ],
    enemiesKicker: 'Le plateau riposte',
    enemiesTitle: 'Des adversaires toujours plus fous.',
    enemiesBody: 'Un maçon prudent n’est que le commencement. Chaque rival arrive avec une identité claire, son propre arsenal et une nouvelle raison d’abandonner votre plan parfait.',
    enemies: ['Le Gardien du Rempart', 'Le Colosse Coureur de Murs', 'Le Baron du Goudron', 'Le Colosse de Glace'],
    galleryKicker: 'Captures de l’alpha actuelle',
    galleryTitle: 'Chaque partie devient son propre monument.',
    galleryHint: 'Sélectionnez une capture pour inspecter le terrain',
    galleryAlts: ['Des explosions de charges en chaîne transforment le champ de bataille', 'Un saut à la perche, puis un ressort et un rebondisseur d’angle', 'Le Colosse de Glace sur un plateau gelé', 'Du goudron se répand face au Baron du Goudron'],
    setupAlt: 'Combat de Wallborn avant qu’un pion ne se déplace sur une série de ressorts et de convoyeurs.',
    alphaKicker: 'Les murs s’élèvent encore',
    alphaTitle: 'Jouez à la dernière alpha.',
    alphaBody: 'Wallborn est en développement actif avec Godot 4.7. La structure complète en trois actes et les systèmes principaux sont déjà jouables; l’équilibrage, l’IA et le contenu grandissent à chaque partie.',
    alphaNotes: ['Windows et Linux x64', 'Alpha gratuite', 'Clavier & souris', 'Facile · Moyen · Difficile'],
    alphaCta: 'Entrer dans la démo',
    faqTitle: 'Avant d’entrer',
    faq: [
      ['Qu’est-ce que Wallborn ?', 'Un roguelike stratégique solo inspiré du jeu de plateau Quoridor, construit autour des murs, des Actions de mouvement, des Reliques, de la Foi et de duels contre des IA toujours plus retorses.'],
      ['Est-ce le jeu final ?', 'Pas encore. Cette alpha est jouable et en évolution active. Attendez-vous à quelques aspérités au milieu de parties complètes.'],
      ['Comment commencer ?', 'Sous Windows, téléchargez et ouvrez WallBorn.exe. Sous Linux, extrayez l’archive et lancez WallBorn.sh (ou WallBorn.x86_64). Lancez une nouvelle partie. Aucun installateur n’est requis. Google Drive peut vous demander de confirmer le téléchargement d’un fichier volumineux.'],
    ],
    footerLine: 'Créé par un fan de Quoridor qui voulait briser toutes les règles.',
    inspired: 'Création indépendante inspirée de Quoridor. Sans affiliation avec ses créateurs ou éditeurs.',
  },
};

const screenshots = ['/gameplay-combat.webp', '/gameplay-devices.webp', '/gameplay-boss.webp', '/gameplay-tar.webp'].map(asset);

export default function Home() {
  const [lang, setLang] = useState<Lang>('en');
  const [activeShot, setActiveShot] = useState<number | null>(null);
  const t = copy[lang];
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setActiveShot(null);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  return (
    <main>
      <section className="hero" id="top">
        <img className="hero-art" src={asset('/wallborn-hero.png')} alt="" />
        <div className="hero-shade" />
        <header className="site-header">
          <a className="brand" href="#top" aria-label="Wallborn home"><span>WALL</span>BORN</a>
          <nav aria-label="Primary navigation">
            <a href="#game">{t.nav[0]}</a><a href="#rivals">{t.nav[1]}</a><a href="#gallery">{t.nav[2]}</a>
          </nav>
          <button className="lang" onClick={() => setLang(lang === 'en' ? 'fr' : 'en')} aria-label="Switch language">
            <span className={lang === 'en' ? 'active' : ''}>EN</span><i /><span className={lang === 'fr' ? 'active' : ''}>FR</span>
          </button>
        </header>
        <div className="hero-content">
          <p className="status"><span />{t.status}</p><p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.title.map((line) => <span key={line}>{line}</span>)}</h1>
          <p className="intro">{t.intro}</p>
          <div className="hero-actions"><DownloadButtons t={t} /><a className="godot" href="https://godotengine.org/" aria-label={t.godotThanks}><img src={asset('/godot-engine-logo.svg')} alt="Godot Engine" /><span>4.7 · OPEN SOURCE</span></a></div>
        </div>
        <a className="scroll" href="#game"><span>{t.scroll}</span><b>⌄</b></a><div className="hero-runes" aria-hidden="true">◆　◇　◆　◇　◆</div>
      </section>

      <section className="game-section" id="game">
        <div className="board-window reveal-frame"><img src={asset('/gameplay-setup.webp')} alt={t.setupAlt} loading="lazy" /><div className="window-label">{t.gameplayLabel}</div></div>
        <div className="game-copy">
          <Kicker>{t.gameKicker}</Kicker><h2>{t.gameTitle}</h2><p className="game-one-liner">{t.gameOneLiner}</p><p className="large-copy">{t.gameBody}</p>
          <div className="game-points">{t.gamePoints.map(([title, body], i) => <article key={title}><span>0{i + 1}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}</div>
        </div>
      </section>
      <section className="stats-section" aria-label="Game content statistics">
        {t.stats.map(([value, label, meta]) => <article key={label}><strong>{value}</strong><div><b>{label}</b><span>{meta}</span></div></article>)}
      </section>

      <section className="enemies-section" id="rivals">
        <div className="enemy-copy">
          <Kicker>{t.enemiesKicker}</Kicker><h2>{t.enemiesTitle}</h2><p className="large-copy">{t.enemiesBody}</p>
          <div className="enemy-list">{t.enemies.map((enemy, index) => <div key={enemy}><span>{String(index + 1).padStart(2, '0')}</span>{enemy}<b>↗</b></div>)}</div>
        </div>
        <div className="enemy-visual"><img src={screenshots[2]} alt={t.galleryAlts[2]} loading="lazy" /><div className="enemy-card"><small>{t.gameplayLabel}</small><strong>{t.enemiesKicker}</strong></div></div>
      </section>

      <section className="gallery-section" id="gallery">
        <div className="gallery-heading"><div><Kicker>{t.galleryKicker}</Kicker><h2>{t.galleryTitle}</h2></div><p>{t.galleryHint}</p></div>
        <div className="gallery">{screenshots.map((src, index) => <button key={src} className="shot" onClick={() => setActiveShot(index)} aria-label={t.galleryAlts[index]}><img src={src} alt={t.galleryAlts[index]} loading="lazy" /><span>{t.galleryAlts[index]}</span></button>)}</div>
        <section className="chain-feature" aria-label={t.chainTitle}><div><Kicker>{t.gameplayLabel}</Kicker><h3>{t.chainTitle}</h3><p>{t.chainBody}</p></div><picture><source media="(prefers-reduced-motion: reduce)" srcSet={asset('/chain-explosion-poster.webp')} /><img src={asset('/chain-explosion.gif')} alt={t.chainAlt} loading="lazy" /></picture></section>
      </section>

      <section className="alpha-section">
        <div className="alpha-art"><img src={asset('/wallborn-hero.png')} alt="" /></div>
        <div className="alpha-copy"><Kicker>{t.alphaKicker}</Kicker><h2>{t.alphaTitle}</h2><p className="large-copy">{t.alphaBody}</p><div className="alpha-notes">{t.alphaNotes.map((note) => <span key={note}>✓ {note}</span>)}</div><DownloadButtons t={t} /></div>
      </section>

      <section className="faq-section">
        <h2>{t.faqTitle}</h2>
        <div>{t.faq.map(([question, answer]) => <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div>
      </section>

      <footer>
        <div className="footer-brand"><a className="brand" href="#top"><span>WALL</span>BORN</a><p>{t.footerLine}</p></div>
        <div className="footer-downloads"><a className="footer-download" href={WINDOWS_DOWNLOAD_URL}>{t.download}</a><a className="footer-download" href={LINUX_DOWNLOAD_URL}>{t.linuxDownload}</a></div>
        <div className="godot-credit"><a href="https://godotengine.org/"><img src={asset('/godot-engine-logo.svg')} alt="Godot Engine" /></a><div><p>{t.godotThanks}</p><small><a href="https://godotengine.org/license/">Godot Engine license</a> · <a href="https://creativecommons.org/licenses/by/4.0/">{t.godotAttribution}</a> · <a href="https://godotengine.org/press/">Press kit</a></small></div></div>
        <div className="footer-bottom"><span>ALPHA · GODOT 4.7 · DEC 2026</span><span>{t.inspired}</span></div>
      </footer>

      {activeShot !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label={t.galleryAlts[activeShot]} onClick={() => setActiveShot(null)}><button aria-label="Close">×</button><img src={screenshots[activeShot]} alt={t.galleryAlts[activeShot]} /></div>}
    </main>
  );
}

function Kicker({ children }: { children: React.ReactNode }) { return <p className="kicker"><span />{children}</p>; }
type Copy = (typeof copy)[Lang];
function DownloadButtons({ t }: { t: Copy }) {
  return <div className="download-panel"><div className="download-group"><DownloadButton href={WINDOWS_DOWNLOAD_URL} label={t.download} meta={t.downloadMeta} /><DownloadButton href={LINUX_DOWNLOAD_URL} label={t.linuxDownload} meta={t.linuxDownloadMeta} secondary /></div><div className="download-alternates"><a href={WINDOWS_ARCHIVE_URL}>{t.windowsArchive}</a><a href={asset('/wallborn-sha256.txt')}>{t.checksumLabel}</a><span className="public-build-id">{t.buildLabel} {PUBLIC_BUILD_ID}</span></div></div>;
}

function DownloadButton({ href, label, meta, secondary = false }: { href: string; label: string; meta: string; secondary?: boolean }) {
  return <a className={'download' + (secondary ? ' download-secondary' : '')} href={href}><span className="download-icon" aria-hidden="true">↓</span><span>{label}<small>{meta}</small></span></a>;
}
