export type LinkedInProfile = {
  sub?: string;
  name?: string;
  given_name?: string;
  family_name?: string;
  picture?: string;
  email?: string;
  email_verified?: boolean;
  locale?: string;
};

export type ResumeProfile = {
  id: string;
  name: string;
  firstName: string;
  lastName: string;
  email: string;
  picture: string;
  headline: string;
};

export function getAppUrl() {
  return process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
}

export function getLinkedInConfig() {
  return {
    clientId: process.env.LINKEDIN_CLIENT_ID || "",
    clientSecret: process.env.LINKEDIN_CLIENT_SECRET || ""
  };
}

export function normalizeLinkedInProfile(profile: LinkedInProfile): ResumeProfile {
  const firstName = profile.given_name || "";
  const lastName = profile.family_name || "";
  const fallbackName = [firstName, lastName].filter(Boolean).join(" ");

  return {
    id: profile.sub || "",
    name: profile.name || fallbackName || "LinkedIn Member",
    firstName,
    lastName,
    email: profile.email || "",
    picture: profile.picture || "",
    headline: "Professional profile imported from LinkedIn"
  };
}

export function encodeProfileCookie(profile: ResumeProfile) {
  return Buffer.from(JSON.stringify(profile), "utf8").toString("base64url");
}

export function decodeProfileCookie(value?: string): ResumeProfile | null {
  if (!value) {
    return null;
  }

  try {
    return JSON.parse(Buffer.from(value, "base64url").toString("utf8")) as ResumeProfile;
  } catch {
    return null;
  }
}
