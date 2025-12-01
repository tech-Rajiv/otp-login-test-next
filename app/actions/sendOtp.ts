"use server";

import { Resend } from "resend";
import Redis from "ioredis";
import crypto from "crypto";

const redis = new Redis(process.env.REDDIS_URL!);
const resend = new Resend(process.env.RESEND_API_KEY!);

// Generate a random OTP
const generateOtp = (): string => {
  return Math.floor(1000 + Math.random() * 9000).toString();
};

const sendEmail = async (reciverEmail: string, message: string) => {
  try {
    const res = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "itulvl13@gmail.com",
      subject: "testing api",
      html: message,
    });
    console.log(res, "done");
    return { success: true, msg: "email send" };
  } catch (error) {
    console.log("error");
    return { success: false, msg: "failed to email send" };
  }
};

export const sendOtp = async (email: string) => {
  const otp = generateOtp();
  // const hash = crypto.createHash("sha256").update(otp).digest("hex");
  // console.log("generated otp: ", otp, " hash: ", hash);
  const storedOtp = await redis.setex(`otp:${email}`, 300, otp); // Store OTP hash in Redis with 5mint exp
  console.log("storedOtp in reddis: ", storedOtp);

  // try {
  //   const res = await resend.emails.send({
  //     from: "onboarding@resend.dev",
  //     to: "itulvl13@gmail.com",
  //     subject: "testing api",
  //     html: `testing otp is ${otp} from rajiv`,
  //   });
  //   console.log(res, "done");
  //   return { success: true, msg: "email send" };
  // } catch (error) {
  //   console.log("error");
  //   return { success: false, msg: "failed to email send" };
  // }
};

export const magicLink = async (email: string) => {
  console.log("clicked");
  const token = "xyzxyz";
  const url = `http://localhost:3000/api/magic-link?token=${token}`;
  const message = `your login link is ${url}`;
  const sentEmail = await sendEmail("lol", message);
  if (sentEmail?.success) {
    return { success: true, msg: "maglink sent" };
  }
  return { success: false, msg: "failed to send a magic link" };
};
