import http from "http";
import { config } from "./config/env.js";
import { createWebSocketServer } from "./websockets/index.js";
import { logger } from "./utils/logger.js";

const server = http.createServer();

createWebSocketServer(server);

server.listen(config.port, () => {
  logger.info(`WebSocket server running on ws://localhost:${config.port}`);
});
