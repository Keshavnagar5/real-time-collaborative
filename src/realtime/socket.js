import { Server } from "socket.io";
import redisClient from "../config/redis.js";
import { EVENTS } from "./events.js";

export const initSocket = (httpServer) => {
  const io = new Server(httpServer, {
    cors: { origin: "*" }
  });

  // Redis subscriber for scaling
  const subscriber = redisClient.duplicate();
  subscriber.connect();

  subscriber.subscribe("workspace-events", (message) => {
    const data = JSON.parse(message);
    io.to(data.workspaceId).emit(data.event, data.payload);
  });

  io.on("connection", (socket) => {
    console.log("🔌 User connected", socket.id);

    socket.on("join-workspace", ({ workspaceId, user }) => {
      socket.join(workspaceId);

      redisClient.publish(
        "workspace-events",
        JSON.stringify({
          workspaceId,
          event: EVENTS.JOIN,
          payload: { user }
        })
      );
    });

    socket.on("file-change", ({ workspaceId, file }) => {
      redisClient.publish(
        "workspace-events",
        JSON.stringify({
          workspaceId,
          event: EVENTS.FILE_CHANGE,
          payload: { file }
        })
      );
    });

    socket.on("disconnect", () => {
      console.log("❌ User disconnected", socket.id);
    });
  });
};
