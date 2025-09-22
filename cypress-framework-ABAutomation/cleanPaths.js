
const fs = require('fs');

const filePath = 'rerun.txt';
let content = fs.readFileSync(filePath, 'utf-8');

const cleaned = content
    .split('\n')
    .filter(Boolean)
    .join('\n');

fs.writeFileSync(filePath, cleaned);
console.log('Cleaned up rerun.txt paths.');
