const { spawn } = require('child_process');
const { createRequire } = require('node:module');
const path = require('path');

const argv = process.argv.slice(1);
let packageSpec = argv[0];
let args = argv.slice(1);

const supportedPackages = new Map([
  ['@playwright/mcp@latest', { name: '@playwright/mcp', bin: 'cli.js' }],
  ['@playwright/mcp', { name: '@playwright/mcp', bin: 'cli.js' }],
  ['@modelcontextprotocol/server-filesystem@latest', { name: '@modelcontextprotocol/server-filesystem', bin: 'cli.js' }],
  ['@modelcontextprotocol/server-filesystem', { name: '@modelcontextprotocol/server-filesystem', bin: 'cli.js' }],
]);

let target = supportedPackages.get(packageSpec);
if (!target) {
  const altArgv = process.argv.slice(2);
  const altSpec = altArgv[0];
  const altTarget = supportedPackages.get(altSpec);
  if (altTarget) {
    packageSpec = altSpec;
    args = altArgv.slice(1);
    target = altTarget;
  } else {
    const foundIndex = process.argv.findIndex((arg) => supportedPackages.has(arg));
    if (foundIndex !== -1) {
      packageSpec = process.argv[foundIndex];
      args = process.argv.slice(foundIndex + 1);
      target = supportedPackages.get(packageSpec);
    }
  }
}
let cliPath;
if (!target) {
  const knownCliSuffixes = [
    path.join('@playwright', 'mcp', 'cli.js'),
    path.join('@modelcontextprotocol', 'server-filesystem', 'cli.js'),
  ];
  const cliIndex = process.argv.findIndex((arg) =>
    knownCliSuffixes.some((suffix) => arg.endsWith(path.sep + 'node_modules' + path.sep + suffix))
  );
  if (cliIndex !== -1) {
    cliPath = process.argv[cliIndex];
    args = process.argv.slice(cliIndex + 1);
  }
}
if (!target && !cliPath) {
  console.error(
    'Unsupported package. Supported: @playwright/mcp(@latest), @modelcontextprotocol/server-filesystem(@latest)'
  );
  process.exit(1);
}

if (!cliPath) {
  const seaRequire = createRequire(__filename);
  const pkgJsonPath = seaRequire.resolve(`${target.name}/package.json`);
  const pkgDir = path.dirname(pkgJsonPath);
  cliPath = path.join(pkgDir, target.bin);
}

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
