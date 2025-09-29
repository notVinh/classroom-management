import jwt from "jsonwebtoken";

export const generateToken = async (res, userId, role) => {
  const token = jwt.sign({ userId, role }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });

  res.cookie("jwt", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV !== "production",
    sameSite: process.env.NODE_ENV !== "production" ? "none" : "lax",
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });
};

export const authToken = async () => {
  const token = cookieStore.get("jwt");

  if (token) {
    try {
      const decoded = jwt.verify(token.value, process.env.JWT_SECRET);

      return { message: "Authorized", user: decoded };
    } catch (err) {
      console.log(err);

      return { message: "Invalid or expired token" };
    }
  } else {
    return { message: "Unauthorized" };
  }
};

export const deleteToken = async (res) => {
  res.cookie("jwt", "", {
    httpOnly: true,
    expires: new Date(0),
  });
};
