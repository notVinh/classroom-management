import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import { createServer } from "http";
import { Server } from "socket.io";

import instructorRoutes from "./routes/instructor.routes.js";
import studentRoutes from "./routes/student.routes.js";
import authRoutes from "./routes/auth.routes.js";
import chatRoutes from "./routes/chat.routes.js";
import cookieParser from "cookie-parser";

dotenv.config();
const port = process.env.PORT || 5000;
const app = express();

const corsOptions = {
  origin: process.env.FRONTEND_URL,
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/auth", authRoutes);
app.use("/instructor", instructorRoutes);
app.use("/student", studentRoutes);
app.use("/chat", chatRoutes);

app.get("/", (req, res) => {
  res.send("Hello Vinh, your api is activated!");
});

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST"],
    credentials: true,
  },
});

io.on("connection", (socket) => {
  // console.log("Client connected:", socket.id);

  socket.on("send_message", (data) => {
    console.log("Received:", data);
    io.emit("receive_message", data);
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

httpServer.listen(port, () => {
  console.log(`Server listening on port ${port} 🎉`);
});

// app.listen(port, () => {
//   console.log(`Server listening on port ${port} 🎉`);
// });
