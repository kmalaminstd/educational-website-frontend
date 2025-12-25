import { useNavigate, useParams } from 'react-router-dom';
import '../css/coursedetails.css'
import { Container, Row, Col, Button, Accordion, Card, Badge, Image } from 'react-bootstrap';
import { useContext } from 'react';
import { CourseContext } from '../contexts/Courses.context';
import { useEffect } from 'react';

// Sample course data
// const sampleCourse = {
//   title: "Fullstack Web Development",
//   shortDesc: "Learn frontend and backend development from scratch.",
//   image: "https://via.placeholder.com/800x300",
//   price: "$99",
//   description: "This course covers everything from HTML, CSS, JavaScript, React, Node.js, Express, MongoDB and deployment strategies. By the end of this course, you will be able to build fullstack applications professionally.",
//   prerequisites: ["Basic HTML & CSS", "Basic JavaScript knowledge"],
//   targetAudience: ["Beginners in web development", "Students aiming for fullstack roles"],
//   instructor: {
//     name: "John Doe",
//     avatar: "https://via.placeholder.com/100",
//     bio: "Senior Fullstack Developer with 10+ years of experience teaching web development."
//   },
//   modules: [
//     {
//       title: "Module 1: Introduction",
//       lessons: [
//         { title: "Course Overview", duration: "5:30" },
//         { title: "Setup Development Environment", duration: "12:20" },
//       ]
//     },
//     {
//       title: "Module 2: Frontend Development",
//       lessons: [
//         { title: "HTML Basics", duration: "15:00" },
//         { title: "CSS & Flexbox", duration: "20:00" },
//         { title: "React Basics", duration: "25:00" },
//       ]
//     },
//     {
//       title: "Module 3: Backend Development",
//       lessons: [
//         { title: "Node.js & Express", duration: "30:00" },
//         { title: "MongoDB Basics", duration: "25:00" },
//         { title: "Connecting Frontend & Backend", duration: "35:00" },
//       ]
//     }
//   ]
// };

const CourseDetails = () => {
  const {setCourseInfoById, getCourseIdFromDetails} = useContext(CourseContext)
  
  const {id} = useParams()
  
  useEffect(()=>{
    setCourseInfoById(id)
  },[setCourseInfoById])

  const navigate = useNavigate()

  return (
    <Container className="my-5">
      
      {/* Course Hero */}
      <Row className="align-items-center mb-5">
        <Col md={8}>
          <h1 className="fw-bold">{getCourseIdFromDetails?.title}</h1>
          {/* <p className="lead">{getCourseIdFromDetails.shortDesc}</p>*/}
          <Badge bg="success" className="fs-5 me-3">{"$ " + getCourseIdFromDetails?.price}</Badge>
          <Button onClick={()=>navigate('/payment')} variant="primary" size="lg">Enroll Now</Button>
        </Col>
        <Col md={4}>
          <Image src={ getCourseIdFromDetails?.image || "https://plus.unsplash.com/premium_photo-1669530958591-15cbad83785b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1015"} rounded className="w-100 shadow-sm" />
        </Col>
      </Row>

      {/* Course Description */}
      <Row className="mb-5">
        <Col md={12}>
          <h3>Course Overview</h3>
          <p>{getCourseIdFromDetails?.description}</p>
          <Row>
            <Col md={6}>
              <h5>Prerequisites</h5>
              <ul>
                {getCourseIdFromDetails?.prerequisites?.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </Col>
            <Col md={6}>
              <h5>Target Audience</h5>
              <ul>
                {getCourseIdFromDetails?.targetAudience?.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </Col>
          </Row>
        </Col>
      </Row>

      {/* Modules Section */}
      <Row className="mb-5">
        <Col md={12}>
          <h3>Course Modules</h3>
          <Accordion defaultActiveKey="0" flush>
            {getCourseIdFromDetails?.modules?.map((module, idx) => (
              <Accordion.Item eventKey={idx.toString()} key={idx}>
                <Accordion.Header>{module.title}</Accordion.Header>
                <Accordion.Body>
                  {module?.videos.map((lesson, lidx) => (
                    <div key={lidx} className="d-flex justify-content-between py-2 border-bottom">
                      <span>{lesson.title}</span>
                      <span>{lesson.duration}</span>
                    </div>
                  ))}
                </Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>
        </Col>
      </Row>

      {/* Instructor Section */}
      <Row className="mb-5 align-items-center">
        <Col md={2}>
          <Image src="images/profile.png" roundedCircle className="w-100 shadow-sm" />
        </Col>
        <Col md={10}>
          <h5>Instructor: {getCourseIdFromDetails?.instructor_name}</h5>
          {/* <p>{getCourseIdFromDetails?.instructor?.bio}</p>*/}
        </Col>
      </Row>

    </Container>
  );
};

export default CourseDetails;
