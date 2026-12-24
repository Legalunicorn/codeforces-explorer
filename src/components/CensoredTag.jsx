// Fixed-width pill shown in place of a tag, so hiding tags never shifts columns.
export default function CensoredTag() {
  return (
    <span
      style={{
        display: "inline-block",
        width: "4rem",
        height: "1.1em",
        backgroundColor: "var(--gray-4)",
        borderRadius: "3px",
        border: "0.3px solid var(--gray-6)",
        margin: "0 2px",
        verticalAlign: "middle",
      }}
    />
  );
}
