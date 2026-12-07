"use client";

/**
 * Root error boundary. Must include html/body. No stack or secret leakage.
 */
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en-US">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeContent: "center",
          gap: "1rem",
          padding: "2rem 1.4rem",
          textAlign: "center",
          background: "#07110d",
          color: "#f4f1ea",
          fontFamily:
            "ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif",
        }}
      >
        <p style={{ letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.7 }}>
          Something went wrong
        </p>
        <h1 style={{ margin: 0, fontSize: "clamp(1.6rem, 4vw, 2.4rem)" }}>
          EndlesslyGreene could not load.
        </h1>
        <p style={{ maxWidth: "28rem", marginInline: "auto", opacity: 0.85 }}>
          Please refresh the page. If this keeps happening, email
          info@endlesslygreene.com.
        </p>
        <p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              appearance: "none",
              border: "1px solid color-mix(in srgb, #f4f1ea 35%, transparent)",
              background: "transparent",
              color: "inherit",
              padding: "0.7rem 1.2rem",
              cursor: "pointer",
              font: "inherit",
            }}
          >
            Try again
          </button>
        </p>
      </body>
    </html>
  );
}
