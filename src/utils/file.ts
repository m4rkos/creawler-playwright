import fs from 'fs';
import path from 'path';

export function writeJson(filePath: string, data: any) {
  const fullPath = path.resolve(filePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, JSON.stringify(data, null, 2));
}
