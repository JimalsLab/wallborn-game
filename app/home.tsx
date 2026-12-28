'use client';

import { useEffect, useRef, useState } from 'react';
import { browserLanguage, copy, languageById, languages, storageKey, type Copy, type Lang } from './site-copy';
const WINDOWS_DOWNLOAD_URL = 'https://drive.google.com/uc?export=download&id=1x0EKn-56KEzbmFkhcKEi1tWkKWGmW2P2';
const LINUX_DOWNLOAD_URL = 'https://drive.google.com/uc?export=download&id=1g40Tf6ZRPZ1AyF7gtbShMAtrOV84zcxc';
const WINDOWS_ARCHIVE_URL = 'https://drive.google.com/uc?export=download&id=16npSKSXyS0b2SNCDMNxroptBW1qhlQWd';
const PUBLIC_BUILD_ID = 'c6a9254ab4cb';
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const asset = (path: string) => `${BASE_PATH}${path}`;

const screenshots = ['/gameplay-combat.webp', '/gameplay-devices.webp', '/gameplay-boss.webp', '/gameplay-tar.webp'].map(asset);

export default function Home({ lang, detectLanguage = false }: { lang: Lang; detectLanguage?: boolean }) {
  const [activeShot, setActiveShot] = useState<number | null>(null);
  const t = copy[lang];
  const languageMenu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (detectLanguage) {
      let saved: Lang | undefined;
      try {
        const value = window.localStorage.getItem(storageKey);
        saved = languages.find((language) => language.id === value)?.id;
      } catch { /* Storage can be disabled. */ }
      const preferred = saved ?? browserLanguage(navigator.languages.length ? navigator.languages : [navigator.language]);
      if (preferred !== 'en') {
        window.location.replace(asset('/' + languageById(preferred).route + '/') + window.location.search + window.location.hash);
        return;
      }
    }
    try { window.localStorage.setItem(storageKey, lang); } catch { /* Storage can be disabled. */ }
  }, [lang, detectLanguage]);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveShot(null);
        if (languageMenu.current?.open) {
          languageMenu.current.open = false;
          languageMenu.current.querySelector('summary')?.focus();
        }
      }
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  return (
    <main>
      <section className="hero" id="top">
        <img className="hero-art" src={asset('/wallborn-hero.png')} alt="" />
        <div className="hero-shade" />
        <header className="site-header">
          <a className="brand" href="#top" aria-label={t.homeLabel}><span>WALL</span>BORN</a>
          <nav aria-label={t.navLabel}>
            <a href="#game">{t.nav[0]}</a><a href="#rivals">{t.nav[1]}</a><a href="#gallery">{t.nav[2]}</a>
          </nav>
          <details className="language-menu" ref={languageMenu} onBlur={(event) => {
            if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) event.currentTarget.open = false;
          }}>
            <summary aria-label={t.languageLabel + ': ' + languageById(lang).name}>
              <span className="language-current" lang={languageById(lang).html}>{languageById(lang).name}</span><span className="language-chevron" aria-hidden="true">⌄</span>
            </summary>
            <div className="language-options">
              {languages.map((language) => (
                <a key={language.id} href={asset('/' + language.route + '/')} lang={language.html} hrefLang={language.html}
                  aria-current={lang === language.id ? 'page' : undefined}
                  onClick={(event) => {
                    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                    if (window.location.hash || window.location.search) {
                      event.preventDefault();
                      window.location.assign(asset('/' + language.route + '/') + window.location.search + window.location.hash);
                    }
                  }}>
                  {language.name}{lang === language.id && <span aria-hidden="true">✓</span>}
                </a>
              ))}
            </div>
          </details>
        </header>
        <div className="hero-content">
          <p className="status"><span />{t.status}</p><p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.title.map((line) => <span key={line}>{line}</span>)}</h1>
          <p className="intro">{t.intro}</p>
          <div className="hero-actions"><DownloadButtons t={t} /><a className="godot" href="https://godotengine.org/" aria-label={t.godotThanks}><img src={asset('/godot-engine-logo.svg')} alt="Godot Engine" /><span>{t.godotOpenSource}</span></a></div>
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
      <section className="stats-section" aria-label={t.statsLabel}>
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
        <div className="godot-credit"><a href="https://godotengine.org/"><img src={asset('/godot-engine-logo.svg')} alt="Godot Engine" /></a><div><p>{t.godotThanks}</p><small><a href="https://godotengine.org/license/">{t.godotLicense}</a> · <a href="https://creativecommons.org/licenses/by/4.0/">{t.godotAttribution}</a> · <a href="https://godotengine.org/press/">{t.pressKit}</a> · <a href={asset('/fonts/NotoSansSC-OFL.txt')}>{t.chineseFontLicense}</a></small></div></div>
        <div className="footer-bottom"><span>{t.footerStatus}</span><span>{t.inspired}</span></div>
      </footer>

      {activeShot !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label={t.galleryAlts[activeShot]} onClick={() => setActiveShot(null)}><button aria-label={t.closeLabel}>×</button><img src={screenshots[activeShot]} alt={t.galleryAlts[activeShot]} /></div>}
    </main>
  );
}

function Kicker({ children }: { children: React.ReactNode }) { return <p className="kicker"><span />{children}</p>; }
function DownloadButtons({ t }: { t: Copy }) {
  return <div className="download-panel"><div className="download-group"><DownloadButton href={WINDOWS_DOWNLOAD_URL} label={t.download} meta={t.downloadMeta} /><DownloadButton href={LINUX_DOWNLOAD_URL} label={t.linuxDownload} meta={t.linuxDownloadMeta} secondary /></div><div className="download-alternates"><a href={WINDOWS_ARCHIVE_URL}>{t.windowsArchive}</a><a href={asset('/wallborn-sha256.txt')}>{t.checksumLabel}</a><span className="public-build-id">{t.buildLabel} {PUBLIC_BUILD_ID}</span></div></div>;
}

function DownloadButton({ href, label, meta, secondary = false }: { href: string; label: string; meta: string; secondary?: boolean }) {
  return <a className={'download' + (secondary ? ' download-secondary' : '')} href={href}><span className="download-icon" aria-hidden="true">↓</span><span>{label}<small>{meta}</small></span></a>;
}
