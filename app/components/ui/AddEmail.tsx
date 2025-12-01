"use client";
import React, { useRef, useState } from "react";
import { MuiOtpInput } from "mui-one-time-password-input";
import z from "zod";
import { setErrorMap } from "zod/v3";
import { magicLink, sendOtp } from "@/app/actions/sendOtp";
import { verify } from "crypto";
import { verifyOtp } from "@/app/actions/verifyOtp";

const emailSchema = z.email();
function AddEmail({ sendEmail }: any) {
  const [timer, setTimer] = useState(30);
  const [otpVerification, setOtpVerification] = useState({
    verificationDone: false,
    result: false,
    error: "",
  });
  const [email, setEmail] = useState({
    email: "",
    emailSent: false,
  });

  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [showResend, setShowResend] = useState(false);

  const handleChange = (newValue: any) => {
    setOtp(newValue);
  };
  const onCompleteFn = async (finalOtp: any) => {
    console.log("otp typed", finalOtp);
    verifyOtp(email?.email, finalOtp.toString()).then((res) => {
      console.log("res from verify otp", res);
      if (res.success) {
        console.log("setting verification");
        setOtpVerification({
          verificationDone: true,
          result: true,
          error,
        });
      } else {
        setOtpVerification({
          verificationDone: true,
          result: false,
          error: res.msg,
        });
        setOtp("");
      }
    });
  };

  const emailSend = async () => {
    const verify = z.safeParse(emailSchema, email?.email);
    if (!verify.success) {
      setError("Invalid email");
      return;
    }
    setEmail((prev) => ({ ...prev, emailSent: true }));
    //call backend
    const res = await sendOtp(email?.email);
    console.log("res: from calling server", res);
    startLoopTimer();
    console.log("sending to email ", email?.email);
  };

  const countDownRef = useRef<NodeJS.Timeout | null>(null);
  let maxTimer = 30;
  const startLoopTimer = () => {
    if (countDownRef.current) clearInterval(countDownRef.current);
    countDownRef.current = setInterval(() => {
      if (maxTimer > 0) {
        maxTimer--;
        setTimer(maxTimer);
      } else {
        setShowResend(true);
        clearInterval(countDownRef.current!);
      }
    }, 1000);
  };

  const resendOtp = async () => {
    const res = await sendOtp(email?.email);
    console.log("res: from calling server", res);
    setShowResend(false);
    startLoopTimer();
  };

  const backBtn = () => {
    setEmail({
      email: "",
      emailSent: false,
    });
    clearInterval(countDownRef.current!);
    setTimer(30);
  };

  const sendMagicLink = async () => {
    console.log("send magic link");
    const res = await magicLink(email?.email);
    console.log("res: ", res);
  };
  return (
    <div className="">
      {!email?.emailSent ? (
        <div className="emal flex flex-col gap-5">
          <input
            type="email"
            className="p-2 rounded-md border w-full"
            placeholder="email"
            value={email?.email}
            onChange={(e) => {
              setEmail((prev) => ({ ...prev, email: e.target.value })),
                setError("");
            }}
          />
          <div className="btns flex flex-col gap-2">
            <button
              onClick={emailSend}
              className="cursor-pointer outline bg-black text-white p-2 rounded"
            >
              Send Otp
            </button>
            <button
              onClick={sendMagicLink}
              className="cursor-pointer outline bg-gray-100 text-black p-2 rounded"
            >
              Send MagicLink
            </button>
          </div>
        </div>
      ) : (
        <div className="wrap max-w-80 flex flex-col items-start gap-5">
          <button className="back" onClick={backBtn}>
            change email
          </button>
          <p className="h-20 p-2 w-full bg-gray-50 rounded-md flex justify-center items-center">
            check your email {email?.email}
          </p>
          <div className={"otp-input"}>
            <MuiOtpInput
              value={otp}
              onChange={handleChange}
              onComplete={onCompleteFn}
            />
            {otpVerification && otpVerification.error && (
              <p className="w-full bg-red-50 p-2 rounded-md mt-2 text-center text-red-500">
                {otpVerification.error}
              </p>
            )}
            {otpVerification && otpVerification.result && (
              <p className="w-full bg-green-50 p-2 rounded-md mt-2 text-center text-green-500">
                'Otp verified successfully! redirecting...'
              </p>
            )}
          </div>
          <p className="flex gap-2">
            resend in {timer > 0 ? timer + "s" : ""}
            {showResend && (
              <button onClick={resendOtp} className="text-blue-500 ">
                Resend OTP
              </button>
            )}
          </p>
        </div>
      )}
      {error && (
        <p className="text-md text-red-500 text-center  p-2 rounded bg-red-50 mt-3">
          {error}
        </p>
      )}
    </div>
  );
}

export default AddEmail;
