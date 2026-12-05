import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy policy | Gianni Peysack",
  description: "How the Instagram automations on @giancarlo_peysack handle your data.",
  alternates: { canonical: "https://giancarlopeysack.com/privacy" },
};

// Plain legal page. Meta App Review links here (dm-flows Instagram app).
export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-16 text-base leading-relaxed">
      <h1 className="mb-2 text-3xl font-semibold">Privacy policy</h1>
      <p className="mb-8 opacity-70">Last updated: 5 December 2026</p>

      <h2 className="mb-3 mt-8 text-xl font-semibold">Instagram automations (dm-flows)</h2>
      <p className="mb-4">
        When you comment a keyword on one of my Instagram posts or reels, or reply to my story with a
        keyword, an automation I run on my own Instagram account (@giancarlo_peysack) replies to you and
        sends you a direct message with the link you asked for. It uses Meta&apos;s official Instagram API.
        Comments without a keyword are ignored, and I never message people who did not comment a keyword
        or write to me first.
      </p>

      <h2 className="mb-3 mt-8 text-xl font-semibold">What I store, and why</h2>
      <ul className="mb-4 list-disc space-y-2 pl-6">
        <li>Your Instagram-scoped user id and username: to send you the message you asked for and not send it twice.</li>
        <li>Whether you follow my account: only if that automation asks you to follow first, checked when you tap &quot;I followed&quot;.</li>
        <li>Your email: only if you type it in the chat when asked. I use it to send you what you asked for and occasional updates; you can unsubscribe at any time.</li>
        <li>Simple counts (commented, opened, followed, email given, link tapped) to see how each automation performs.</li>
      </ul>

      <h2 className="mb-3 mt-8 text-xl font-semibold">Sharing and storage</h2>
      <p className="mb-4">
        I do not sell this data or share it with anyone. It is stored with Supabase in the EU (Ireland)
        and kept until you ask me to delete it, or at most 24 months after your last message.
      </p>

      <h2 className="mb-3 mt-8 text-xl font-semibold">Your rights</h2>
      <p className="mb-4">
        You can ask for a copy of your data or for its deletion at any time. See{" "}
        <a className="underline" href="/data-deletion">how to delete your data</a>.
      </p>

      <h2 className="mb-3 mt-8 text-xl font-semibold">Contact</h2>
      <p>Giancarlo Peysack, gc.peysack@gmail.com</p>
    </main>
  );
}
