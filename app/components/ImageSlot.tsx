/**
 * The design canvas left five <image-slot> placeholders for photography that
 * has not been supplied yet. This renders them as labelled boxes that fill
 * their container, so dropping in real images later means swapping this one
 * component for an <img> / next/image.
 */
export function ImageSlot({
  id,
  placeholder,
}: {
  id: string;
  placeholder: string;
}) {
  return (
    <div
      id={id}
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        background:
          "repeating-linear-gradient(135deg, #e6e3df 0 14px, #e1ded9 14px 28px)",
        border: "1px dashed rgba(23,22,26,.18)",
        color: "#8b8990",
        fontSize: "12px",
        letterSpacing: ".14em",
        textTransform: "uppercase",
        fontWeight: 600,
        textAlign: "center",
        textWrap: "balance",
      }}
    >
      {placeholder}
    </div>
  );
}
