import { Col, Container, Row } from "react-bootstrap";
import CourseCard from "../components/CourseCard";
import PaginationComponent from "../components/Pagination";
import { useContext } from "react";
import { CourseContext } from "../contexts/Courses.context";

export default function Courses(){
  
  const {allCourses} = useContext(CourseContext)
  
  // console.log(name)
  
  // Sample courses (replace with API data)
  // const courses = [
  //     { id: 1, title: 'React for Beginners', price: '$49', description: 'Learn React from scratch with hands-on projects.' },
  //     { id: 2, title: 'Node.js Essentials', price: '$59', description: 'Build backend applications using Node.js and Express.' },
  //     { id: 3, title: 'Fullstack Web Development', price: '$99', description: 'Complete web development course from frontend to backend.' },
  //     { id: 1, title: 'React for Beginners', price: '$49', description: 'Learn React from scratch with hands-on projects.' },
  //     { id: 2, title: 'Node.js Essentials', price: '$59', description: 'Build backend applications using Node.js and Express.' },
  //     { id: 3, title: 'Fullstack Web Development', price: '$99', description: 'Complete web development course from frontend to backend.' },
  //     { id: 1, title: 'React for Beginners', price: '$49', description: 'Learn React from scratch with hands-on projects.' },
  //     { id: 2, title: 'Node.js Essentials', price: '$59', description: 'Build backend applications using Node.js and Express.' },
  //     { id: 3, title: 'Fullstack Web Development', price: '$99', description: 'Complete web development course from frontend to backend.' },
  // ];

    return(
            <section id="courses" className="py-5 bg-light">
                <Container>
                  <Row>
        
                    {allCourses.map((course, i) => (
                        <Col md="4">
                            <CourseCard key={i} course={course} />
                        </Col>
                    ))}
                  </Row>
                </Container>

                <PaginationComponent />
            </section>
    )
}