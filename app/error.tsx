"use client";

/**
 * Route-level error UI. Never render stack traces or env details.
 */
export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      style={{
        minHeight: "70vh",
        display: "grid",
        placeContent: "center",
        gap: "1rem",
        padding: "2rem 1.4rem",
        textAlign: "center",
      }}
    >
      <p style={{ letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.7 }}>
        Something went wrong
      </p>
      <h1 style={{ margin: 0, fontSize: "clamp(1.6rem, 4vw, 2.4rem)" }}>
        This page could not be loaded.
      </h1>
      <p style={{ maxWidth: "28rem", marginInline: "auto", opacity: 0.85 }}>
        Please try again. If the problem continues, contact info@endlesslygreene.com.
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
    </main>
  );
}
