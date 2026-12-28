"""Build the website's small self-hosted Chinese font from the same upstream OFL font used by the game.
Usage: python scripts/build-web-chinese-font.py --font NotoSansSC-wght.ttf --license OFL.txt
Requires Python 3 and fonttools[woff]==4.69.1. Uses exactly the CJK characters in the site copy and game vocabulary.
"""
import argparse, hashlib, shutil
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.subset import Options, Subsetter
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[1]
UPSTREAM_SHA = 'a3041811a78c361b1de50f953c805e0244951c21c5bd412f7232ef0d899af0da'
LICENSE_SHA = '1c05c68c34f9708415aada51f17e1b0092d2cea709bf4a94cd38114f9e73d7d9'
def sha(p): return hashlib.sha256(p.read_bytes()).hexdigest()
def cjk(s):
    return {ord(ch) for ch in s if (
        0x3000 <= ord(ch) <= 0x303f or 0x3400 <= ord(ch) <= 0x9fff
        or 0xf900 <= ord(ch) <= 0xfaff or 0xff00 <= ord(ch) <= 0xffef
        or 0x20000 <= ord(ch) <= 0x3134f
    )}
def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--font', type=Path, required=True)
    parser.add_argument('--license', type=Path, required=True)
    a = parser.parse_args()
    if sha(a.font) != UPSTREAM_SHA or sha(a.license) != LICENSE_SHA:
        raise SystemExit('Upstream font or OFL license SHA differs from reviewed game source')
    points = cjk(''.join((ROOT/'app'/f).read_text(encoding='utf-8-sig') for f in ('site-copy.ts','game-terms.ts','home.tsx')))
    f = TTFont(a.font, recalcTimestamp=False)
    assert points <= set(f.getBestCmap()), 'Missing upstream CJK codepoints'
    f = instantiateVariableFont(f, {'wght': (400, 700)}, inplace=True)
    # Range instancing drops empty variation entries; subset's gvar table expects them.
    if 'gvar' in f:
        for glyph in f.getGlyphOrder():
            f['gvar'].variations.setdefault(glyph, [])
    opt = Options()
    opt.name_IDs = ['*']; opt.name_legacy = True; opt.name_languages = ['*']
    opt.layout_features = ['*']; opt.recalc_timestamp = False
    sub = Subsetter(options=opt); sub.populate(unicodes=points); sub.subset(f)
    names = {1:'WallBorn Han Web', 2:'Regular', 3:'WallBorn Han Web 1.0', 4:'WallBorn Han Web', 6:'WallBornHanWeb-Regular', 16:'WallBorn Han Web', 17:'Regular', 25:'WallBornHanWeb'}
    for record in f['name'].names:
        if record.nameID in names:
            record.string = names[record.nameID].encode(record.getEncoding(), errors='replace')
        elif record.nameID >= 256:
            value = record.toUnicode()
            if 'Noto' in value or 'Source' in value:
                record.string = value.replace('NotoSansSC','WallBornHanWeb').replace('Noto Sans SC','WallBorn Han Web').replace('Source Han Sans','WallBorn Han Web').encode(record.getEncoding(), errors='replace')
    dest = ROOT/'app'/'fonts'/'WallBornHanWeb.woff2'
    dest.parent.mkdir(parents=True, exist_ok=True)
    f.flavor = 'woff2'; f.save(dest, reorderTables=True)
    assert points <= set(TTFont(dest).getBestCmap()), 'Subset missing Chinese codepoints'
    lic = ROOT/'public'/'fonts'/'NotoSansSC-OFL.txt'
    lic.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(a.license, lic)
    print(f'{len(points)} CJK glyphs; {dest.stat().st_size} bytes; SHA256 {sha(dest)}')
if __name__ == '__main__': main()
