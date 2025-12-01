import { NextResponse } from "next/server";

export const GET = (req) => {
  const { searchParams } = new URL(req.url);

  const token = searchParams.get("token");

  console.log("magic token:", token);

  return NextResponse.json({ msg: "token got", token });
};
