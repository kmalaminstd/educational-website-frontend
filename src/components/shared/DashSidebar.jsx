import { Nav, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function DashSidebar({ sidebarOpen, closeSidebar }) {
  return (
    <aside
      className={`sidebar bg-dark text-white d-flex flex-column p-3 ${
        sidebarOpen ? "active" : ""
      }`}
    >
      {/* Header with close button (visible on mobile only) */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0">EduLearn</h3>
        <Button
          variant="outline-light"
          size="sm"
          className="d-lg-none"
          onClick={()=>closeSidebar()}
        >
          ✕
        </Button>
      </div>

      <Nav className="flex-column">
        <Nav.Link as={Link} to="/" className="text-white mb-2">
          Homepage
        </Nav.Link>
        <Nav.Link as={Link} to="/dashboard" className="text-white mb-2">
          Dashboard
        </Nav.Link>
        <Nav.Link as={Link} to="/dashboard/my-courses" className="text-white mb-2">
          Enrolled Courses
        </Nav.Link>
        <Nav.Link as={Link} to="/dashboard/payment-history" className="text-white mb-2">
          Payment History
        </Nav.Link>
        <Nav.Link as={Link} to="/dashboard/profile" className="text-white mb-2">
          Profile
        </Nav.Link>
        <Nav.Link as={Link} to="/dashboard/settings" className="text-white mb-2">
          Settings
        </Nav.Link>
        <Nav.Link as={Link} to="/logout" className="text-white mt-3">
          Logout
        </Nav.Link>
      </Nav>
    </aside>
  );
}
