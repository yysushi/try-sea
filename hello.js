try {
  require('playwright-mcp');
  console.log('playwright-mcp loaded');
} catch (error) {
  console.warn('playwright-mcp not available:', error?.message ?? error);
}

console.log('Hello from SEA!', process.argv[2] ?? '');
