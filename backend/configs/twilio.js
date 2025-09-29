import twilio from "twilio";
import dotenv from "dotenv";
dotenv.config();

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;

const client = new twilio(accountSid, authToken);

export const sendSms = async (phoneNumber, otp) => {
  try {
    const message = await client.messages.create({
      from: process.env.TWILIO_PHONE_NUMBER,

      to: phoneNumber,

      body: ` Your OTP Code to Login class-manage with phone number is ${otp}`,
    });

    console.log(` SID: ${message.sid}`);
  } catch (error) {
    console.error("Loi khi gui tin nhan:", error);
  }
};
