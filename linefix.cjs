const fs = require('fs');
const path = 'src/site.jsx';
let text = fs.readFileSync(path, 'utf8');
const lines = text.split(/\r?\n/).map((line) => {
  if (!/[ÃÅÄâï]/.test(line)) return line;
  let fixed = line;
  for (let i = 0; i < 3; i++) {
    const next = Buffer.from(fixed, 'latin1').toString('utf8');
    if (next === fixed) break;
    fixed = next;
  }
  return fixed;
});
fs.copyFileSync(path, path + '.bak-linefix');
fs.writeFileSync(path, lines.join('\r\n'), 'utf8');
console.log('linefix done');
