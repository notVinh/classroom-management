import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "dangquangvinh166@gmail.com",
    pass: "dfcvzkqlkzoltcjq",
  },
});

export const mailOptions = {
  from: "classroom-management<admin@gmail.com>",
};
