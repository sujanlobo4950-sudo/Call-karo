import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  const PORT = 3000;

  // Real-time device management
  const devices = new Map();

  io.on("connection", (socket) => {
    console.log("A user connected:", socket.id);

    socket.on("register-device", (deviceInfo) => {
      const deviceId = deviceInfo.id;
      devices.set(deviceId, { ...deviceInfo, socketId: socket.id, status: "online" });
      io.emit("device-status-change", { deviceId, status: "online" });
      console.log(`Device registered: ${deviceId}`);
    });

    socket.on("disconnect", () => {
      for (const [deviceId, device] of devices.entries()) {
        if (device.socketId === socket.id) {
          devices.set(deviceId, { ...device, status: "offline" });
          io.emit("device-status-change", { deviceId, status: "offline" });
          console.log(`Device disconnected: ${deviceId}`);
          break;
        }
      }
    });

    // Handle remote control commands
    socket.on("remote-control-command", (data) => {
      const { targetDeviceId, command } = data;
      const targetDevice = devices.get(targetDeviceId);
      if (targetDevice && targetDevice.status === "online") {
        io.to(targetDevice.socketId).emit("execute-command", command);
      }
    });

    // Handle screen mirroring data
    socket.on("screen-data", (data) => {
      const { deviceId, screenData } = data;
      // Broadcast screen data to all clients watching this device
      socket.broadcast.emit(`screen-update-${deviceId}`, screenData);
    });
  });

  // API Routes
  app.use(express.json());

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/devices", (req, res) => {
    res.json(Array.from(devices.values()));
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
