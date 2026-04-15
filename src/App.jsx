import "./assets/styles.css";

import Dashboard from "./components/layout/Dashboard";
import UserGateway from "./components/UserGateway/UserGateway";

function App() {
  const year = new Date().getFullYear();

  return (
    <div>
      <h1>React Day 1 Task</h1>

      {/* JSX dynamic year */}
      <h2>Current Year: {year}</h2>

      <Dashboard />
      <UserGateway />
    </div>
  );
}

export default App;