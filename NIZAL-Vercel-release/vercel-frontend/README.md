# NIZAL Vercel frontend

Deploy this directory as a Vercel project with Node.js 24. Set NIZAL_WS_URL to your deployed game server WebSocket endpoint, for example wss://my-nizal.netlify.app/ws. The build requires this value.

See the README in the release bundle for the two-project deployment steps. The sibling netlify-backend directory hosts the shared game state.

Local checks

    npm ci
    npm run check
    npm test

Build with NIZAL_WS_URL set to the server endpoint. The output is dist.
