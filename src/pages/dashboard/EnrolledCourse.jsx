import { useContext } from "react";
import { Card, Row, Col, ProgressBar, Button } from "react-bootstrap";
import { FaPlayCircle } from "react-icons/fa";
import { CourseContext } from "../../contexts/Courses.context";
import { AuthContext } from "../../contexts/Auth.context";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function EnrolledCourse() {
  
  const { userEnrolledCourseList, enrolledCourse } = useContext(CourseContext)
  const {user} = useContext(AuthContext)
  const navigate = useNavigate()
  
  useEffect(() => {
    if(user){
      userEnrolledCourseList()
    }
  },[user])
  
  // console.log(enrolledCourse)
  
  // const enrolledCourses = [
  //   {
  //     id: 1,
  //     title: "Mastering React for Beginners",
  //     image: "https://via.placeholder.com/400x220.png?text=React+Course",
  //     progress: 70,
  //     nextClass: "Component Lifecycle Deep Dive",
  //   },
  //   {
  //     id: 2,
  //     title: "Full Stack Web Development Bootcamp",
  //     image: "https://via.placeholder.com/400x220.png?text=Full+Stack+Course",
  //     progress: 45,
  //     nextClass: "Node.js Routing & API",
  //   },
  //   {
  //     id: 3,
  //     title: "UI/UX Design with Figma",
  //     image: "https://via.placeholder.com/400x220.png?text=Figma+Design",
  //     progress: 90,
  //     nextClass: "Prototype Animations",
  //   },
  // ];

  return (
    <div className="dashboard-enrolled">
      <h3 className="fw-bold mb-4">My Enrolled Courses</h3>

      {enrolledCourse.length === 0 ? (
        <p className="text-muted text-center py-5">
          You haven’t enrolled in any courses yet.
        </p>
      ) : (
        <Row className="g-4">
          {enrolledCourse.map((course) => (
            <Col key={course.id} xs={12} md={6} lg={4}>
              <Card className="course-card shadow-sm border-0">
                <div className="course-img-wrapper">
                  <Card.Img variant="top" src="https://plus.unsplash.com/premium_photo-1669530958591-15cbad83785b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1015" className="course-img" />
                </div>

                <Card.Body>
                  <Card.Title className="fw-semibold mb-2">
                    {course.course_name}
                  </Card.Title>
            
                  <div className="d-flex justify-content-between align-items-center">
                    <small className="text-muted">
                      {course.progress >= 100 ? "Completed" : "In Progress"}
                    </small>
                    <Button variant="primary" size="sm" onClick={()=>navigate(`/dashboard/my-course-details/${course.course_id}`)} >
                      <FaPlayCircle className="me-1" /> Continue
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
}
