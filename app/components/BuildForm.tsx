"use client";

import { useState } from "react";
import { ARCHIVO } from "./tokens";

const fieldLabel: React.CSSProperties = {
  fontSize: "11px",
  letterSpacing: ".18em",
  textTransform: "uppercase",
  color: "rgba(255,255,255,.5)",
  fontWeight: 600,
};

const labelBox: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

const field: React.CSSProperties = {
  padding: "14px 0",
  background: "transparent",
  border: 0,
  borderBottom: "1px solid rgba(255,255,255,.22)",
  color: "#fff",
  fontSize: "16px",
  outline: "none",
  transition: "border-color 300ms",
};

export function BuildForm() {
  // The canvas swapped two <sc-if> branches off this flag; the form does not
  // post anywhere yet.
  const [sent, setSent] = useState(false);

  return (
    <section
      id="build"
      style={{
        background: "#17161a",
        color: "#fff",
        padding: "clamp(90px, 12vw, 180px) clamp(24px, 6vw, 90px)",
      }}
    >
      <div
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
          gap: "clamp(44px, 6vw, 100px)",
          alignItems: "start",
        }}
      >
        <div data-reveal="1" style={{ opacity: 0 }}>
          <p
            style={{
              margin: "0 0 24px",
              fontSize: "11px",
              letterSpacing: ".3em",
              textTransform: "uppercase",
              color: "#f79420",
              fontWeight: 600,
            }}
          >
            Start Your Build
          </p>
          <h2
            style={{
              margin: 0,
              fontFamily: ARCHIVO,
              fontWeight: 500,
              fontSize: "clamp(34px, 4.6vw, 66px)",
              lineHeight: "1.02",
              letterSpacing: "-.034em",
              color: "#fff",
              textWrap: "balance",
            }}
          >
            Your future home starts here.
          </h2>
          <p
            style={{
              margin: "26px 0 0",
              maxWidth: "38ch",
              fontSize: "clamp(16px, 1.3vw, 19px)",
              lineHeight: 1.65,
              color: "rgba(255,255,255,.62)",
              fontWeight: 300,
            }}
          >
            Let&apos;s create something exceptional together.
          </p>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              marginTop: "clamp(40px, 5vw, 64px)",
              paddingTop: "34px",
              borderTop: "1px solid rgba(255,255,255,.14)",
            }}
          >
            <a
              className="nx-navlink"
              href="mailto:hello@nextahomes.com.au"
              style={{ fontSize: "15px", color: "rgba(255,255,255,.8)" }}
            >
              hello@nextahomes.com.au
            </a>
            <a
              className="nx-navlink"
              href="tel:+61800000000"
              style={{ fontSize: "15px", color: "rgba(255,255,255,.8)" }}
            >
              (08) 0000 0000
            </a>
            <p style={{ margin: 0, fontSize: "15px", color: "rgba(255,255,255,.45)" }}>
              Adelaide, South Australia
            </p>
          </div>
        </div>

        <div data-reveal="1" style={{ opacity: 0 }}>
          {sent ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "clamp(34px, 4vw, 56px)",
                border: "1px solid rgba(255,255,255,.16)",
                background: "rgba(255,255,255,.03)",
              }}
            >
              <span style={{ fontFamily: ARCHIVO, fontSize: "30px", color: "#f79420" }}>
                ✓
              </span>
              <h3
                style={{
                  margin: 0,
                  fontFamily: ARCHIVO,
                  fontWeight: 500,
                  fontSize: "26px",
                  letterSpacing: "-.02em",
                  color: "#fff",
                }}
              >
                Thanks — we&apos;ll be in touch.
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: "15px",
                  lineHeight: 1.65,
                  color: "rgba(255,255,255,.6)",
                }}
              >
                One of our builders will reply within two business days to
                arrange an initial consultation.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              style={{
                display: "grid",
                // 240px, not 200px: at 200 the tablet's single-column layout
                // gave the form three cramped fields per row and stranded the
                // fourth. This holds it to two.
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
                gap: "22px",
              }}
            >
              <label style={labelBox}>
                <span style={fieldLabel}>Name</span>
                <input
                  required
                  name="name"
                  type="text"
                  className="nx-field"
                  style={field}
                />
              </label>
              <label style={labelBox}>
                <span style={fieldLabel}>Email</span>
                <input
                  required
                  name="email"
                  type="email"
                  className="nx-field"
                  style={field}
                />
              </label>
              <label style={labelBox}>
                <span style={fieldLabel}>Suburb</span>
                <input
                  name="suburb"
                  type="text"
                  className="nx-field"
                  style={field}
                />
              </label>
              <label style={labelBox}>
                <span style={fieldLabel}>Project type</span>
                <select
                  name="type"
                  className="nx-field"
                  defaultValue="New custom home"
                  style={{ ...field, transition: undefined }}
                >
                  <option style={{ color: "#17161a" }}>New custom home</option>
                  <option style={{ color: "#17161a" }}>Knock-down rebuild</option>
                  <option style={{ color: "#17161a" }}>Major renovation</option>
                  <option style={{ color: "#17161a" }}>Not sure yet</option>
                </select>
              </label>
              <label style={{ ...labelBox, gridColumn: "1 / -1" }}>
                <span style={fieldLabel}>Tell us about your build</span>
                <textarea
                  name="brief"
                  rows={4}
                  className="nx-field"
                  style={{ ...field, resize: "vertical" }}
                />
              </label>
              <div
                style={{
                  gridColumn: "1 / -1",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "16px",
                  marginTop: "10px",
                }}
              >
                <button
                  type="submit"
                  className="nx-submit"
                  data-ripple="1"
                  data-ripple-color="#17161a"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "12px",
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
                    transition: "background 320ms, transform 320ms",
                  }}
                >
                  Start Your Project
                </button>
                <a
                  className="nx-ghost"
                  data-ripple="1"
                  data-ripple-ink="#f79420"
                  href="mailto:hello@nextahomes.com.au"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "17px 34px",
                    border: "1px solid rgba(255,255,255,.28)",
                    borderRadius: "2px",
                    color: "#fff",
                    fontSize: "12px",
                    letterSpacing: ".18em",
                    textTransform: "uppercase",
                    fontWeight: 600,
                    transition: "border-color 320ms, color 320ms",
                  }}
                >
                  Contact Nexta Homes
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
