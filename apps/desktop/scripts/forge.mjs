import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const appDir = path.resolve(__dirname, '..');
const repoRoot = path.resolve(appDir, '../..');
const cli = path.join(
  repoRoot,
  'node_modules/@electron-forge/cli/dist/electron-forge.js',
);
const forgeArgs = process.argv.slice(2);
const MIN_NODE = '22.13.0';

function parseVersion(version) {
  return version.replace(/^v/, '').split('.').map((part) => Number(part));
}

function satisfies(current, minimum) {
  const c = parseVersion(current);
  const m = parseVersion(minimum);
  for (let i = 0; i < 3; i += 1) {
    if ((c[i] ?? 0) > (m[i] ?? 0)) return true;
    if ((c[i] ?? 0) < (m[i] ?? 0)) return false;
  }
  return true;
}

function voltaNodeCandidates() {
  const voltaHome =
    process.env.VOLTA_HOME ||
    (process.platform === 'win32'
      ? path.join(process.env.LOCALAPPDATA || '', 'Volta')
      : path.join(process.env.HOME || '', '.volta'));

  const versions = ['24.12.0', '22.14.0', '22.13.0'];
  const binary = process.platform === 'win32' ? 'node.exe' : 'node';

  return versions.map((version) =>
    path.join(voltaHome, 'tools', 'image', 'node', version, binary),
  );
}

function resolveNodeBinary() {
  if (satisfies(process.version, MIN_NODE)) {
    return process.execPath;
  }

  for (const candidate of voltaNodeCandidates()) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  return null;
}

const nodeBinary = resolveNodeBinary();

if (!nodeBinary) {
  console.error(
    `Electron Forge 需要 Node.js >= ${MIN_NODE}，当前为 ${process.version}。请升级 Node，或在项目根目录通过 Volta 固定 >= ${MIN_NODE} 的版本。`,
  );
  process.exit(1);
}

const result = spawnSync(nodeBinary, [cli, ...forgeArgs], {
  stdio: 'inherit',
  cwd: appDir,
  env: {
    ...process.env,
    // GitHub release 在国内很慢；未显式指定时走 npmmirror。
    ELECTRON_MIRROR:
      process.env.ELECTRON_MIRROR ||
      'https://npmmirror.com/mirrors/electron/',
  },
});

process.exit(result.status ?? 1);
