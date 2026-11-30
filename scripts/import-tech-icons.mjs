import { mkdir, writeFile } from 'node:fs/promises';

// Devicon distributes the original technology brand artwork under MIT.
// https://github.com/devicons/devicon
const directory = new URL('../public/assets/tech/', import.meta.url);
await mkdir(directory, { recursive: true });
const icons = ['python', 'cplusplus', 'java', 'javascript', 'pytorch', 'numpy', 'pandas', 'scikitlearn', 'opencv', 'fastapi', 'docker', 'kubernetes', 'git', 'postgresql', 'react', 'nodejs', 'mongodb', 'blender'];
await Promise.all(icons.map(async (name) => {
  const response = await fetch(`https://raw.githubusercontent.com/devicons/devicon/master/icons/${name}/${name}-original.svg`);
  if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`);
  const svg = await response.text();
  if (!svg.includes('<svg')) throw new Error(`${name}: not an SVG`);
  await writeFile(new URL(`${name}.svg`, directory), svg);
}));
const license = await fetch('https://raw.githubusercontent.com/devicons/devicon/master/LICENSE');
if (!license.ok) throw new Error('Could not retrieve Devicon license');
await writeFile(new URL('LICENSE.txt', directory), await license.text());
console.log(`Imported ${icons.length} branded technology icons and their license.`);
