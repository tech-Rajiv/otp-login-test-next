"use server";
import { cookies } from "next/headers";

export const verifyOtp = async (enteredOtp: string) => {
  const savedOtp = (await cookies()).get("pending-otp")?.value;
  if (!savedOtp) {
    return { success: false, msg: "Otp expired request new one." };
  }
  if (enteredOtp === savedOtp) {
    return { success: true, msg: "Otp verified successfully." };
  } else {
    return { success: false, msg: "Invalid Otp entered." };
  }
};
