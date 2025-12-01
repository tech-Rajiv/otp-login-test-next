"use server";
import { red } from "@mui/material/colors";
import Redis from "ioredis";
import { cookies } from "next/headers";

const redis = new Redis(process.env.REDDIS_URL!);

export const verifyOtp = async (email: string, enteredOtp: string) => {
  const savedOtp = await redis.get(`otp:${email}`);
  console.log("savedOtp : ", savedOtp);
  if (!savedOtp) {
    return { success: false, msg: "Otp expired request new one." };
  }
  if (enteredOtp === savedOtp) {
    return { success: true, msg: "Otp verified successfully." };
  } else {
    return { success: false, msg: "Invalid Otp entered." };
  }
};
