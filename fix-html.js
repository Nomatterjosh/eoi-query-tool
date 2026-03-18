const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname);
const inputFile = path.join(baseDir, 'eoi-query-tool.html');
const outputFile = path.join(baseDir, 'eoi-query-tool-fixed.html');

const content = fs.readFileSync(inputFile, 'utf8');
const lines = content.split('\n');

// Keep lines 0-785 (index 0-785), add the data.js script tag, then keep lines 2147 onwards
// Original lines:
//   786: <script src="data.js"></script>
//   787: (empty line)
//   788: <script>
// We want to keep 786 (the script tag) but remove the inline data
// Line 787 in original was empty
// Lines 788-2146 had the inline data
// Line 2147 starts "        // 数据在 data.js 中定义"

const newLines = [...lines.slice(0, 786), '    <script src="data.js"></script>', '', ...lines.slice(2147)];

fs.writeFileSync(outputFile, newLines.join('\n'));
console.log('Done! Original lines:', lines.length, 'New lines:', newLines.length);
