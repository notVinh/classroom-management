import { db } from "../configs/firebase.js";
import { sendSms } from "../configs/twilio.js";
import { verifyPassword } from "../utils/bcryptPassord.js";
import { deleteToken, generateToken } from "../utils/jwt.js";

export const loginPhone = async (req, res) => {
  const { phone } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000);
  const otpExp = new Date(Date.now() + 2 * 60 * 1000);
  try {
    const snapshot = await db
      .collection("users")
      .where("phone", "==", phone)
      .limit(1)
      .get();

    if (snapshot.empty) {
      throw new Error("User not found");
    }

    const userDoc = snapshot.docs[0];
    await db.collection("users").doc(userDoc.id).update({
      otp,
      otpExp,
      updatedAt: Date.now(),
    });
    await sendSms(phone, otp);

    res.json({
      success: true,
      message: "Already sent OTP to your phone number",
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    const snapshot = await db
      .collection("users")
      .where("username", "==", username)
      .limit(1)
      .get();

    if (snapshot.empty) {
      return res.json({ success: false, message: "User not found" });
    }
    const userDoc = snapshot.docs[0];
    const userExists = userDoc.data();

    const verifiedPassword = await verifyPassword(
      password,
      userExists.password
    );

    if (!verifiedPassword) {
      return res.json({ success: false, message: "Password not correct" });
    }

    if (userExists.role === "instructor") {
      await generateToken(res, userExists.id, "instructor");
    } else {
      await generateToken(res, userExists.id, "student");
    }

    res.json({
      success: true,
      message: "Login successfully",
      user: {
        name: userExists.name,
        email: userExists.email,
        phone: userExists.phone,
        role: userExists.role,
        address: userExists.address,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const loginEmail = async (req, res) => {
  const { email } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000);
  const otpExp = new Date(Date.now() + 2 * 60 * 1000);
  try {
    await transporter.sendMail({
      ...mailOptions,
      to: email,
      subject: "Account Verification",
      text: `Your OTP is ${otp}`,
      html: `Your OTP is <strong>${otp} and expires in 2 minutes </strong>`,
    });

    const snapshot = await db
      .collection("users")
      .where("email", "==", email)
      .limit(1)
      .get();

    if (snapshot.empty) {
      throw new Error("User not found");
    }

    const userDoc = snapshot.docs[0];
    await db.collection("users").doc(userDoc.id).update({
      otp,
      otpExp,
      updatedAt: Date.now(),
    });

    res.json({ success: true, message: "Already sent OTP to your email" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const validateOTPPhone = async (req, res) => {
  const { phone, otp } = req.body;

  try {
    const snapshot = await db
      .collection("users")
      .where("phone", "==", phone)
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

export const logout = async (req, res) => {
  try {
    await deleteToken(res);
    res.json({ success: true, message: "Logout successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
