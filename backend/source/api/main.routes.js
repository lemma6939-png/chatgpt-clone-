import express from "express";
import chatrouter from "./chat/chat.routes.js";
import authRouter from "./auth/auth.routes.js";
const mainRouter = express.Router();

// All chat routes will be available under /api/chat
mainRouter.use("/chat", chatrouter);
mainRouter.use("/auth", authRouter);

export default mainRouter;
 