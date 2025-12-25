import { useContext } from "react";
import { Dropdown, Image, Navbar, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/Auth.context";

export default function DashTopbar({ toggleSidebar }) {

  const {user, userInfo, userLogout, setUserloged} = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogoutUser = () => {
    userLogout()
    setUserloged(prev => prev + 1)
    navigate('/')
  }

  return (
    <Navbar
      bg="light"
      expand="lg"
      className="shadow-sm px-3 d-flex align-items-center justify-content-between"
    >
      {/* Sidebar toggle button for mobile */}
      <Button
        variant="outline-primary"
        className="d-lg-none me-2"
        onClick={toggleSidebar}
      >
        ☰
      </Button>

      {/* You can place a logo or title here if you want */}
      <div className="fw-bold fs-5 d-none d-lg-block">Student Dashboard</div>

      {/* User Dropdown always visible */}
      <div className="d-flex align-items-center ms-auto">
        <Dropdown align="end">
          <Dropdown.Toggle
            variant="light"
            className="d-flex align-items-center border-0"
            id="dropdown-user"
          >
            <Image
              src={userInfo?.result?.profile_image || "../images/profile.png"}
              roundedCircle
              width={35}
              height={35}
              className="me-2"
            />
            <span className="fw-semibold">{user.name}</span>
          </Dropdown.Toggle>

          <Dropdown.Menu>
            <Dropdown.Item as={Link} to="/dashboard/profile">
              Profile
            </Dropdown.Item>
            <Dropdown.Item onClick={handleLogoutUser}>
              Logout
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </div>
    </Navbar>
  );
}
