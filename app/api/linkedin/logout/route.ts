import { NextResponse } from "next/server";
import { getAppUrl } from "@/lib/linkedin";

export async function POST() {
  const response = NextResponse.redirect(new URL("/", getAppUrl()));

  response.cookies.delete("linkedin_profile");
  response.cookies.delete("linkedin_oauth_state");

  return response;
}
