function AdminPanel() {
  return (
    <div className="admin">
      <p>Admin Panel Access</p>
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
    <div className="normal">
      <h2>Welcome, {user.name}</h2>

      {user.role === "admin" && <AdminPanel />}
    </div>
  );
}