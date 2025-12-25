import { Card, Row, Col, ProgressBar } from "react-bootstrap";
import { FaBookOpen, FaCheckCircle, FaClock, FaPlayCircle } from "react-icons/fa";
import "../../css/dashboard/dashhome.css"
import { useContext } from "react";
import { AuthContext } from "../../contexts/Auth.context";
import { useEffect } from "react";

export default function DashboardHome() {

  const {userInfo, user, getUserInfo, paymentOverview} = useContext(AuthContext)
  
  useEffect(() => {
    if(user.id){
      getUserInfo(user.id)
    }
  },[user.id])

  const stats = [
    { title: "Enrolled Courses", value: userInfo?.enrolled_course || 0, icon: <FaBookOpen />, color: "#0d6efd" },
    { title: "Completed Courses", value: 0, icon: <FaCheckCircle />, color: "#198754" },
    { title: "Ongoing Courses", value: 0, icon: <FaPlayCircle />, color: "#ffc107" },
    { title: "Upcoming Classes", value: 0, icon: <FaClock />, color: "#6f42c1" },
  ];
  
  // console.log(userInfo)

  return (
    <div className="dashboard-home">
      <h3 className="mb-4 fw-bold">Welcome Back, {user?.name ?? 'Mr.'} 👋</h3>

      {/* Stats Cards */}
      <Row className="g-4 mb-5">
        {stats.map((item, index) => (
          <Col key={index} xs={12} sm={6} lg={3}>
            <Card className="stat-card shadow-sm border-0">
              <Card.Body className="d-flex align-items-center">
                <div
                  className="icon-wrapper me-3 d-flex justify-content-center align-items-center"
                  style={{ backgroundColor: item.color }}
                >
                  {item.icon}
                </div>
                <div>
                  <h6 className="text-muted mb-1">{item.title}</h6>
                  <h4 className="fw-bold mb-0">{item.value || 0}</h4>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Progress Overview */}
      <Card className="shadow-sm border-0 p-4">
        <h5 className="fw-semibold mb-3">Overall Course Progress</h5>
        <ProgressBar
          now={1}
          label="1% Complete"
          className="mb-3"
          style={{ height: "1.2rem" }}
        />
        <p className="text-muted small mb-0">
          Keep up the great work! You’re close to completing all your ongoing courses.
        </p>
      </Card>
    </div>
  );
}
