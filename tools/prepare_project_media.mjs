// Prepare the supplied Reconstruction and lattice recordings for static hosting.
// Usage: node tools/prepare_project_media.mjs path/to/ffmpeg.exe
import { mkdirSync, copyFileSync, existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const ffmpeg = process.argv[2] || 'ffmpeg';
function run(args) {
  const result = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`FFmpeg exited with ${result.status}`);
}
function original(project, source, name) {
  const folder = resolve(root, 'originals', project);
  mkdirSync(folder, { recursive: true });
  const target = resolve(folder, name);
  if (!existsSync(target)) copyFileSync(source, target);
  mkdirSync(resolve(root, 'site/assets/projects', project), { recursive: true });
  return target;
}
const videos = [
  ['llnl', 'C:/Users/ernes/Videos/Screen Recordings/Screen Recording 2026-07-31 100608.mp4', 'lattice-inspection', '5'],
  ['rpg', 'C:/Users/ernes/Videos/Screen Recordings/Screen Recording 2026-12-05 131657.mp4', 'exploration-combat', '5'],
  ['rpg', 'C:/Users/ernes/Videos/Screen Recordings/Screen Recording 2026-12-05 131821.mp4', 'combat-collecting', '5'],
  ['rpg', 'C:/Users/ernes/Videos/Combat Video.mp4', 'sword-animation', '1'],
];
for (const [project, source, name, posterTime] of videos) {
  const input = original(project, source, `${name}.mp4`);
  const output = resolve(root, 'site/assets/projects', project, name);
  run(['-i', input, '-map', '0:v:0', '-map', '0:a:0?',
    '-vf', "scale='min(1280,iw)':-2,setsar=1,fps=30",
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '24', '-pix_fmt', 'yuv420p',
    '-c:a', 'copy', '-map_metadata', '-1', '-movflags', '+faststart', `${output}.mp4`]);
  run(['-ss', posterTime, '-i', `${output}.mp4`, '-frames:v', '1', '-c:v', 'libwebp', '-quality', '88', `${output}.webp`]);
  console.log(`${name}: ${(statSync(`${output}.mp4`).size / 1e6).toFixed(2)} MB`);
}
const images = [
  ['C:/Users/ernes/Downloads/TitleLogo.png', 'title-logo', true],
  ['C:/Users/ernes/Pictures/Screenshots/Screenshot 2026-12-05 131531.png', 'village-exploration'],
  ['C:/Users/ernes/Pictures/Screenshots/Screenshot 2026-12-05 131552.png', 'villager-interaction'],
  ['C:/Users/ernes/Pictures/Screenshots/Screenshot 2026-12-05 131600.png', 'villager-dialogue'],
];
for (const [source, name, logo] of images) {
  const input = original('rpg', source, `${name}.png`);
  // Remove the logo's empty black margins while keeping the supplied artwork intact.
  run(['-i', input, '-vf', logo ? 'crop=1472:280:32:348,scale=1472:-1' : 'scale=1280:-1',
    '-frames:v', '1', '-c:v', 'libwebp', '-lossless', '1', resolve(root, 'site/assets/projects/rpg', `${name}.webp`)]);
}
