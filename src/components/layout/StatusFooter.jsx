export default function StatusFooter() {
  return (
    <div className="card status">
      <span>Status</span>

      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        <div className="status-dot"></div>
        <span>Online</span>
      </div>
    </div>
  );
}