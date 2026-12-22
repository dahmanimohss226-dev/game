import { cp, writeFile } from "node:fs/promises";
import { endpointModule } from "./endpoint.mjs";
const config = endpointModule(process.env.NIZAL_WS_URL);
await cp("public", "dist", { recursive: true });
await writeFile("dist/hosting-config.js", config);
console.log("Vercel output ready in dist.");
