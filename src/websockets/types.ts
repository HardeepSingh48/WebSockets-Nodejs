export enum MessageType {
  PING = "PING",
  PONG = "PONG",
  CHAT = "CHAT",
  ERROR = "ERROR",
}

export interface PingMessage {
  type: MessageType.PING;
}

export interface PongMessage {
  type: MessageType.PONG;
}

export interface ChatMessage {
  type: MessageType.CHAT;
  payload: {
    text: string;
    roomId: string;
  };
}

export interface ErrorMessage {
  type: MessageType.ERROR;
  payload: {
    reason: string;
  };
}

export type IncomingMessage = PingMessage | ChatMessage;
export type OutgoingMessage = PongMessage | ChatMessage | ErrorMessage;
