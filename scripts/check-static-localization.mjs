// Run after "pnpm build", with the same base path the build used.
// Usage: node scripts/check-static-localization.mjs /wallborn-game
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const basePath=(process.argv[2]??'').replace(/\/$/,'');
const root=path.resolve('out');
const langs=[['en','en','English','Outrun the rules.','The Rampart Pilgrim'],['fr','fr','Français','Contournez les règles.','Le pèlerin du rempart'],['ru','ru','Русский','Обойди правила.','Паломник бастиона'],['zh-cn','zh-CN','简体中文','打破规则。','堡墙朝圣者']];
const downloads=[
  '1x0EKn-56KEzbmFkhcKEi1tWkKWGmW2P2',
  '1g40Tf6ZRPZ1AyF7gtbShMAtrOV84zcxc',
  '16npSKSXyS0b2SNCDMNxroptBW1qhlQWd',
];
for(const [route,lang,label,headline,boss] of [['','en','English','Outrun the rules.','The Rampart Pilgrim'],...langs]){
  const h=fs.readFileSync(path.join(root,route,'index.html'),'utf8');
  assert.ok(h.includes(`<html lang="${lang}"`),route+' html lang');
  assert.ok(h.includes(headline)&&h.includes(boss),route+' native copy');
  assert.ok(h.includes('href="'+basePath+'/wallborn-sha256.txt"'),route+' checksum');
  assert.ok(h.includes('href="'+basePath+'/fonts/NotoSansSC-OFL.txt"'),route+' font license');
  for(const d of downloads)assert.ok(h.includes(d),route+' preserves download');
  for(const [code,htmlLang,endonym] of langs){
    assert.ok(h.includes('href="'+basePath+'/'+code+'/"')&&h.includes(endonym),route+' switcher '+code);
    assert.ok(h.includes('hrefLang="'+htmlLang+'"')||h.includes('hreflang="'+htmlLang+'"'),route+' language link '+htmlLang);
  }
  assert.ok(h.includes('d765348d31fb'),route+' preserves build identifier');
  assert.ok(!h.includes('{term:'),route+' raw game term');
  for(const m of h.matchAll(/(?:src|href)="([^"]+)"/g)){
    const u=m[1];
    if(!u.startsWith(basePath+'/')||u.startsWith('//'))continue;
    const relative=decodeURIComponent(u.slice(basePath.length)).split(/[?#]/)[0].replace(/^\//,'');
    if(!relative||relative.endsWith('/'))continue;
    assert.ok(fs.existsSync(path.join(root,relative)),route+' broken local asset '+relative);
  }
  console.log('PASS',route||'root',label);
}
console.log('5/5 static pages: native content, locale links, downloadable build and local assets.');
