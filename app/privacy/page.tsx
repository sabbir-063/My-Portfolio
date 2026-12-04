export const metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for the personal rclone app of Mohammad Sabbir Musfique.",
  alternates: { canonical: "/privacy" },
};

const EMAIL = "sabbir.musfique01@gmail.com";

export default function PrivacyPage() {
  return (
    <main className="relative z-10 min-h-screen px-6 md:px-16 lg:px-24 pt-36 pb-28">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-bold text-on-surface tracking-tight font-headline">
          Privacy <span className="text-primary text-glow">Policy</span>
        </h1>
        <p className="text-on-surface-variant mt-2 text-sm font-body">rclone (personal use)</p>
        <div className="w-16 h-0.5 bg-gradient-to-r from-primary to-transparent rounded-full mt-3 mb-8" />

        <div className="glass-panel rounded-2xl p-6 md:p-8 space-y-4 text-sm text-on-surface-variant font-body leading-relaxed">
          <p>
            This app is used only by its owner to copy their own video files between their computers
            and their own Google Drive.
          </p>
          <p>It does not collect, store, sell or share any data with anyone else.</p>
          <p>
            Access can be removed at any time from the{" "}
            <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
              Google Account permissions page
            </a>
            .
          </p>
          <p>
            Contact:{" "}
            <a href={`mailto:${EMAIL}`} className="text-primary hover:underline">{EMAIL}</a>
          </p>
        </div>
      </div>
    </main>
  );
}
