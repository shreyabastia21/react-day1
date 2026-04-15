import Sidebar from "./Sidebar";
import MainContent from "./MainContent";
import StatusFooter from "./StatusFooter";

export default function Dashboard() {
  return (
    <div className="dashboard">
      <Sidebar />
      <MainContent />
      <StatusFooter />
    </div>
  );
}