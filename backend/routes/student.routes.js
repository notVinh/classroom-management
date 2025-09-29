import express from "express";
import {
  editProfile,
  getLessons,
  loginEmail,
  markDone,
  validateOTP,
  verifyAccount,
} from "../controllers/student.controllers.js";

const router = express.Router();

router.get("/myLessons", getLessons);
router.post("/loginEmail", loginEmail);
router.post("/validateOTP", validateOTP);
router.post("/verifyAccount", verifyAccount);
router.post("/mark", markDone);
router.put("/editProfile", editProfile);

export default router;
