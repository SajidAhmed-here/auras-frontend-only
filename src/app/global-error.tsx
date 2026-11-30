"use client";

/** Last-resort error page, used if the root layout itself fails (for example, the CMS API is unreachable). */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", background: "#f6f2ea", color: "#17131f", margin: 0 }}>
        <main style={{ maxWidth: 640, margin: "0 auto", padding: "96px 24px" }}>
          <h1 style={{ fontSize: 40, lineHeight: 1.1, margin: 0 }}>The website is temporarily unavailable.</h1>
          <p style={{ fontSize: 18, marginTop: 20 }}>Please try again in a few minutes.</p>
          <button
            type="button"
            onClick={reset}
            style={{ marginTop: 28, padding: "12px 24px", borderRadius: 999, border: 0, background: "#17131f", color: "#f6f2ea", fontSize: 16, cursor: "pointer" }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
