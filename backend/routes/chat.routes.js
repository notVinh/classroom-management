import express from "express";
import {
  getConversations,
  getUser,
  updateConversations,
} from "../controllers/chat.controllers.js";

const router = express.Router();

router.post("/getConversations", getConversations);
router.post("/updateConversations", updateConversations);

router.get("/getUser", getUser);

export default router;
