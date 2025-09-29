import express from "express";
import {
  addStudent,
  assignLesson,
  deleteLesson,
  deleteStudent,
  editStudent,
  getAllLessons,
  getAllStudents,
  getStudent,
} from "../controllers/instructor.controllers.js";

const router = express.Router();

router.post("/addStudent", addStudent);
router.post("/assignLesson", assignLesson);
router.get("/getLesson", getAllLessons);
router.delete("/lesson", deleteLesson);
router.get("/student/:phone", getStudent);
router.put("/student/:phone", editStudent);
router.delete("/student/:phone", deleteStudent);
router.get("/students", getAllStudents);

export default router;
