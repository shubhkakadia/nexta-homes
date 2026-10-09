export function SiteFooter() {
  return (
    <footer
      style={{
        background: "#0d0d0f",
        color: "rgba(255,255,255,.5)",
        padding: "clamp(44px, 5vw, 70px) clamp(24px, 6vw, 90px)",
      }}
    >
      <div
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "24px",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo-placeholder.svg"
          alt="[Company Name]"
          style={{
            height: "34px",
            width: "auto",
            filter: "brightness(0) invert(1)",
            opacity: 0.82,
          }}
        />
        <p
          style={{
            margin: 0,
            fontSize: "12px",
            letterSpacing: ".12em",
            textTransform: "uppercase",
          }}
        >
          © 2026 [Company Name] &nbsp;·&nbsp; Adelaide, SA &nbsp;·&nbsp; Builder
          licence [number]
        </p>
      </div>
      <div
        style={{
          maxWidth: "1320px",
          margin: "20px auto 0",
          textAlign: "center",
        }}
      >
        <a
          href="https://shubhkakadia.com/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: "rgba(255,255,255,.6)",
            fontSize: "13px",
            letterSpacing: ".08em",
            textTransform: "uppercase",
            textDecoration: "none",
          }}
        >
          Developed by <span style={{ color: "#f26722" }}>Shubh Kakadia</span>
        </a>
      </div>
    </footer>
  );
}
