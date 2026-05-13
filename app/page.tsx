import { cookies } from "next/headers";
import ResumeBuilder from "@/components/ResumeBuilder";
import { decodeProfileCookie } from "@/lib/linkedin";

type PageProps = {
  searchParams?: Promise<{
    connected?: string;
    error?: string;
  }>;
};

export default async function Home({ searchParams }: PageProps) {
  const cookieStore = await cookies();
  const profile = decodeProfileCookie(cookieStore.get("linkedin_profile")?.value);
  const params = await searchParams;

  return (
    <main className="app-shell">
      <section className="topbar" aria-label="LinkedIn connection">
        <div>
          <p className="eyebrow">LinkedIn Resume Builder</p>
          <h1>Create a resume from your LinkedIn profile</h1>
        </div>

        <div className="connection-actions">
          {profile ? (
            <form action="/api/linkedin/logout" method="post">
              <button className="secondary-button" type="submit">
                Disconnect
              </button>
            </form>
          ) : (
            <a className="primary-button" href="/api/linkedin/login">
              Connect LinkedIn
            </a>
          )}
        </div>
      </section>

      {params?.error ? (
        <div className="notice error" role="alert">
          LinkedIn could not connect: {decodeURIComponent(params.error)}
        </div>
      ) : null}

      {params?.connected ? (
        <div className="notice success" role="status">
          LinkedIn profile connected. Your resume header has been filled in.
        </div>
      ) : null}

      <ResumeBuilder profile={profile} />
    </main>
  );
}
