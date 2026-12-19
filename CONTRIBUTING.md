# Contributing

This repository is the Peekaboop Claude Code plugin and local stdio MCP server.

## Develop

The server needs Node.js 20 or newer and has no runtime dependencies.

```bash
npm test
npm run demo
```

`package.json`, `.claude-plugin/plugin.json`, and `lib/mcp.js` `SERVER_INFO` must carry the same version.

Implementation notes and the API contract are in [INTERNALS.md](INTERNALS.md).

## Pull requests

Open a pull request against `main`. Keep the change focused, and say what a user or agent should see after it lands.

Do not commit a bearer token, `tokens.json`, or any other credential. `peekaboop.json` stores only the slug.

Security reports do not go in a public issue. See [SECURITY.md](SECURITY.md).
