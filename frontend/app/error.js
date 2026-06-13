"use client";

export default function Error({ error, reset }) {
  return (
    <main className="section-shell">
      <div className="container-shell" style={{ maxWidth: "42rem" }}>
        <section
          style={{
            borderRadius: "16px",
            background: "#ffffff",
            border: "1px solid rgba(44, 62, 80, 0.12)",
            padding: "24px"
          }}
        >
          <p className="eyebrow">Something went wrong</p>
          <h1 style={{ marginTop: "8px", fontSize: "2rem", color: "#2c3e50" }}>Unable to load this page</h1>
          <p style={{ color: "#6b7a89", lineHeight: 1.6 }}>
            {error?.message || "An unexpected error occurred while rendering the experience."}
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: "10px",
              border: 0,
              borderRadius: "12px",
              background: "#e67e22",
              color: "#fff",
              fontWeight: 600,
              minHeight: "44px",
              padding: "0 16px"
            }}
          >
            Try again
          </button>
        </section>
      </div>
    </main>
  );
}

