export default function CheckLine({ text, dim }: { text: string; dim?: boolean }) {
  return (
    <div className="flex items-start gap-3" style={{ marginBottom: 10 }}>
      <span style={{ color: dim ? "var(--color-subtle)" : "var(--color-brand)", fontSize: 12, marginTop: 1, flexShrink: 0 }}>
        {dim ? "—" : "✓"}
      </span>
      <span style={{ color: dim ? "var(--color-subtle)" : "var(--color-ink)", fontSize: 14, lineHeight: 1.5 }}>{text}</span>
    </div>
  );
}