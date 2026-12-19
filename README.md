# Peekaboop

Peekaboop publishes a local static prototype and gives you a live link such as `https://my-demo-7f3k.peekaboop.page`. Your machine does not need to stay on after the upload.

Use it from Claude Code, Cursor, or another MCP client. The product site is [https://peekaboop.dev/](https://peekaboop.dev/).

You need Node.js 20 or newer. Nothing here is published to npm.

Tagged releases are `v1.0.0`, `v1.1.0`, `v1.2.0`, `v1.2.1`, `v1.2.2`, and `v1.2.3`. Pin a tag when you want that version.

## Install in Claude Code

In a Claude Code session:

```text
/plugin marketplace add peekaboop-dev/peekaboop-plugin#v1.2.3
/plugin install peekaboop@peekaboop
```

From a shell:

```bash
claude plugin marketplace add peekaboop-dev/peekaboop-plugin#v1.2.3
claude plugin install peekaboop@peekaboop
```

Then ask to share a preview, or run:

```text
/share-preview
/share-preview my-demo
```

`my-demo` is a preferred name. Peekaboop adds a random suffix, so the public URL looks like `https://my-demo-7f3k.peekaboop.page`. Sharing again republishes that same URL.

## Install in Cursor

Add this to `~/.cursor/mcp.json`, or to the project's `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "peekaboop": {
      "command": "npx",
      "args": ["-y", "github:peekaboop-dev/peekaboop-plugin#v1.2.3"]
    }
  }
}
```

Then ask the agent to share a preview. Cursor does not load Claude Code skills on its own. You can copy `skills/share-preview` into the project's Cursor skills directory if you want `/share-preview` there too.

## Other MCP clients

Any client that can start a local MCP server can use:

```json
{
  "command": "npx",
  "args": ["-y", "github:peekaboop-dev/peekaboop-plugin#v1.2.3"]
}
```

## Use it

Ask the agent in plain language:

- Share a preview of this
- Share it as `my-demo`
- Keep it up
- Rotate the token
- Delete the preview

A new link stays open for 72 hours. After 72 hours without keep, the link goes quiet. Keeping it brings the same link back. Each keep gives 14 more days, up to 90 days from the first publish. After that the link ends for good and cannot come back.

The result includes the public URL and a panel link. The panel shows the same preview with desktop, mobile, and tablet views. A phone opens the plain URL.

## What gets published

Peekaboop looks for the site in this order:

1. A file or folder you name
2. `dist/`, `build/`, or `out/`, if only one of those has an `index.html`
3. `index.html` in the project root
4. A single HTML file elsewhere in the project

It skips `node_modules`, `.git`, and dotfiles. `.well-known/` is the exception. It does not follow symlinks. `peekaboop.json` is not uploaded.

v1 does not honour `.gitignore`. A gitignored file is still published when it is not a dotfile and does not sit under `node_modules` or `.git`.

A publish can include up to 500 files, 25 MB zipped, and 50 MB unpacked.

The [terms](https://peekaboop.dev/terms) say what may be published. The [privacy page](https://peekaboop.dev/privacy) says what the service stores.

## The project file and the token

A successful publish writes `peekaboop.json` in the project:

```json
{
  "slug": "my-demo-7f3k"
}
```

That file stores only the slug. Commit it so a teammate republishes the same URL.

The token stays on your machine, outside the project. Do not paste it into chat, `peekaboop.json`, or a commit. If a teammate needs to republish, they can set `PEEKABOOP_TOKEN`.

`PEEKABOOP_TOKEN`, when set, overrides the token file for republish, keep, rotate, and delete.

## If something goes wrong

- If Peekaboop finds more than one site, name the file or folder to publish.
- If the site is over the limit, remove files and publish again.
- `too_many_kept` (409) means this address already has 5 links kept up. Delete one, then keep another.
- `unavailable` (503) means keeping is unavailable. Publish without keep. That link lasts 72 hours.
- If the link has ended, publish again for a new URL. Deleting an ended link reports that the link had already ended.

## For contributors

Implementation notes and local commands are in [INTERNALS.md](INTERNALS.md). See also [CONTRIBUTING.md](CONTRIBUTING.md).

## Security

Report a vulnerability privately as described in [SECURITY.md](SECURITY.md). Do not open a public issue for a security report.

## License

MIT. See [LICENSE](LICENSE).
