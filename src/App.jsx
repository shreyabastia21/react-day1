import "./assets/style.css";
import Sidebar from "./components/layout/Sidebar";
import MainContent from "./components/layout/MainContent";
import StatusFooter from "./components/layout/StatusFooter";
import UserGateway from "./components/UserGateway/UserGateway";

function App() {
  return (
    <div className="app-container">

      {/* Sidebar */}
      <Sidebar />

      {/* Main */}
      <div className="main-container">

        {/* Header */}
       <div className="header">
  <h2>Dashboard</h2>

  <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
    <span style={{ color: "#64748b" }}>
      {new Date().getFullYear()}
    </span>
    <div
      style={{
        width: "35px",
        height: "35px",
        borderRadius: "50%",
        background: "#6366f1",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: "bold",
      }}
    >
      A
    </div>
  </div>
</div>

        {/* Centered Content */}
        <div className="content-wrapper">
          <div className="content">

            <MainContent />
            <StatusFooter />
            <UserGateway />

          </div>
        </div>

      </div>
    </div>
  );
}

export default App;