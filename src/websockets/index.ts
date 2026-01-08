import http from "http";
import { WebSocketServer } from "ws";
import { handleMessage } from "./handler.js";
import { setupHeartbeat, startHeartbeatCheck } from "./heartbeat.js";
import { logger } from "../utils/logger.js";

export function createWebSocketServer(server: http.Server): void {
  const wss = new WebSocketServer({
    server,
    maxPayload: 1024 * 1024, // 1MB
  });

  wss.on("connection", (ws) => {
    logger.info("Client connected");

    setupHeartbeat(ws);

    ws.on("message", (data) => {
      handleMessage(ws, data.toString());
    });

    ws.on("close", () => {
      logger.info("Client disconnected");
    });
  });

  startHeartbeatCheck(wss);
}
