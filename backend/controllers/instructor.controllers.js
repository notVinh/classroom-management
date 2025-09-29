import { mailOptions, transporter } from "../configs/email.js";
import { db } from "../configs/firebase.js";
import crypto from "crypto";

export const getAllStudents = async (req, res) => {
  try {
    const snapshot = await db
      .collection("users")
      .where("role", "==", "student")
      .get();
    const students = snapshot.docs.map((doc) => doc.data());

    res.json({ success: true, students });
  } catch (error) {
    res.status(500).send(error);
  }
};

export const getStudent = async (req, res) => {
  const phoneParams = req.params.phone;
  try {
    const student = await db.collection("users").doc(phoneParams).get();
    const lessonSnapshot = await db
      .collection("lessons")
      .where("studentPhone", "array-contains", String(phoneParams))
      .get();

    const lesson = lessonSnapshot.docs.map((doc) => doc.data());

    res.json({ success: true, student: student.data(), lesson });
  } catch (error) {
    res.status(500).send(error);
  }
};

export const addStudent = async (req, res) => {
  const { phone, name, email } = req.body;
  const token = crypto.randomBytes(32).toString("hex");
  const verificationLink = `${process.env.FRONTEND_URL}/verify-account?token=${token}`;
  const codeExp = new Date(Date.now() + 600000);
  try {
    const emailSnapshot = await db
      .collection("users")
      .where("email", "==", email)
      .limit(1)
      .get();

    if (!emailSnapshot.empty) {
      return res.json({
        success: false,
        message: "This email address already exists",
      });
    }
    const phoneSnapshot = await db
      .collection("users")
      .where("phone", "==", phone)
      .limit(1)
      .get();

    if (!phoneSnapshot.empty) {
      return res.json({
        success: false,
        message: "This phone number already exists",
      });
    }

    const saveInfo = await db.collection("users").doc(phone).set({
      phone,
      name,
      email,
      role: "student",
      createdAt: Date.now(),
      token,
      codeExp,
      isVerify: false,
    });

    if (saveInfo) {
      await transporter.sendMail({
        ...mailOptions,
        to: email,
        subject: "Register for a student account",
        text: `You have been registered by Instructor`,
        html: `You have been registered for login information by the instructor. Here is your information
    follow the link below to complete registration ${verificationLink}`,
      });
    }

    res.json({ success: true, message: "Student added successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const editStudent = async (req, res) => {
  const phoneParams = req.params.phone;
  const { name, email, address } = req.body;
  try {
    await db.collection("users").doc(phoneParams).update({
      name,
      email,
      address,
      updateAt: Date.now(),
    });

    res.json({ success: true, message: "Student update successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getAllLessons = async (req, res) => {
  try {
    const snapshot = await db.collection("lessons").get();
    const lessons = snapshot.docs.map((doc) => doc.data());

    res.json({ success: true, lessons });
  } catch (error) {
    res.status(500).send(error);
  }
};

export const assignLesson = async (req, res) => {
  const { studentPhone, title, description } = req.body;
  try {
    const existsLesson = await db
      .collection("lessons")
      .where("title", "==", title)
      .limit(1)
      .get();

    if (!existsLesson.empty) {
      return res.json({
        success: false,
        message: "This lesson already exists",
      });
    }

    const newLesson = {
      studentPhone,
      title,
      description,
      status: "assigned",
      isAcive: true,
      createdAt: Date.now(),
    };

    await db.collection("lessons").add(newLesson);

    res.json({ success: true, message: "Lesson assigned", lesson: newLesson });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const deleteStudent = async (req, res) => {
  const phoneParams = req.params.phone;

  try {
    await db.collection("users").doc(phoneParams).delete();

    res.json({ success: true, message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const deleteLesson = async (req, res) => {
  const title = req.query.title;

  try {
    const snapshot = await db
      .collection("lessons")
      .where("title", "==", title)
      .limit(1)
      .get();

    if (snapshot.empty) {
      return res.json({
        success: false,
        message: `Lesson with title "${title}" not found.`,
      });
    }

    const lessonRef = snapshot.docs[0].ref;

    await lessonRef.delete();

    res.json({ success: true, message: "Lesson deleted successfully" });
  } catch (error) {
    console.error("Error deleting lesson:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};
