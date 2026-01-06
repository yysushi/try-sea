const { spawn } = require('child_process');
const path = require('path');

const pkgJsonPath = require.resolve('@playwright/mcp/package.json');
const pkgDir = path.dirname(pkgJsonPath);
const cliPath = path.join(pkgDir, 'cli.js');
const args = process.argv.slice(2);

const child = spawn(process.execPath, [cliPath, ...args], {
  stdio: 'inherit',
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});
