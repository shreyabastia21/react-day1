function AdminPanel() {
  return (
    <div className="admin">
      🔐 Admin Panel Access
      <br />
      <small>Full system control enabled</small>
    </div>
  );
}

export default function UserGateway() {
  const user = {
    name: "Alex",
    role: "admin",
    status: "active",
  };

  if (user.status === "suspended") {
    return <div className="warning">⚠️ Contact Support</div>;
  }

  return (
    <div className="user-card">
      <h2>Welcome, {user.name}</h2>
      {user.role === "admin" && <AdminPanel />}
    </div>
  );
}