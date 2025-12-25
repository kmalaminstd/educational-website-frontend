import { useState } from "react";
import { Container } from 'react-bootstrap';
import DashSidebar from "../../components/shared/DashSidebar";
import DashTopbar from "../../components/shared/DashTopbar";
import { Outlet } from "react-router-dom";
import "../../css/dashboard/dashlayout.css"

export default function DashLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false)

  return (
    <div className="dashboard-layout d-flex">
      {/* Sidebar */}
      <DashSidebar sidebarOpen={sidebarOpen} closeSidebar={closeSidebar} />

      {/* Main Content */}
      <div className="main-content flex-grow-1">
        {/* Topbar */}
        <DashTopbar toggleSidebar={toggleSidebar} />
        {/* Main dashboard content */}
        <Container fluid className="p-4 mainDashContent">
          <Outlet />
        </Container>
      </div>
    </div>
  );
}
