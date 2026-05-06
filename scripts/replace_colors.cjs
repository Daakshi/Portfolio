const fs = require('fs');
const path = require('path');

const dir = '/home/daakshi/Documents/Portfolio/src/components';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

files.forEach(f => {
  const filePath = path.join(dir, f);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Replace sequentially to avoid double replacement.
  content = content.replace(/text-gray-700/g, 'text-gray-900');
  content = content.replace(/text-gray-600/g, 'text-gray-800');
  content = content.replace(/text-gray-500/g, 'text-gray-700');
  content = content.replace(/text-gray-400/g, 'text-gray-600');
  
  fs.writeFileSync(filePath, content);
  console.log(`Updated ${f}`);
});
