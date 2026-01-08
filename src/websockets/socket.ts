import WebSocket from "ws";
import { type OutgoingMessage } from "./types.js";

export function send(ws: WebSocket, message: OutgoingMessage): void {
  ws.send(JSON.stringify(message));
}
