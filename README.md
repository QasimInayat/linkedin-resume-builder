# LinkedIn Resume Builder

This is a Next.js app that connects to LinkedIn with OAuth/OpenID Connect, imports the profile fields LinkedIn makes available, and uses them to prefill a resume builder.

## What LinkedIn Can Import

The public LinkedIn sign-in flow can import identity data such as:

- Name
- Email
- Profile photo
- LinkedIn member ID

Experience, education, skills, posts, and company data usually require additional LinkedIn API products and app review approval. This project keeps those resume sections editable so you can still produce a complete resume after the LinkedIn profile header is imported.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a LinkedIn developer app at the LinkedIn Developer portal.

3. Enable **Sign In with LinkedIn using OpenID Connect** for the app.

4. Add this authorized redirect URL in LinkedIn:

   ```text
   http://localhost:3000/api/linkedin/callback
   ```

5. Copy `.env.example` to `.env.local` and fill in your values:

   ```bash
   LINKEDIN_CLIENT_ID=your-linkedin-client-id
   LINKEDIN_CLIENT_SECRET=your-linkedin-client-secret
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

6. Start the app:

   ```bash
   npm run dev
   ```

7. Open `http://localhost:3000` and choose **Connect LinkedIn**.

## Project Structure

- `app/api/linkedin/login/route.ts` starts the LinkedIn OAuth flow.
- `app/api/linkedin/callback/route.ts` exchanges the authorization code and imports the profile.
- `app/api/linkedin/logout/route.ts` clears the imported profile.
- `components/ResumeBuilder.tsx` renders the editable resume builder and preview.
- `lib/linkedin.ts` contains LinkedIn config, profile normalization, and cookie helpers.
