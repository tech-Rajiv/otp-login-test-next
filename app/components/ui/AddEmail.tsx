"use client";
import React, { useRef, useState } from "react";
import { MuiOtpInput } from "mui-one-time-password-input";
import z from "zod";
import { setErrorMap } from "zod/v3";
import { sendOtp } from "@/app/actions/sendOtp";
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
    verifyOtp(finalOtp.toString()).then((res) => {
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
      setError("invalid email");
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
  return (
    <div>
      {!email?.emailSent ? (
        <div className="emal flex flex-col gap-3">
          <input
            type="email"
            className="p-2 rounded-md border"
            placeholder="email"
            value={email?.email}
            onChange={(e) => {
              setEmail((prev) => ({ ...prev, email: e.target.value })),
                setError("");
            }}
          />
          <button
            onClick={emailSend}
            className=" outline bg-black text-white p-2 rounded"
          >
            Send Otp
          </button>
        </div>
      ) : (
        <div className="wrap max-w-80 flex flex-col items-start gap-5">
          <button className="back" onClick={backBtn}>
            Back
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
            resend after {timer}
            {showResend && (
              <button onClick={resendOtp} className="text-blue-500 ">
                Resend
              </button>
            )}
          </p>
        </div>
      )}
      {error && (
        <p className="text-sm text-red-500  p-2 rounded bg-red-50 mt-2">
          {error}
        </p>
      )}
    </div>
  );
}

export default AddEmail;
