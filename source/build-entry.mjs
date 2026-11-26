import { readFile, copyFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

export async function buildEntry(root, output) {
  const assets = JSON.parse(await readFile(path.join(root, 'source/entry-assets.json'), 'utf8'));
  await mkdir(path.join(output, 'assets/entry'), { recursive: true });
  for (const { file } of assets) await copyFile(path.join(root, 'source/entry-assets', file), path.join(output, 'assets/entry', file));
  for (const extension of ['css', 'js']) await copyFile(path.join(root, `source/entry-screen.${extension}`), path.join(output, `entry-screen.${extension}`));
  return readFile(path.join(root, 'source/entry-screen.html'), 'utf8');
}
