import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getAppUrl, getLinkedInConfig } from "@/lib/linkedin";

export async function GET() {
  const config = getLinkedInConfig();

  if (!config.clientId) {
    return NextResponse.redirect(new URL("/?error=missing-linkedin-client-id", getAppUrl()));
  }

  const state = crypto.randomUUID();
  const redirectUri = new URL("/api/linkedin/callback", getAppUrl()).toString();
  const authorizationUrl = new URL("https://www.linkedin.com/oauth/v2/authorization");

  authorizationUrl.searchParams.set("response_type", "code");
  authorizationUrl.searchParams.set("client_id", config.clientId);
  authorizationUrl.searchParams.set("redirect_uri", redirectUri);
  authorizationUrl.searchParams.set("state", state);
  authorizationUrl.searchParams.set("scope", "openid profile email");

  const cookieStore = await cookies();
  cookieStore.set("linkedin_oauth_state", state, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 10 * 60,
    path: "/"
  });

  return NextResponse.redirect(authorizationUrl);
}
