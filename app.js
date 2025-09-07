import express from 'express';
import cookieParser from 'cookie-parser';
import cors from "cors";
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config({
  path: "./.env",
});

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ✅ Single, correct CORS setup
app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(',') || ["http://localhost:5173"],
  credentials: true
}));

// ✅ Body parsers
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));

// ✅ Static assets
app.use("/accessstatic", express.static(path.join(__dirname, 'public')));

// ✅ Cookie Parser
app.use(cookieParser());

// ✅ Routes
import userRouter from './src/routes/user.routes.js';
import messageRouter from './src/routes/message.routes.js';
import taskRouter from './src/routes/task.routes.js';

app.use("/api/v1/users", userRouter);
app.use("/api/v1/tasks", taskRouter);
app.use("/api/v1/messages_route", messageRouter);

// ✅ Health Check Route
app.get('/', (req, res) => {
  res.send("Hello, server is working!");
});

// ✅ Export app
export { app };
export default app;