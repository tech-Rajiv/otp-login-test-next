"use server";
import { cookies } from "next/headers";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);

// Generate a random OTP
const generateOtp = (): string => {
  return Math.floor(1000 + Math.random() * 9000).toString();
};

export const sendOtp = async (email: string) => {
  const otp = generateOtp();
  // Store OTP TEMPORARILY in cookie (or DB / Redis)
  (await cookies()).set("pending-otp", otp, { maxAge: 60 * 5 });
  (await cookies()).set("pending-email", email, { maxAge: 60 * 5 });
  try {
    const res = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "itulvl13@gmail.com",
      subject: "testing api",
      html: `testing otp is ${otp} from rajiv`,
    });
    console.log(res, "done");
    return { success: true, msg: "email send" };
  } catch (error) {
    console.log("error");
    return { success: false, msg: "failed to email send" };
  }
};
