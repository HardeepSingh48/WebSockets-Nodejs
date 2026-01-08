import WebSocket from "ws";
import { MessageType } from "./websockets/types.js";

const ws = new WebSocket("ws://localhost:3000");

ws.on("open", () => {
  console.log("Connected!");
  ws.send(JSON.stringify({ type: MessageType.PING }));
  ws.send(JSON.stringify({
    type: MessageType.CHAT,
    payload: { text: "Hello from Node", roomId: "room1" }
  }));
});

ws.on("message", (data) => console.log("Server says:", data.toString()));
