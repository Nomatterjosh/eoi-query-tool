const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname);
const inputFile = path.join(baseDir, 'eoi-query-tool.html.bak');
const outputFile = path.join(baseDir, 'eoi-query-tool.html');

const content = fs.readFileSync(inputFile, 'utf8');
const lines = content.split('\n');

console.log('Original lines:', lines.length);

// In original file:
// Line 787: <script src="data.js"></script>
// Line 788: empty
// Line 789: <script>
// Lines 790-2146: inline occupationData data
// Line 2147: // Data is defined in data.js

// We want to:
// - Keep lines 1-787 (index 0-786)
// - Skip lines 788-2146 (the inline data and the <script> tag)
// - Keep lines 2147 onwards (the JavaScript code that uses occupationData)

// The JavaScript code that was at line 2147 needs a <script> tag before it
const newLines = [
  ...lines.slice(0, 787),  // Lines 1-787 (index 0-686)
  '',                       // Empty line
  '<script>',              // Add opening script tag
  '    // occupationData is defined in data.js',
  ...lines.slice(2146),    // Line 2147 onwards (index 2146)
];

// The line at index 2146 starts with "        // Data in data.js"
// We need to add the closing </script> tag at the end

const newContent = newLines.join('\n');

// Find where to add the closing script tag - right before </body>
const bodyEndIndex = newContent.indexOf('</body>');
if (bodyEndIndex > 0) {
  const beforeBody = newContent.substring(0, bodyEndIndex);
  const afterBody = newContent.substring(bodyEndIndex);
  const finalContent = beforeBody + '    </script>\n' + afterBody;
  fs.writeFileSync(outputFile, finalContent);
  console.log('Done! New lines:', finalContent.split('\n').length);
} else {
  console.log('ERROR: Could not find </body>');
}
