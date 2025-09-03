import fs from 'fs';
import path from 'path';

const distDir = path.join(process.cwd(), 'dist');

function toPosix(p) {
  return p.split(path.sep).join('/');
}

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');

  const importRegex = /from\s+['"]@\/(.*?)['"]/g;

  content = content.replace(importRegex, (_, p1) => {
    // Remove o "src/" se tiver no começo
    const cleanPath = p1.replace(/^src\//, '');

    // Resolve caminho relativo
    const from = path.dirname(filePath);
    const to = path.join(distDir, cleanPath + '.js');
    let relative = path.relative(from, to);
    if (!relative.startsWith('.')) relative = './' + relative;

    return `from '${toPosix(relative)}'`;
  });

  fs.writeFileSync(filePath, content, 'utf-8');
}

function walk(dir) {
  for (const file of fs.readdirSync(dir)) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walk(fullPath);
    } else if (fullPath.endsWith('.js')) {
      processFile(fullPath);
    }
  }
}

walk(distDir);
console.log('✅ Imports corrigidos para caminhos relativos sem /src');
