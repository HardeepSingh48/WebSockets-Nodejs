import WebSocket, { WebSocketServer } from "ws";

export function setupHeartbeat(ws: WebSocket): void {
  ws.isAlive = true;

  ws.on("pong", () => {
    ws.isAlive = true;
  });
}

export function startHeartbeatCheck(wss: WebSocketServer): void {
  setInterval(() => {
    wss.clients.forEach((ws) => {
      if (!ws.isAlive) {
        ws.terminate();
        return;
      }

      ws.isAlive = false;
      ws.ping();
    });
  }, 30000);
}
