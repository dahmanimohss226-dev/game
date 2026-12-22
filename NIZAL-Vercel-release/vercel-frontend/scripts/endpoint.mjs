export function endpointModule(value) {
  if (!value) throw new Error("Set NIZAL_WS_URL to the deployed Netlify WebSocket URL.");
  const url = new URL(value);
  if (url.protocol !== "wss:" && !(url.protocol === "ws:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname))) {
    throw new Error("NIZAL_WS_URL must use wss: except for local development.");
  }
  return "export const GAME_SOCKET_URL = " + JSON.stringify(url.href) + ";\n";
}
