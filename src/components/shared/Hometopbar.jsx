import { useContext } from 'react';
import { Navbar, Nav, Container, Button, Dropdown, Image } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import "../../css/hometab.css"
import { AuthContext } from '../../contexts/Auth.context';



const HomeTopNav = () => {

  const { user, userInfo, userLogout, setUserloged } = useContext(AuthContext)
  
  const navigate = useNavigate()

  // console.log(user);
  const logout = () => {
    userLogout()
    setUserloged(prev => prev + 1)
    navigate('/')
  }

  return (
    <Navbar expand="lg" sticky="top" className="home-navbar px-4 py-3">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold text-dark">
          EduLearn
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbar-nav" className="border-0" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link as={Link} to="/" className="nav-link-custom">Home</Nav.Link>
            <Nav.Link as={Link} to="/courses" className="nav-link-custom">Courses</Nav.Link>
            <Nav.Link as={Link} to="/about" className="nav-link-custom">About</Nav.Link>
            <Nav.Link as={Link} to="/contact" className="nav-link-custom">Contact</Nav.Link>

            {!user ? (
              <Button as={Link} to="/login" variant="primary" className="ms-3 btn-custom">
                Login
              </Button>
            ) : (
              <Dropdown align="end" className="ms-3">
                <Dropdown.Toggle variant="light" className="d-flex align-items-center dropdown-custom">
                  <Image 
                    src={userInfo?.result?.image_link ?? "../images/profile.png"} 
                    roundedCircle 
                    width={35} 
                    height={35} 
                    className="me-2"
                  />
                  <span className="fw-semibold">{user?.name}</span>
                </Dropdown.Toggle>

                <Dropdown.Menu className="dropdown-menu-custom">
                  <Dropdown.Item as={Link} to="/dashboard">Dashboard</Dropdown.Item>
                  <Dropdown.Divider />
                    <Dropdown.Item as={Link} onClick={logout}>Logout</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default HomeTopNav;
