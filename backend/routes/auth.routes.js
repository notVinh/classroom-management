import express from "express";
import { sendSms } from "../configs/twilio.js";
import {
  login,
  loginEmail,
  loginPhone,
  logout,
  validateOTPPhone,
} from "../controllers/auth.controllers.js";

const router = express.Router();

router.post("/loginPhone", loginPhone);
router.post("/login", login);
router.post("/loginEmail", loginEmail);
router.post("/verifyPhone", validateOTPPhone);
router.post("/logout", logout);

export default router;
