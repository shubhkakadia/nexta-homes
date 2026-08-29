"use client";

import { useState } from "react";

import { ARCHIVO } from "../components/tokens";

/**
 * The enquiry form, exactly as the Contact canvas draws it.
 *
 * Submitting swaps the form for the acknowledgement panel and goes no further:
 * the canvas has no backend either, so this is the point where a real endpoint
 * gets wired in.
 */
const FIELDS = [
  { name: "name", label: "Name", type: "text", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone", type: "tel" },
  { name: "suburb", label: "Suburb", type: "text" },
] as const;

const SELECTS = [
  {
    name: "type",
    label: "Project type",
    options: [
      "New custom home",
      "Knock-down rebuild",
      "Renovation / extension",
      "Not sure yet",
    ],
  },
  {
    name: "budget",
    label: "Budget range",
    options: [
      "Under $600k",
      "$600k – $900k",
      "$900k – $1.5m",
      "$1.5m +",
      "Still working it out",
    ],
  },
  {
    name: "timing",
    label: "Ideal start",
    options: [
      "Within 3 months",
      "3 – 6 months",
      "6 – 12 months",
      "Beyond 12 months",
    ],
  },
  {
    name: "plans",
    label: "Do you have plans?",
    options: [
      "Not yet",
      "Concept sketches",
      "Working drawings",
      "Approved and ready",
    ],
  },
] as const;

const LABEL: React.CSSProperties = {
  fontSize: "11px",
  letterSpacing: ".18em",
  textTransform: "uppercase",
  color: "rgba(255,255,255,.5)",
  fontWeight: 600,
};

const FIELD: React.CSSProperties = {
  padding: "14px 0",
  background: "transparent",
  border: 0,
  borderBottom: "1px solid rgba(255,255,255,.22)",
  color: "#fff",
  fontSize: "16px",
  outline: "none",
  transition: "border-color 300ms",
};

const ROW: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

export function EnquiryForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div
        style={{
          padding: "clamp(34px, 4vw, 54px)",
          border: "1px solid rgba(255,255,255,.2)",
        }}
      >
        <p
          style={{
            margin: "0 0 16px",
            fontFamily: ARCHIVO,
            fontWeight: 500,
            fontSize: "clamp(24px, 2.4vw, 34px)",
            lineHeight: 1.1,
            letterSpacing: "-.025em",
            color: "#fff",
          }}
        >
          Thanks — it&apos;s with us.
        </p>
        <p
          style={{
            margin: "0 0 28px",
            fontSize: "16px",
            lineHeight: 1.7,
            color: "rgba(255,255,255,.62)",
          }}
        >
          We&apos;ll be in touch shortly. If it&apos;s urgent, call us
          directly on [08 0000 0000].
        </p>
        <button
          type="button"
          className="nx-ghost"
          data-ripple="1"
          data-ripple-ink="#f79420"
          onClick={() => setSent(false)}
          style={{
            padding: "15px 30px",
            background: "transparent",
            border: "1px solid rgba(255,255,255,.28)",
            borderRadius: "2px",
            color: "#fff",
            fontSize: "12px",
            letterSpacing: ".18em",
            textTransform: "uppercase",
            fontWeight: 600,
            cursor: "pointer",
            transition: "border-color 320ms, color 320ms",
          }}
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
        gap: "22px",
      }}
    >
      {FIELDS.map((field) => (
        <label key={field.name} style={ROW}>
          <span style={LABEL}>{field.label}</span>
          <input
            className="nx-field"
            name={field.name}
            type={field.type}
            required={"required" in field ? field.required : undefined}
            style={FIELD}
          />
        </label>
      ))}

      {SELECTS.map((select) => (
        <label key={select.name} style={ROW}>
          <span style={LABEL}>{select.label}</span>
          <select className="nx-field" name={select.name} style={FIELD}>
            {select.options.map((option) => (
              <option key={option} value={option} style={{ color: "#17161a" }}>
                {option}
              </option>
            ))}
          </select>
        </label>
      ))}

      <label style={{ ...ROW, gridColumn: "1 / -1" }}>
        <span style={LABEL}>Tell us about your build</span>
        <textarea
          className="nx-field"
          name="brief"
          rows={4}
          style={{ ...FIELD, resize: "vertical" }}
        />
      </label>

      <div
        style={{
          gridColumn: "1 / -1",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "22px",
          marginTop: "10px",
        }}
      >
        <button
          type="submit"
          className="nx-primary"
          data-ripple="1"
          data-ripple-color="#fff"
          data-ripple-ink="#17161a"
          style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "17px 34px",
            background: "#f26722",
            border: "1px solid #f26722",
            borderRadius: "2px",
            color: "#fff",
            fontSize: "12px",
            letterSpacing: ".18em",
            textTransform: "uppercase",
            fontWeight: 600,
            cursor: "pointer",
            transition: "background 320ms, transform 320ms, color 320ms",
          }}
        >
          Send enquiry
        </button>
        <p
          style={{
            margin: 0,
            fontSize: "13px",
            lineHeight: 1.6,
            color: "rgba(255,255,255,.42)",
          }}
        >
          We don&apos;t share your details, and we won&apos;t add you to a
          mailing list.
        </p>
      </div>
    </form>
  );
}
