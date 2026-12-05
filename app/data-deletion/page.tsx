import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Delete your data | Gianni Peysack",
  description: "How to delete the data my Instagram automations stored about you.",
  alternates: { canonical: "https://giancarlopeysack.com/data-deletion" },
};

// Data deletion instructions URL for the dm-flows Meta app.
export default function DataDeletionPage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-16 text-base leading-relaxed">
      <h1 className="mb-8 text-3xl font-semibold">Delete your data</h1>
      <p className="mb-4">
        To delete everything my Instagram automations stored about you (user id, username, follow status,
        email, and all related events):
      </p>
      <ol className="mb-4 list-decimal space-y-2 pl-6">
        <li>Send a direct message to @giancarlo_peysack on Instagram with the word <strong>DELETE</strong>, or</li>
        <li>Email gc.peysack@gmail.com from any address with your Instagram username and the subject &quot;Delete my data&quot;.</li>
      </ol>
      <p>I delete your data within 30 days and confirm when it is done.</p>
    </main>
  );
}
