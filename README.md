
node --experimental-sea-config sea-config.json

cp "$(realpath "$(command -v node)")" myapp

codesign --remove-signature myapp

sudo npx postject myapp NODE_SEA_BLOB sea-prep.blob \
--sentinel-fuse NODE_SEA_FUSE_fce680ab2cc467b6e072b8b5df1996b2 \
--macho-segment-name NODE_SEA

codesign --force --deep --sign - ./myapp

./myapp

$ uname -a
Darwin something.. 24.6.0 Darwin Kernel Version 24.6.0: Mon Aug 11 21:16:31 PDT 2025; root:xnu-11417.140.69.701.11~1/RELEASE_ARM64_T6030 arm64 Darwin

Build procedure (with Playwright MCP)

1) Install dependencies:
   npm install
   (requires network access to GitHub for microsoft/playwright-mcp)

2) Build SEA blob:
   node --experimental-sea-config sea-config.json

3) Create the executable:
   cp "$(realpath "$(command -v node)")" myapp
   codesign --remove-signature myapp
   sudo npx postject myapp NODE_SEA_BLOB sea-prep.blob \
     --sentinel-fuse NODE_SEA_FUSE_fce680ab2cc467b6e072b8b5df1996b2 \
     --macho-segment-name NODE_SEA
   codesign --force --deep --sign - ./myapp

4) Run as an MCP server (npx-style package arg, stdio by default):
   ./myapp @playwright/mcp@latest
   ./myapp @playwright/mcp@latest --help
   ./myapp @playwright/mcp@latest --port 8931
   ./myapp @modelcontextprotocol/server-filesystem@latest --help
