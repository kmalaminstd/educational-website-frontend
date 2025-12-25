
import { Card, Button, Badge, Nav } from 'react-bootstrap';
import "../css/coursecard.css"
import { Link, useNavigate } from 'react-router-dom';

const CourseCard = ({ course }) => {
  
  const navigate = useNavigate()
  
  return (
    <Card className="course-card h-100 shadow-sm">
      {/* Course Image */}
      <Card.Img 
        variant="top" 
        src={course.image || 'https://plus.unsplash.com/premium_photo-1669530958591-15cbad83785b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1015'} 
        alt={course.title} 
        className="course-img"
      />

      <Card.Body className="d-flex flex-column">
        <Card.Title>{course.title}</Card.Title>
        <Card.Text className="flex-grow-1">
          {course.description.slice(0, 200)}...
        </Card.Text>

        <div className="d-flex justify-content-between align-items-center mt-3">
          <Badge bg="success" className="fs-6">{"$ " + course.price}</Badge>
          <div className="d-flex gap-2">
            <Link className="btn bg-success text-white" to={`/course-details/${course.id}`} variant="primary">Details</Link>
            <Button variant="primary" onClick={()=>navigate(`/payment/${course.id}`)} >Enroll Now</Button>
          </div>

        </div>
      </Card.Body>
    </Card>
  );
};

export default CourseCard;
