# NIZAL V5

An Arabic RTL browser arena with a Canvas client and a Netlify Server backend. This revision adds a new lobby, operator preview, settings, local profiles and visual refinements. The original game data and backend are included.

## Run locally

Install Node.js 24 or later and Netlify CLI 27.17.0 or later. From this directory run

```sh
npm ci
npm run dev
```

The launcher finds the Windows global CLI or the copy in the adjacent `tools` folder. You can also set `NETLIFY_CLI_PATH` to the CLI's `bin/run.js` file. Open the local URL printed by the CLI. On Windows, `start.cmd` starts the same command. Two browser tabs can join the same local arena. A plain static file server cannot host the multiplayer session.

## Checks

```sh
npm run check
npm test
```

## Deploy to Netlify

Keep the full repository, including `netlify/server/`, `package.json` and `netlify.toml`. Import the repository into Netlify or link the project using the CLI. The publish directory is `public`. No client build step is required.

```sh
netlify login
netlify link
netlify deploy
```

After reviewing the preview, publish with `netlify deploy --prod`. Netlify Server is an Early Access feature and availability and limits depend on the account. The existing configuration limits the server to one instance because the arena state is in memory. A static-only upload will not run the server.

See [V5-REPORT.md](V5-REPORT.md) and [WORLD-UPDATE.md](WORLD-UPDATE.md) for changes, verification and limitations.

## References

- [Netlify Server local development](https://docs.netlify.com/build/server/local-development/)
- [Netlify Server configuration](https://docs.netlify.com/build/server/configuration/)
- [Netlify deploys](https://docs.netlify.com/deploy/create-deploys/)

