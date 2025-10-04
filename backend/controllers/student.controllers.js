import { mailOptions, transporter } from "../configs/email.js";
import { admin, db } from "../configs/firebase.js";
import { hashPassword } from "../utils/bcryptPassord.js";
import { generateToken } from "../utils/jwt.js";

export const getLessons = async (req, res) => {
  const { phone } = req.query;

  try {
    const snapshot = await db
      .collection("lessons")
      .where("studentPhone", "array-contains", phone)
      .get();

    if (snapshot.empty) {
      return res.json({
        success: false,
        message: "You have no lesson",
      });
    }
    const lessons = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

    res.json({ success: true, lessons });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const loginEmail = async (req, res) => {
  const { email } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000);
  const otpExp = new Date(Date.now() + 2 * 60 * 1000);
  try {
    const snapshot = await db
      .collection("users")
      .where("email", "==", email)
      .limit(1)
      .get();

    if (snapshot.empty) {
      return res.json({ success: false, message: "Email not found" });
    }
    const userDoc = snapshot.docs[0];

    await transporter.sendMail({
      ...mailOptions,
      to: email,
      subject: "Account Verification",
      text: `Your OTP is ${otp}`,
      html: `Your OTP is <strong>${otp} and expires in 2 minutes </strong>`,
    });
    await db.collection("users").doc(userDoc.id).update({
      otp,
      otpExp,
      updatedAt: Date.now(),
    });

    res.json({
      success: true,
      message: "Already sent OTP to your email",
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const validateOTP = async (req, res) => {
  const { email, otp } = req.body;

  try {
    const snapshot = await db
      .collection("users")
      .where("email", "==", email)
      .limit(1)
      .get();

    if (snapshot.empty) {
      throw new Error("User not found");
    }
    const userDoc = snapshot.docs[0];
    const data = userDoc.data();
    if (data.otp === otp) {
      if (data.role === "instructor") {
        await generateToken(res, data.id, "instructor");
      } else {
        await generateToken(res, data.id, "student");
      }
      await userDoc.ref.update({
        token: "",
        codeExp: "",
        updatedAt: new Date(),
      });
      res.json({
        success: true,
        message: "OTP correct",
        user: {
          name: data.name,
          email: data.email,
          phone: data.phone,
          role: data.role,
        },
      });
    } else {
      res.json({ success: false, message: "OTP not correct" });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const markDone = async (req, res) => {
  const { phone, lessonId } = req.body;

  try {
    const lessonRef = db.collection("lessons").doc(lessonId);
    const lessonDoc = await lessonRef.get();

    if (!lessonDoc.exists) {
      return res
        .status(404)
        .json({ success: false, message: "Lesson not found" });
    }

    const data = lessonDoc.data();
    const doneList = data.done || [];
    if (!doneList.includes(phone)) {
      await lessonRef.update(
        {
          done: admin.firestore.FieldValue.arrayUnion(phone),
          updatedAt: Date.now(),
        },
        { merge: true }
      );
      res.json({ success: true, message: "Lesson marked as done" });
    } else {
      res.json({ success: true, message: "You already done, dont need" });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const editProfile = async (req, res) => {
  const { name, email, phone, address, role } = req.body;
  try {
    await db.collection("users").doc(phone).update({
      name,
      email,
      address,
      updateAt: Date.now(),
    });

    res.json({
      success: true,
      message: "Profile update successfully",
      user: { name, email, address, phone, role },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const verifyAccount = async (req, res) => {
  const { token, username, password } = req.body;

  try {
    const snapshot = await db
      .collection("users")
      .where("token", "==", token)
      .limit(1)
      .get();

    if (snapshot.empty) {
      return res.json({ success: false, message: "Token not avaible" });
    }
    const userDoc = snapshot.docs[0];
    const data = userDoc.data();

    if (data.token && new Date(data.codeExp.toDate()).getTime() > Date.now()) {
      const hashedPassword = await hashPassword(password);
      await userDoc.ref.update({
        username: username,
        password: hashedPassword,
        isVerify: true,
        token: null,
        codeExp: null,
        updatedAt: new Date(),
      });
      res.json({ success: true, message: "Verify Account successfully!" });
    } else {
      res.json({
        success: false,
        message: "Token not avaible or code expires",
      });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
