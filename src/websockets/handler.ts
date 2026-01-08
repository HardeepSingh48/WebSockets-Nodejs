import WebSocket from "ws";
import { isIncomingMessage } from "./guard.js";
import { MessageType } from "./types.js";
import { send } from "./socket.js";

export function handleMessage(ws: WebSocket, raw: string): void {
  let parsed: unknown;

  try {
    parsed = JSON.parse(raw);
  } catch {
    send(ws, {
      type: MessageType.ERROR,
      payload: { reason: "Invalid JSON" },
    });
    return;
  }

  if (!isIncomingMessage(parsed)) {
    send(ws, {
      type: MessageType.ERROR,
      payload: { reason: "Invalid message structure" },
    });
    return;
  }

  switch (parsed.type) {
    case MessageType.PING:
      send(ws, { type: MessageType.PONG });
      break;

    case MessageType.CHAT:
      console.log(`Room ${parsed.payload.roomId}: ${parsed.payload.text}`);
      break;
  }
}
