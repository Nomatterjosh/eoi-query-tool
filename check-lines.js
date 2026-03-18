const fs = require('fs');

const files = [
  'c:/Users/joshn/WorkBuddy/20260317172305/eoi-query-tool.html.bak',
  'c:/Users/joshn/WorkBuddy/20260317172305/eoi-query-tool.html',
  'c:/Users/joshn/WorkBuddy/20260317172305/data.js'
];

files.forEach(f => {
  try {
    const c = fs.readFileSync(f, 'utf8');
    console.log(f.split('/').pop() + ':', c.split('\n').length, 'lines');
  } catch(e) {
    console.log(f.split('/').pop() + ': ERROR -', e.message);
  }
});
