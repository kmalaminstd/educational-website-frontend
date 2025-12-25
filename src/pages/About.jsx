import "../css/about.css"
import { Container, Row, Col, Card, Image } from 'react-bootstrap';

const teamMembers = [
  { name: "John Doe", role: "Founder & CEO", avatar: "https://via.placeholder.com/150" },
  { name: "Jane Smith", role: "Lead Instructor", avatar: "https://via.placeholder.com/150" },
  { name: "Emily Johnson", role: "Course Designer", avatar: "https://via.placeholder.com/150" },
];

const AboutPage = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="about-hero text-white text-center d-flex align-items-center justify-content-center">
        <Container>
          <h1 className="display-4 fw-bold mb-3">About EduLearn</h1>
          <p className="lead mb-0">Empowering learners worldwide with expert-led courses and practical skills.</p>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="py-5">
        <Container>
          <Row className="align-items-center mb-5">
            <Col md={6}>
              <h2>Our Mission</h2>
              <p>
                To provide high-quality online education that empowers learners to achieve their personal and professional goals.
              </p>
            </Col>
            <Col md={6}>
              <h2>Our Vision</h2>
              <p>
                To become the world’s most trusted platform for practical, career-oriented learning.
              </p>
            </Col>
          </Row>

          {/* What Makes Us Different */}
          <Row className="text-center mb-5">
            <Col md={4}>
              <Card className="shadow-sm border-0 p-3 mb-4 mb-md-0">
                <Card.Body>
                  <h5>Expert Instructors</h5>
                  <p>Learn from industry professionals with years of real-world experience.</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="shadow-sm border-0 p-3 mb-4 mb-md-0">
                <Card.Body>
                  <h5>Hands-On Projects</h5>
                  <p>Practice your skills with interactive exercises and real projects.</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="shadow-sm border-0 p-3">
                <Card.Body>
                  <h5>Flexible Learning</h5>
                  <p>Learn at your own pace anytime, anywhere with lifetime access to courses.</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Team / Founders Section */}
          <h2 className="text-center mb-4">Meet Our Team</h2>
          <Row className="justify-content-center">
            {teamMembers.map((member, idx) => (
              <Col md={3} sm={6} key={idx} className="mb-4 text-center">
                <Image src="https://images.unsplash.com/photo-1530268729831-4b0b9e170218?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870" className="mb-3 shadow-sm w-100" />
                <h5>{member.name}</h5>
                <p className="text-muted">{member.role}</p>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default AboutPage;
