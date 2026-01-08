import { type IncomingMessage, MessageType } from "./types.js";

export function isIncomingMessage(data: unknown): data is IncomingMessage {
  if (typeof data !== "object" || data === null) return false;
  if (!("type" in data)) return false;

  const message = data as { type: unknown };

  switch (message.type) {
    case MessageType.PING:
      return true;

    case MessageType.CHAT: {
      const payload = (data as { payload?: unknown }).payload;
      return (
        typeof payload === "object" &&
        payload !== null &&
        typeof (payload as { text?: unknown }).text === "string" &&
        typeof (payload as { roomId?: unknown }).roomId === "string"
      );
    }

    default:
      return false;
  }
}
