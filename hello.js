const { spawn } = require('child_process');
const path = require('path');

const args = process.argv.slice(2);
const packageSpec = args.shift();

const supportedPackages = new Map([
  ['@playwright/mcp@latest', { name: '@playwright/mcp', bin: 'cli.js' }],
  ['@modelcontextprotocol/server-filesystem@latest', { name: '@modelcontextprotocol/server-filesystem', bin: 'cli.js' }],
]);

const target = supportedPackages.get(packageSpec);
if (!target) {
  console.error(
    'Unsupported package. Supported: @playwright/mcp@latest, @modelcontextprotocol/server-filesystem@latest'
  );
  process.exit(1);
}

const pkgJsonPath = require.resolve(`${target.name}/package.json`);
const pkgDir = path.dirname(pkgJsonPath);
const cliPath = path.join(pkgDir, target.bin);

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
