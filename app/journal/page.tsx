import type { Metadata } from "next";

import { JournalIndex } from "./JournalIndex";
import { CtaSplit } from "../components/CtaSplit";
import { ARCHIVO } from "../components/tokens";

export const metadata: Metadata = {
  title: "Journal — [Company Name]",
  description:
    "What we have learned building in Adelaide — costs, materials, council, and the decisions that matter more than people expect.",
};

export default function JournalPage() {
  return (
    <div style={{ position: "relative", width: "100%" }}>
      <section
        style={{
          padding:
            "clamp(56px, 9vw, 130px) clamp(24px, 6vw, 90px) clamp(34px, 4vw, 54px)",
        }}
      >
        <div style={{ maxWidth: "1320px", margin: "0 auto" }}>
          <p
            style={{
              margin: "0 0 26px",
              fontSize: "11px",
              letterSpacing: ".3em",
              textTransform: "uppercase",
              color: "#f26722",
              fontWeight: 600,
            }}
          >
            Journal
          </p>
          <h1
            style={{
              margin: 0,
              maxWidth: "20ch",
              fontFamily: ARCHIVO,
              fontWeight: 500,
              fontSize: "clamp(38px, 6vw, 88px)",
              lineHeight: 0.98,
              letterSpacing: "-.035em",
              textWrap: "balance",
            }}
          >
            Notes from the site office.
          </h1>
          <p
            style={{
              margin: "clamp(26px, 3vw, 40px) 0 0",
              maxWidth: "56ch",
              fontSize: "clamp(16px, 1.3vw, 19px)",
              lineHeight: 1.7,
              color: "#55545a",
              textWrap: "pretty",
            }}
          >
            What we&apos;ve learned building in Adelaide — costs, materials,
            council, and the decisions that matter more than people expect.
          </p>
        </div>
      </section>

      <JournalIndex />

      <CtaSplit
        title="Have a question we haven't written about?"
        primary={{ href: "/contact#enquiry", label: "Ask us directly" }}
      />
    </div>
  );
}
