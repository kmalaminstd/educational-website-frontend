import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import "../css/homepage.css"
import CourseCard from '../components/CourseCard';
import { useContext } from 'react';
import { CourseContext } from '../contexts/Courses.context';

// Sample courses (replace with API data)
const courses = [
  { id: 1, title: 'React for Beginners', price: '$49', description: 'Learn React from scratch with hands-on projects.' },
  { id: 2, title: 'Node.js Essentials', price: '$59', description: 'Build backend applications using Node.js and Express.' },
  { id: 3, title: 'Fullstack Web Development', price: '$99', description: 'Complete web development course from frontend to backend.' },
];

const HomePage = () => {
  
  const { allCourses } = useContext(CourseContext)
  
  return (
    <div>

      {/* Hero Section */}
      <section className="hero-home text-white text-center d-flex align-items-center justify-content-center">
        <Container>
          <h1 className="display-4 fw-bold mb-3">Learn New Skills Online</h1>
          <p className="lead mb-4">Master programming, design, and more with our expert-led courses.</p>
          <Button href="#courses" variant="primary" size="lg">Explore Courses</Button>
        </Container>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-5 bg-light">
        <Container>
          <h2 className="text-center mb-5">Our Popular Courses</h2>
          <Row>

            {allCourses.map((course, i) => (
                <Col md="4" key={i}>
                    <CourseCard course={course} />
                </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* About / Feature Section */}
      <section className="py-5" style={{ background: "linear-gradient(135deg, #f0f4f8, #ffffff)" }}>
        <Container>
          <Row className="align-items-center">
            {/* Text Content */}
            <Col md={6} className="mb-4 mb-md-0">
              <div
                className="p-4 rounded-4 shadow-lg"
                style={{
                  background: "rgba(255, 255, 255, 0.8)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <h2 className="fw-bold mb-3" style={{ color: "#265367" }}>
                  Why Choose <span style={{ color: "#8f653b" }}>EduLearn?</span>
                </h2>
                <p className="mb-4" style={{ fontSize: "1.05rem", color: "#333" }}>
                  EduLearn offers expert-led courses, flexible learning schedules, and interactive projects.
                  Join thousands of learners and start your journey to mastering new skills today.
                </p>
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <i className="bi bi-check-circle-fill me-2" style={{ color: "#265367" }}></i>
                    Expert instructors
                  </li>
                  <li className="mb-2">
                    <i className="bi bi-check-circle-fill me-2" style={{ color: "#265367" }}></i>
                    Hands-on projects
                  </li>
                  <li className="mb-2">
                    <i className="bi bi-check-circle-fill me-2" style={{ color: "#265367" }}></i>
                    Lifetime access to courses
                  </li>
                  <li className="mb-2">
                    <i className="bi bi-check-circle-fill me-2" style={{ color: "#265367" }}></i>
                    Flexible learning
                  </li>
                </ul>
              </div>
            </Col>
      
            {/* Image */}
            <Col md={6}>
              <div
                className="rounded-4 overflow-hidden shadow-lg"
                style={{
                  background: "#fff",
                  transform: "scale(1)",
                  transition: "transform 0.3s",
                }}
              >
                <img
                  src="https://plus.unsplash.com/premium_photo-1665990294519-7f1b5b8bcfc2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=869"
                  alt="About"
                  className="img-fluid w-100"
                  style={{
                    transition: "transform 0.3s",
                  }}
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>


      {/* Optional Testimonials Section */}
      <section className="py-5 bg-primary text-white">
        <Container>
          <h2 className="text-center mb-5">What Our Students Say</h2>
          <Row>
            <Col md={4} className="mb-4">
              <Card className="h-100 border-0 bg-light text-dark shadow-sm">
                <Card.Body>
                  <Card.Text>"This platform helped me get my first job in tech. Highly recommended!"</Card.Text>
                  <Card.Subtitle className="mt-3 fw-bold">- Jane Doe</Card.Subtitle>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="h-100 border-0 bg-light text-dark shadow-sm">
                <Card.Body>
                  <Card.Text>"Amazing courses and great instructors. Learned so much in a short time."</Card.Text>
                  <Card.Subtitle className="mt-3 fw-bold">- John Smith</Card.Subtitle>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="h-100 border-0 bg-light text-dark shadow-sm">
                <Card.Body>
                  <Card.Text>"The projects and exercises are very practical. Loved it!"</Card.Text>
                  <Card.Subtitle className="mt-3 fw-bold">- Emily Johnson</Card.Subtitle>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
      
      <section className="py-5" style={{ background: "#f7f9fc" }}>
        <Container>
          <Row className="justify-content-center text-center">
            <Col md={8}>
              <h2 className="fw-bold mb-3" style={{ color: "#265367" }}>
                Stay Updated with EduLearn
              </h2>
              <p className="mb-4">
                Subscribe to our newsletter and never miss new courses, tips, and exclusive offers.
              </p>
              <form className="d-flex justify-content-center">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="form-control rounded-start"
                  style={{ maxWidth: "300px" }}
                />
                <button
                  type="submit"
                  className="btn btn-primary rounded-end"
                  style={{ backgroundColor: "#8f653b", border: "none" }}
                >
                  Subscribe
                </button>
              </form>
            </Col>
          </Row>
        </Container>
      </section>

      

    </div>
  );
};

export default HomePage;
