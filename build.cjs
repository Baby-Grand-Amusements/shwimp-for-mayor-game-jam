// Rebuild the single-file GitHub release from the same assets used on Pages.
const fs = require('node:fs');
const assert = require('node:assert/strict');
process.chdir(__dirname);

const read = file => fs.readFileSync(file, 'utf8');
const data = (file, type) =>
  'data:' + type + ';base64,' + fs.readFileSync(file).toString('base64');
const image = file => data(file, 'image/webp');
const teams = ['Velvet', 'Tuba', 'Toaster', 'Wildcard', 'Marmalade', 'Pickle', 'Sardine'];
const embedded = {};
for (const team of teams) {
  const file = 'games/' + team + '/index.html';
  assert(read(file).includes(read('LICENSE').trim()), 'Missing MIT license in ' + team);
  embedded[team] = {
    file: data(file, 'text/html;charset=utf-8'),
    shot: image('images/' + team + '.webp')
  };
}

const css = read('style.css').replace(/url\((fonts\/[^)]+)\)/g,
  (_, file) => 'url(' + data(file, 'font/woff2') + ')');
const site = read('site.js')
  .replace("const url = g => 'games/'+g.team+'/index.html';", 'const url = g => embedded[g.team].file;')
  .replaceAll('images/${g.team}.webp', '${embedded[g.team].shot}')
  .replaceAll('images/${first.team}.webp', '${embedded[first.team].shot}')
  .replace('frame.src=url(active);', `
    const bytes=Uint8Array.from(atob(url(active).split(',')[1]), c=>c.charCodeAt(0));
    frame.srcdoc=new TextDecoder().decode(bytes);`);
assert(site.includes('frame.srcdoc') && site.includes('embedded[g.team].file'));
assert(!site.includes('images/') && !site.includes("'games/"));
const script = [read('entries.js'), 'const embedded=' + JSON.stringify(embedded) + ';', site].join('\n');
const notices = ['NOTICE.md', 'LICENSE', 'fonts/alfa-slab-one-LICENSE.txt',
  'fonts/dm-sans-LICENSE.txt', 'fonts/oswald-LICENSE.txt'].map(read).join('\n');
const shell = read('index.html')
  .replaceAll('mark.svg', data('mark.svg', 'image/svg+xml'))
  .replace(/images\/(rally|crew)\.webp/g, image)
  .replace('<link rel="stylesheet" href="style.css">', () => '<style>' + css + '</style>')
  .replace(/<script src="\w+.js" defer><\/script>/g, '');
const html = shell.replace('</body>', () => '<script>' + script + '</script>\n<!--\n' + notices + '\n-->\n</body>');
assert(!/<(?:script|img) [^>]*src="(?!data:)/i.test(shell));
fs.mkdirSync('dist', {recursive:true});
fs.writeFileSync('dist/shwimp-for-mayor-game-jam.html', html);
