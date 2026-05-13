import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
  encodeProfileCookie,
  getAppUrl,
  getLinkedInConfig,
  LinkedInProfile,
  normalizeLinkedInProfile
} from "@/lib/linkedin";

type TokenResponse = {
  access_token?: string;
  expires_in?: number;
  scope?: string;
  token_type?: string;
  id_token?: string;
  error?: string;
  error_description?: string;
};

export async function GET(request: NextRequest) {
  const appUrl = getAppUrl();
  const callbackUrl = new URL(request.url);
  const code = callbackUrl.searchParams.get("code");
  const state = callbackUrl.searchParams.get("state");
  const error = callbackUrl.searchParams.get("error");

  if (error) {
    return NextResponse.redirect(new URL(`/?error=${encodeURIComponent(error)}`, appUrl));
  }

  const cookieStore = await cookies();
  const savedState = cookieStore.get("linkedin_oauth_state")?.value;

  if (!code || !state || !savedState || state !== savedState) {
    return NextResponse.redirect(new URL("/?error=invalid-linkedin-state", appUrl));
  }

  const config = getLinkedInConfig();

  if (!config.clientId || !config.clientSecret) {
    return NextResponse.redirect(new URL("/?error=missing-linkedin-config", appUrl));
  }

  const redirectUri = new URL("/api/linkedin/callback", appUrl).toString();
  const tokenBody = new URLSearchParams({
    grant_type: "authorization_code",
    code,
    client_id: config.clientId,
    client_secret: config.clientSecret,
    redirect_uri: redirectUri
  });

  const tokenResponse = await fetch("https://www.linkedin.com/oauth/v2/accessToken", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: tokenBody
  });

  const tokenJson = (await tokenResponse.json()) as TokenResponse;

  if (!tokenResponse.ok || !tokenJson.access_token) {
    const message = tokenJson.error_description || tokenJson.error || "linkedin-token-error";
    return NextResponse.redirect(new URL(`/?error=${encodeURIComponent(message)}`, appUrl));
  }

  const profileResponse = await fetch("https://api.linkedin.com/v2/userinfo", {
    headers: {
      Authorization: `Bearer ${tokenJson.access_token}`
    },
    cache: "no-store"
  });

  if (!profileResponse.ok) {
    return NextResponse.redirect(new URL("/?error=linkedin-profile-error", appUrl));
  }

  const profileJson = (await profileResponse.json()) as LinkedInProfile;
  const profile = normalizeLinkedInProfile(profileJson);
  const response = NextResponse.redirect(new URL("/?connected=linkedin", appUrl));

  response.cookies.set("linkedin_profile", encodeProfileCookie(profile), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60,
    path: "/"
  });
  response.cookies.delete("linkedin_oauth_state");

  return response;
}
