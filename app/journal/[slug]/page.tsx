import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ImageSlot } from "../../components/ImageSlot";
import { ARCHIVO } from "../../components/tokens";
import { POSTS, getPost } from "../../data/journal";

/**
 * The canvas switches between its index and its article view in place, off a
 * `#post/<slug>` hash. Here that is a route, so each article is its own URL and
 * prerenders at build time.
 */
export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(
  props: PageProps<"/journal/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) return { title: "Entry not found — [Company Name]" };
  return {
    title: `${post.title} — [Company Name]`,
    description: post.excerpt,
  };
}

const META: React.CSSProperties = {
  fontSize: "11px",
  letterSpacing: ".14em",
  textTransform: "uppercase",
  color: "#8a8890",
  fontWeight: 500,
};

export default async function JournalPostPage(
  props: PageProps<"/journal/[slug]">,
) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <article
        style={{ padding: "clamp(40px, 6vw, 80px) clamp(24px, 6vw, 90px) 0" }}
      >
        <div style={{ maxWidth: "780px", margin: "0 auto" }}>
          <Link
            href="/journal"
            className="nx-back"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "clamp(34px, 4vw, 56px)",
              fontSize: "12px",
              letterSpacing: ".16em",
              textTransform: "uppercase",
              fontWeight: 600,
              color: "#55545a",
            }}
          >
            ← All journal entries
          </Link>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "16px",
              marginBottom: "24px",
            }}
          >
            <span
              style={{
                fontSize: "11px",
                letterSpacing: ".18em",
                textTransform: "uppercase",
                color: "#f26722",
                fontWeight: 600,
              }}
            >
              {post.category}
            </span>
            <span style={META}>{post.date}</span>
            <span style={META}>{post.readTime}</span>
          </div>
          <h1
            style={{
              margin: 0,
              fontFamily: ARCHIVO,
              fontWeight: 500,
              fontSize: "clamp(32px, 4.6vw, 62px)",
              lineHeight: 1.02,
              letterSpacing: "-.034em",
              textWrap: "balance",
            }}
          >
            {post.title}
          </h1>
          <p
            style={{
              margin: "clamp(24px, 3vw, 36px) 0 0",
              fontFamily: ARCHIVO,
              fontWeight: 300,
              fontSize: "clamp(19px, 1.8vw, 25px)",
              lineHeight: 1.45,
              letterSpacing: "-.018em",
              color: "#43464b",
              textWrap: "pretty",
            }}
          >
            {post.excerpt}
          </p>
          <p
            style={{
              margin: "30px 0 0",
              paddingTop: "22px",
              borderTop: "1px solid rgba(23,22,26,.12)",
              fontSize: "12px",
              letterSpacing: ".14em",
              textTransform: "uppercase",
              color: "#6f6e75",
              fontWeight: 500,
            }}
          >
            {post.author}
          </p>
        </div>
      </article>

      <div style={{ padding: "clamp(40px, 5vw, 70px) clamp(24px, 6vw, 90px) 0" }}>
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            position: "relative",
            overflow: "hidden",
            aspectRatio: "16 / 9",
            background: "#e6e3df",
          }}
        >
          <ImageSlot id={`jr-hero-${post.slug}`} placeholder={post.slotHint} />
        </div>
      </div>

      <div
        style={{
          padding:
            "clamp(48px, 6vw, 84px) clamp(24px, 6vw, 90px) clamp(70px, 9vw, 120px)",
        }}
      >
        <div
          style={{
            maxWidth: "680px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "26px",
          }}
        >
          {post.blocks.map((block, i) => {
            if (block.t === "h") {
              return (
                <h2
                  key={i}
                  style={{
                    margin: "22px 0 0",
                    fontFamily: ARCHIVO,
                    fontWeight: 500,
                    fontSize: "clamp(23px, 2.2vw, 30px)",
                    lineHeight: 1.14,
                    letterSpacing: "-.026em",
                  }}
                >
                  {block.text}
                </h2>
              );
            }
            if (block.t === "q") {
              return (
                <blockquote
                  key={i}
                  style={{
                    margin: "18px 0",
                    padding: "26px 0 26px 30px",
                    borderLeft: "2px solid #f26722",
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      fontFamily: ARCHIVO,
                      fontWeight: 300,
                      fontSize: "clamp(21px, 2vw, 28px)",
                      lineHeight: 1.32,
                      letterSpacing: "-.02em",
                      color: "#17161a",
                      textWrap: "pretty",
                    }}
                  >
                    {block.text}
                  </p>
                </blockquote>
              );
            }
            if (block.t === "l") {
              return (
                <ul
                  key={i}
                  style={{
                    margin: 0,
                    padding: 0,
                    listStyle: "none",
                    display: "grid",
                    gap: "12px",
                  }}
                >
                  {(block.items ?? []).map((item) => (
                    <li
                      key={item}
                      style={{
                        position: "relative",
                        paddingLeft: "22px",
                        fontSize: "clamp(16px, 1.25vw, 18px)",
                        lineHeight: 1.65,
                        color: "#33333a",
                      }}
                    >
                      <span
                        style={{ position: "absolute", left: 0, color: "#f26722" }}
                      >
                        ·
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              );
            }
            return (
              <p
                key={i}
                style={{
                  margin: 0,
                  fontSize: "clamp(17px, 1.3vw, 19px)",
                  lineHeight: 1.72,
                  color: "#33333a",
                  textWrap: "pretty",
                }}
              >
                {block.text}
              </p>
            );
          })}
        </div>
      </div>

      <section
        style={{
          background: "#17161a",
          color: "#fff",
          padding: "clamp(70px, 9vw, 130px) clamp(24px, 6vw, 90px)",
        }}
      >
        <div style={{ maxWidth: "1320px", margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "24px",
              paddingBottom: "30px",
              borderBottom: "1px solid rgba(255,255,255,.18)",
            }}
          >
            <h2
              style={{
                margin: 0,
                fontFamily: ARCHIVO,
                fontWeight: 500,
                fontSize: "clamp(24px, 2.8vw, 38px)",
                letterSpacing: "-.028em",
                color: "#fff",
              }}
            >
              Keep reading
            </h2>
            <Link
              href="/journal"
              style={{
                fontSize: "12px",
                letterSpacing: ".16em",
                textTransform: "uppercase",
                fontWeight: 600,
                color: "#f79420",
              }}
            >
              All entries
            </Link>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
              gap: "clamp(26px, 3vw, 48px)",
              marginTop: "clamp(34px, 4vw, 54px)",
            }}
          >
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/journal/${item.slug}`}
                style={{ display: "block", color: "#fff" }}
              >
                <span
                  style={{
                    fontSize: "11px",
                    letterSpacing: ".18em",
                    textTransform: "uppercase",
                    color: "#f79420",
                    fontWeight: 600,
                  }}
                >
                  {item.category}
                </span>
                <h3
                  style={{
                    margin: "14px 0 10px",
                    fontFamily: ARCHIVO,
                    fontWeight: 500,
                    fontSize: "clamp(19px, 1.7vw, 23px)",
                    lineHeight: 1.16,
                    letterSpacing: "-.022em",
                    color: "#fff",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: "15px",
                    lineHeight: 1.65,
                    color: "rgba(255,255,255,.58)",
                  }}
                >
                  {item.readTime}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
