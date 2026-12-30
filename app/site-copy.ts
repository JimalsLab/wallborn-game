import { gameTerms } from './game-terms';

export const languages = [
  { id: 'en', route: 'en', html: 'en', name: 'English' },
  { id: 'fr', route: 'fr', html: 'fr', name: 'Français' },
  { id: 'ru', route: 'ru', html: 'ru', name: 'Русский' },
  { id: 'zh_CN', route: 'zh-cn', html: 'zh-CN', name: '简体中文' },
] as const;
export type Lang = (typeof languages)[number]['id'];
export const defaultLanguage: Lang = 'en';
export const languageById = (id: Lang) => languages.find((l) => l.id === id)!;
export const languageByRoute = (route: string) => languages.find((l) => l.route === route);
export const storageKey = 'wallborn.website.language';

// Match the game's supported locales: Chinese Simplified only, not Traditional.
export function browserLanguage(preferences: readonly string[]): Lang {
  for (const raw of preferences) {
    const code = raw.toLowerCase().replaceAll('_', '-');
    const parts = code.split('-');
    if (parts[0] === 'zh') {
      if (parts.includes('hant') || parts.some((p) => ['tw', 'hk', 'mo'].includes(p))) continue;
      if (parts.length === 1 || parts.includes('hans') || parts.includes('cn') || parts.includes('sg')) return 'zh_CN';
      continue;
    }
    if (parts[0] === 'en' || parts[0] === 'fr' || parts[0] === 'ru') return parts[0];
  }
  return defaultLanguage;
}

const rawCopy = {
  "en": {
    "nav": [
      "The game",
      "The rivals",
      "Screenshots"
    ],
    "status": "ALPHA · WINDOWS + LINUX",
    "eyebrow": "A strategy roguelike of walls, wills & divine mischief",
    "title": [
      "Outrun the rules.",
      "Build the impossible."
    ],
    "intro": "The tabletop corridor game you love — twisted into a ruthless, run-based duel where walls become weapons, shortcuts become miracles, and every opponent rewrites the board.",
    "download": "Download for Windows",
    "downloadMeta": "Windows x64 · 184 MB · .exe",
    "linuxDownload": "Download for Linux",
    "linuxDownloadMeta": "Linux x86_64 · 100 MB · .tar.gz",
    "windowsArchive": "Windows ZIP (110 MB, instructions & licenses)",
    "checksumLabel": "SHA-256 checksums",
    "buildLabel": "Build",
    "godotThanks": "Made with Godot Engine 4.7. Thank you to the Godot community!",
    "godotAttribution": "Godot logo © 2017 Andrea Calabró · CC BY 4.0",
    "gameplayLabel": "ACTUAL GAMEPLAY",
    "chainTitle": "One move. A chain reaction.",
    "chainBody": "A {term:spring} launches the pawn onto a {term:conveyor}. The resulting movement sets off a {term:proximity} and {term:recoil} combination, then three {term:fuse} explosions.",
    "chainAlt": "Actual Wallborn gameplay showing a pawn moving through devices and setting off a chain explosion.",
    "scroll": "Descend into the labyrinth",
    "gameKicker": "A familiar duel. A completely broken rulebook.",
    "gameTitle": "Quoridor — if the gods got bored.",
    "gameOneLiner": "A turn-based strategy game: each turn, move your pawn or play one Action from your hand.",
    "gameBody": "Reach the far side before your rival. Place walls to carve the path. That part is simple. Then Wallborn hands you a deck of impossible tools and asks: what if every sacred rule could bend?",
    "gamePoints": [
      [
        "Run the walls",
        "Vault, swing, grapple and sprint along the very barriers meant to stop you."
      ],
      [
        "Weaponize the maze",
        "Build with {term:longWall}, {term:ghostWall}, {term:spikyWall} and {term:armoredWall} Actions, then rotate, salvage or demolish them."
      ],
      [
        "Raise a fortress",
        "Shape the battlefield turn by turn until your route is a shortcut and theirs is a prison."
      ]
    ],
    "stats": [
      [
        "32",
        "Relics",
        "Combine blessings with dozens of Actions"
      ],
      [
        "32",
        "Route events",
        "Including 6 tactical board challenges"
      ],
      [
        "3",
        "Floors to conquer",
        "Combat · Event · Prayer · Boss"
      ],
      [
        "8",
        "Opponent archetypes",
        "Distinct AI decks and tactics"
      ]
    ],
    "enemiesKicker": "The board fights back",
    "enemiesTitle": "Increasingly wild opponents.",
    "enemiesBody": "A cautious mason is only the beginning. Every adversary arrives with a disclosed identity, a distinct loadout and one more reason to abandon your perfect plan.",
    "enemies": [
      "The Rampart Keeper",
      "Wallrunner Behemoth",
      "Tar Baron",
      "Rimblade Ice Colossus"
    ],
    "galleryKicker": "From the current alpha",
    "galleryTitle": "Every match becomes its own monument.",
    "galleryHint": "Select a screenshot to inspect the board",
    "galleryAlts": [
      "A chain of {term:fuse} explosions changes the battlefield",
      "{term:pole} into a {term:spring} and {term:bumper}",
      "{term:iceColossus} on a frozen board",
      "Spreading {term:tar} in a fight against {term:tarBaron}"
    ],
    "setupAlt": "WallBorn combat just before a pawn moves onto a {term:spring} and {term:conveyor} device chain.",
    "alphaKicker": "The walls are still rising",
    "alphaTitle": "Play the latest alpha.",
    "alphaBody": "Wallborn is in active development in Godot 4.7. The full three-floor structure and core systems are playable now; balance, AI and content continue to grow with every run.",
    "alphaNotes": [
      "Windows & Linux x64",
      "Free alpha",
      "Keyboard & mouse",
      "Easy · Medium · Hard"
    ],
    "alphaCta": "Break into the demo",
    "faqTitle": "Before you enter",
    "faq": [
      [
        "What is Wallborn?",
        "A single-player strategy roguelike inspired by the tabletop game Quoridor, built around walls, movement Actions, Relics, Faith and escalating AI duels."
      ],
      [
        "Is this the finished game?",
        "Not yet. This is a playable alpha, actively changing. Expect rough edges alongside fully working runs."
      ],
      [
        "How do I start?",
        "On Windows, download and open WallBorn.exe. On Linux, extract the archive and run WallBorn.sh (or execute WallBorn.x86_64). Start a New Run. No installer is required. Google Drive may ask you to confirm a large file download."
      ]
    ],
    "footerLine": "Built by a Quoridor fan who wanted to break every rule.",
    "inspired": "Independently made and inspired by Quoridor. Not affiliated with its creators or publishers.",
    "languageLabel": "Language",
    "homeLabel": "WallBorn home",
    "navLabel": "Primary navigation",
    "statsLabel": "Game content statistics",
    "closeLabel": "Close screenshot",
    "godotOpenSource": "4.7 · OPEN SOURCE",
    "godotLicense": "Godot Engine license",
    "pressKit": "Press kit",
    "footerStatus": "ALPHA · GODOT 4.7 · DEC 2026",
    "metaTitle": "WallBorn - Break the Path. Build Your Own.",
    "metaDescription": "A rule-breaking strategy roguelike inspired by Quoridor. Build impossible fortresses, bend the board and defeat increasingly wild opponents.",
    "metaSocial": "A divine-twisted strategy roguelike of walls, Relics and impossible paths.",
    "chineseFontLicense": "Chinese font license"
  },
  "fr": {
    "nav": [
      "Le jeu",
      "Les rivaux",
      "Captures"
    ],
    "status": "ALPHA · WINDOWS + LINUX",
    "eyebrow": "Un roguelike stratégique de murs, de volonté et de folie divine",
    "title": [
      "Contournez les règles.",
      "Bâtissez l’impossible."
    ],
    "intro": "Le jeu de couloir sur plateau que vous aimez — transformé en duel impitoyable où les murs deviennent des armes, les raccourcis des miracles et chaque adversaire réécrit le terrain.",
    "download": "Télécharger pour Windows",
    "downloadMeta": "Windows x64 · 184 Mo · .exe",
    "linuxDownload": "Télécharger pour Linux",
    "linuxDownloadMeta": "Linux x86_64 · 100 Mo · .tar.gz",
    "windowsArchive": "ZIP Windows (110 Mo, instructions et licences)",
    "checksumLabel": "Sommes SHA-256",
    "buildLabel": "Version",
    "godotThanks": "Réalisé avec Godot Engine 4.7. Merci à toute la communauté Godot !",
    "godotAttribution": "Logo Godot © 2017 Andrea Calabró · CC BY 4.0",
    "gameplayLabel": "CAPTURE DU JEU",
    "chainTitle": "Un déplacement. Une réaction en chaîne.",
    "chainBody": "Un {term:spring} propulse le pion sur un {term:conveyor}. Le mouvement déclenche une {term:proximity}, une {term:recoil}, puis fait exploser trois charges du type « {term:fuse} ».",
    "chainAlt": "Capture de Wallborn montrant un pion qui traverse des dispositifs et déclenche une réaction en chaîne.",
    "scroll": "Descendre dans le labyrinthe",
    "gameKicker": "Un duel familier. Des règles complètement brisées.",
    "gameTitle": "Quoridor — si les dieux s’ennuyaient.",
    "gameOneLiner": "Un jeu de stratégie au tour par tour : à chaque tour, déplacez votre pion ou jouez une Action de votre main.",
    "gameBody": "Atteignez l’autre rive avant votre rival. Posez des murs pour tracer le chemin. Jusque-là, tout va bien. Puis Wallborn vous donne un deck d’outils impossibles et pose une question : et si chaque règle sacrée pouvait plier ?",
    "gamePoints": [
      [
        "Courez sur les murs",
        "Franchissez, escaladez, agrippez-vous et sprintez le long des barrières censées vous arrêter."
      ],
      [
        "Armez le labyrinthe",
        "Posez des murs avec les Actions « {term:longWall} », « {term:ghostWall} », « {term:spikyWall} » et « {term:armoredWall} », puis faites-les pivoter, recyclez-les ou démolissez-les."
      ],
      [
        "Élevez une forteresse",
        "Façonnez le terrain jusqu’à ce que votre route soit un raccourci et la leur une prison."
      ]
    ],
    "stats": [
      [
        "32",
        "Reliques",
        "Combinez des bénédictions avec des dizaines d’Actions"
      ],
      [
        "32",
        "Événements de route",
        "Dont 6 défis tactiques sur plateau"
      ],
      [
        "3",
        "Étages à conquérir",
        "Combat · Événement · Prière · Boss"
      ],
      [
        "8",
        "Archétypes adverses",
        "Arsenaux et tactiques IA distincts"
      ]
    ],
    "enemiesKicker": "Le plateau riposte",
    "enemiesTitle": "Des adversaires toujours plus fous.",
    "enemiesBody": "Un maçon prudent n’est que le commencement. Chaque rival arrive avec une identité claire, son propre arsenal et une nouvelle raison d’abandonner votre plan parfait.",
    "enemies": [
      "Le Gardien du Rempart",
      "Le Colosse Coureur de Murs",
      "Le Baron du Goudron",
      "Le Colosse de Glace"
    ],
    "galleryKicker": "Captures de l’alpha actuelle",
    "galleryTitle": "Chaque partie devient son propre monument.",
    "galleryHint": "Sélectionnez une capture pour inspecter le terrain",
    "galleryAlts": [
      "Des charges du type « {term:fuse} » explosent en chaîne et transforment le champ de bataille",
      "Une {term:pole}, puis un {term:spring} et un {term:bumper}",
      "{term:iceColossus} sur un plateau gelé",
      "Du goudron se répand lors du combat contre {term:tarBaron}"
    ],
    "setupAlt": "Combat de WallBorn juste avant qu’un pion se déplace sur une chaîne de dispositifs : {term:spring} et {term:conveyor}.",
    "alphaKicker": "Les murs s’élèvent encore",
    "alphaTitle": "Jouez à la dernière alpha.",
    "alphaBody": "Wallborn est en développement actif avec Godot 4.7. La structure complète en trois étages et les systèmes principaux sont déjà jouables; l’équilibrage, l’IA et le contenu grandissent à chaque partie.",
    "alphaNotes": [
      "Windows et Linux x64",
      "Alpha gratuite",
      "Clavier & souris",
      "Facile · Normal · Difficile"
    ],
    "alphaCta": "Entrer dans la démo",
    "faqTitle": "Avant d’entrer",
    "faq": [
      [
        "Qu’est-ce que Wallborn ?",
        "Un roguelike stratégique solo inspiré du jeu de plateau Quoridor, construit autour des murs, des Actions de mouvement, des Reliques, de la Foi et de duels contre des IA toujours plus retorses."
      ],
      [
        "Est-ce le jeu final ?",
        "Pas encore. Cette alpha est jouable et en évolution active. Attendez-vous à quelques aspérités au milieu de parties complètes."
      ],
      [
        "Comment commencer ?",
        "Sous Windows, téléchargez et ouvrez WallBorn.exe. Sous Linux, extrayez l’archive et lancez WallBorn.sh (ou WallBorn.x86_64). Sélectionnez « Nouvelle partie ». Aucun installateur n’est requis. Google Drive peut vous demander de confirmer le téléchargement d’un fichier volumineux."
      ]
    ],
    "footerLine": "Créé par un fan de Quoridor qui voulait briser toutes les règles.",
    "inspired": "Création indépendante inspirée de Quoridor. Sans affiliation avec ses créateurs ou éditeurs.",
    "languageLabel": "Langue",
    "homeLabel": "Accueil WallBorn",
    "navLabel": "Navigation principale",
    "statsLabel": "Statistiques du contenu du jeu",
    "closeLabel": "Fermer la capture",
    "godotOpenSource": "4.7 · CODE SOURCE OUVERT",
    "godotLicense": "Licence de Godot Engine",
    "pressKit": "Kit presse",
    "footerStatus": "ALPHA · GODOT 4.7 · DÉC. 2026",
    "metaTitle": "WallBorn - Brisez le chemin. Bâtissez le vôtre.",
    "metaDescription": "Un roguelike stratégique inspiré de Quoridor. Bâtissez des forteresses impossibles, façonnez le plateau et affrontez des adversaires de plus en plus redoutables.",
    "metaSocial": "Un roguelike stratégique de murs, de Reliques et de chemins impossibles.",
    "chineseFontLicense": "Licence de la police chinoise"
  },
  "ru": {
    "nav": [
      "Об игре",
      "Противники",
      "Скриншоты"
    ],
    "status": "АЛЬФА · WINDOWS + LINUX",
    "eyebrow": "Стратегический рогалик о стенах, воле и божественном безумии",
    "title": [
      "Обойди правила.",
      "Построй невозможное."
    ],
    "intro": "Знакомая настольная игра о лабиринтах превращается в беспощадные дуэли: стены становятся оружием, короткие пути — чудесами, а каждый противник меняет поле.",
    "download": "Скачать для Windows",
    "downloadMeta": "Windows x64 · 184 МБ · .exe",
    "linuxDownload": "Скачать для Linux",
    "linuxDownloadMeta": "Linux x86_64 · 100 МБ · .tar.gz",
    "windowsArchive": "ZIP для Windows (110 МБ, инструкции и лицензии)",
    "checksumLabel": "Контрольные суммы SHA-256",
    "buildLabel": "Сборка",
    "godotThanks": "Создано на Godot Engine 4.7. Спасибо всему сообществу Godot!",
    "godotAttribution": "Логотип Godot © 2017 Andrea Calabrò · CC BY 4.0",
    "gameplayLabel": "КАДРЫ ИЗ ИГРЫ",
    "chainTitle": "Один ход. Цепная реакция.",
    "chainBody": "Устройство «{term:spring}» отправляет фишку на «{term:conveyor}». Движение запускает связку «{term:proximity}» и «{term:recoil}», после чего взрываются три заряда типа «{term:fuse}».",
    "chainAlt": "Кадр из WallBorn: фишка движется через устройства и запускает цепную реакцию.",
    "scroll": "Спуститься в лабиринт",
    "gameKicker": "Знакомая дуэль. Правила больше не действуют.",
    "gameTitle": "Quoridor, если бы богам стало скучно.",
    "gameOneLiner": "Пошаговая стратегия: каждый ход — перемести фишку или сыграй одно Действие из руки.",
    "gameBody": "Доберись до противоположной стороны раньше соперника. Ставь стены, меняй пути. Всё просто. Затем WallBorn даёт тебе колоду невозможных инструментов и спрашивает: что, если можно нарушить любое священное правило?",
    "gamePoints": [
      [
        "Беги по стенам",
        "Прыгай, цепляйся и мчись вдоль преград, которые должны тебя остановить."
      ],
      [
        "Преврати лабиринт в оружие",
        "Возводи преграды с Действиями «{term:longWall}», «{term:ghostWall}», «{term:spikyWall}» и «{term:armoredWall}». Поворачивай, разбирай или разрушай их."
      ],
      [
        "Возведи крепость",
        "Меняй поле ход за ходом, пока твой путь не станет короче, а путь соперника — ловушкой."
      ]
    ],
    "stats": [
      [
        "32",
        "Реликвии",
        "Сочетай благословения с десятками Действий"
      ],
      [
        "32",
        "События на маршруте",
        "В том числе 6 тактических испытаний на поле"
      ],
      [
        "3",
        "Этажа для покорения",
        "Бой · Событие · Молитва · Босс"
      ],
      [
        "8",
        "Типов противников",
        "Разные колоды и тактики ИИ"
      ]
    ],
    "enemiesKicker": "Поле даёт отпор",
    "enemiesTitle": "Всё более безумные противники.",
    "enemiesBody": "Осторожный каменщик — только начало. Каждый соперник приходит со своей тактикой, известным тебе набором Действий и новой причиной отказаться от идеального плана.",
    "enemies": [
      "Паломник бастиона",
      "Бегемот-стенолаз",
      "Смоляной барон",
      "Ледяной колосс клинков"
    ],
    "galleryKicker": "Из текущей альфа-версии",
    "galleryTitle": "Каждый бой — свой памятник.",
    "galleryHint": "Выбери скриншот, чтобы рассмотреть поле",
    "galleryAlts": [
      "Заряды типа «{term:fuse}» взрываются цепочкой и меняют поле боя",
      "«{term:pole}», затем «{term:spring}» и «{term:bumper}»",
      "{term:iceColossus} на замёрзшем поле",
      "Смола растекается по полю в бою со Смоляным бароном"
    ],
    "setupAlt": "Бой в WallBorn перед перемещением фишки по цепочке устройств «{term:spring}» и «{term:conveyor}».",
    "alphaKicker": "Стены продолжают расти",
    "alphaTitle": "Играй в последнюю альфа-версию.",
    "alphaBody": "WallBorn активно разрабатывается на Godot 4.7. Все три этажа и основные системы уже доступны; баланс, ИИ и содержимое продолжают развиваться с каждым забегом.",
    "alphaNotes": [
      "Windows и Linux x64",
      "Бесплатная альфа",
      "Клавиатура и мышь",
      "Лёгкая · Средняя · Сложная"
    ],
    "alphaCta": "Войти в демо",
    "faqTitle": "Перед входом",
    "faq": [
      [
        "Что такое WallBorn?",
        "Одиночный стратегический рогалик, вдохновлённый настольной игрой Quoridor: стены, Действия перемещения, Реликвии, Вера и всё более сложные дуэли с ИИ."
      ],
      [
        "Игра уже закончена?",
        "Пока нет. Это играбельная альфа, которая активно меняется. Возможны недоработки, но полные забеги уже доступны."
      ],
      [
        "Как начать?",
        "В Windows скачай и открой WallBorn.exe. В Linux распакуй архив и запусти WallBorn.sh (или WallBorn.x86_64). Выбери «Новый забег». Установка не нужна. Google Drive может попросить подтвердить скачивание большого файла."
      ]
    ],
    "footerLine": "Создано фанатом Quoridor, который хотел нарушить все правила.",
    "inspired": "Независимая игра, вдохновлённая Quoridor. Не связана с его авторами или издателями.",
    "languageLabel": "Язык",
    "homeLabel": "Главная WallBorn",
    "navLabel": "Основная навигация",
    "statsLabel": "Статистика игры",
    "closeLabel": "Закрыть скриншот",
    "godotOpenSource": "4.7 · ОТКРЫТЫЙ КОД",
    "godotLicense": "Лицензия Godot Engine",
    "pressKit": "Пресс-кит",
    "footerStatus": "АЛЬФА · GODOT 4.7 · ДЕК. 2026",
    "metaTitle": "WallBorn — Нарушай правила. Строй свой путь.",
    "metaDescription": "Стратегический рогалик, вдохновлённый Quoridor. Возводи невозможные крепости, меняй поле и побеждай всё более безумных противников.",
    "metaSocial": "Стратегический рогалик о стенах, Реликвиях и невозможных путях.",
    "chineseFontLicense": "Лицензия китайского шрифта"
  },
  "zh_CN": {
    "nav": [
      "游戏介绍",
      "对手",
      "游戏截图"
    ],
    "status": "ALPHA 测试版 · WINDOWS + LINUX",
    "eyebrow": "一款关于墙、意志与神明恶作剧的策略 Roguelike",
    "title": [
      "打破规则。",
      "筑造不可能。"
    ],
    "intro": "熟悉的桌游迷宫化作一场场无情的对决：墙成为武器，捷径化为奇迹，而每个对手都会改写棋盘。",
    "download": "下载 Windows 版",
    "downloadMeta": "Windows x64 · 184 MB · .exe",
    "linuxDownload": "下载 Linux 版",
    "linuxDownloadMeta": "Linux x86_64 · 100 MB · .tar.gz",
    "windowsArchive": "Windows ZIP（110 MB，含说明和许可证）",
    "checksumLabel": "SHA-256 校验值",
    "buildLabel": "构建版本",
    "godotThanks": "使用 Godot Engine 4.7 制作。感谢 Godot 社区！",
    "godotAttribution": "Godot 标志 © 2017 Andrea Calabrò · CC BY 4.0",
    "gameplayLabel": "实机画面",
    "chainTitle": "一次移动，引发连锁反应。",
    "chainBody": "{term:spring}将棋子弹到{term:conveyor}上。移动触发{term:proximity}与{term:recoil}的组合，随后三枚{term:fuse}接连引爆。",
    "chainAlt": "WallBorn 实机画面：棋子通过装置移动，引发连锁爆炸。",
    "scroll": "深入迷宫",
    "gameKicker": "熟悉的对决，彻底打破的规则。",
    "gameTitle": "如果神明玩腻了 Quoridor。",
    "gameOneLiner": "回合制策略游戏：每回合移动棋子，或打出手牌中的一张行动牌。",
    "gameBody": "抢在对手之前抵达棋盘另一端。放置墙，塑造路线。规则很简单，直到 WallBorn 交给你一副不可思议的牌组，并问你：如果每条规则都能被打破呢？",
    "gamePoints": [
      [
        "沿墙疾行",
        "跳跃、攀越、钩索牵引，沿着原本用来阻挡你的墙冲刺。"
      ],
      [
        "让迷宫成为武器",
        "建造{term:longWall}、{term:ghostWall}、{term:spikyWall}和{term:armoredWall}，再旋转、回收或拆毁它们。"
      ],
      [
        "筑起堡垒",
        "每回合重塑棋盘，为自己创造捷径，把对手困在迷宫中。"
      ]
    ],
    "stats": [
      [
        "32",
        "遗物",
        "将祝福与数十种行动组合"
      ],
      [
        "32",
        "路线事件",
        "包括 6 个战术棋盘挑战"
      ],
      [
        "3",
        "待征服的楼层",
        "战斗 · 事件 · 祈祷 · 首领"
      ],
      [
        "8",
        "对手类型",
        "各具特色的 AI 牌组和战术"
      ]
    ],
    "enemiesKicker": "棋盘开始反击",
    "enemiesTitle": "越来越疯狂的对手。",
    "enemiesBody": "谨慎的砌墙者只是开始。每个对手都有鲜明的身份、公开的独特配置，让你不得不放弃原本完美的计划。",
    "enemies": [
      "堡墙朝圣者",
      "疾墙巨兽",
      "焦油男爵",
      "冰刃巨像"
    ],
    "galleryKicker": "来自当前 Alpha 测试版",
    "galleryTitle": "每场对决都筑成自己的丰碑。",
    "galleryHint": "选择截图，查看棋盘细节",
    "galleryAlts": [
      "{term:fuse}的连锁爆炸改变战场",
      "{term:pole}接{term:spring}，再接{term:bumper}",
      "{term:iceColossus}与冻结的棋盘",
      "与{term:tarBaron}对战时蔓延的{term:tar}"
    ],
    "setupAlt": "WallBorn 战斗画面：棋子即将沿{term:spring}和{term:conveyor}装置链移动。",
    "alphaKicker": "高墙仍在不断升起",
    "alphaTitle": "体验最新 Alpha 测试版。",
    "alphaBody": "WallBorn 正使用 Godot 4.7 持续开发。完整的三层结构和核心系统已可游玩；平衡性、AI 和游戏内容仍在不断完善。",
    "alphaNotes": [
      "Windows 和 Linux x64",
      "免费 Alpha 测试版",
      "键盘和鼠标",
      "简单 · 中等 · 困难"
    ],
    "alphaCta": "进入试玩版",
    "faqTitle": "进入之前",
    "faq": [
      [
        "WallBorn 是什么？",
        "一款灵感源自桌游 Quoridor 的单人策略 Roguelike，以墙、移动行动、遗物、信仰和不断升级的 AI 对决为核心。"
      ],
      [
        "这是正式版吗？",
        "还不是。目前是可游玩的 Alpha 测试版，正在持续更新。你可以体验完整征程，但也可能遇到尚待完善的细节。"
      ],
      [
        "如何开始？",
        "Windows：下载并打开 WallBorn.exe。Linux：解压文件并运行 WallBorn.sh（或 WallBorn.x86_64）。选择「新征程」。无需安装。Google Drive 可能会要求确认下载大文件。"
      ]
    ],
    "footerLine": "由一位想打破所有规则的 Quoridor 爱好者制作。",
    "inspired": "独立制作，灵感源自 Quoridor。与其创作者或发行商无关联。",
    "languageLabel": "语言",
    "homeLabel": "WallBorn 首页",
    "navLabel": "主导航",
    "statsLabel": "游戏内容统计",
    "closeLabel": "关闭截图",
    "godotOpenSource": "4.7 · 开源",
    "godotLicense": "Godot Engine 许可证",
    "pressKit": "媒体资料",
    "footerStatus": "ALPHA 测试版 · GODOT 4.7 · 2026 年 12 月",
    "metaTitle": "WallBorn — 打破规则，筑造自己的道路。",
    "metaDescription": "一款灵感源自 Quoridor 的策略 Roguelike。筑造不可思议的堡垒，改变棋盘，击败越来越疯狂的对手。",
    "metaSocial": "一款关于墙、遗物与不可思议道路的策略 Roguelike。",
    "chineseFontLicense": "中文字体许可证"
  }
};
export type Copy = typeof rawCopy.en;
const parity: Record<Lang, Copy> = rawCopy;

// Reuse exact native catalog names for the boss roster, difficulty, and route labels.
// Prose uses the same terms with the grammar appropriate to each language.
function withSharedTerms(lang: Lang): Copy {
  const g = gameTerms[lang];
  function substitute(value: string | string[] | string[][]): string | string[] | string[][] {
    if (typeof value !== 'string') return value.map((row) => typeof row === 'string' ? substitute(row) : row.map((item) => substitute(item))) as string[] | string[][];
    return value.replace(/\{term:([A-Za-z]+)\}/g, (_match, term: string) => {
      if (!Object.hasOwn(g, term)) throw new Error('Unknown game term: ' + term);
      return g[term as keyof typeof g];
    });
  }
  const t = Object.fromEntries(Object.entries(parity[lang]).map(([key, value]) => [key, substitute(value)])) as Copy;
  const stats = t.stats.map((row) => [...row]);
  stats[0][1] = g.relics;
  stats[2][2] = [g.combat, g.event, g.prayer, g.boss].join(' · ');
  return {
    ...t,
    enemies: [g.rampart, g.behemoth, g.tarBaron, g.iceColossus],
    stats,
    alphaNotes: [...t.alphaNotes.slice(0, 3), [g.easy, g.medium, g.hard].join(' · ')],
  };
}
export const copy = Object.fromEntries(languages.map(({ id }) => [id, withSharedTerms(id)])) as Record<Lang, Copy>;
