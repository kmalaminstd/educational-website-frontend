import { useContext, useEffect } from "react";
import { ProgressBar, Badge, Button } from "react-bootstrap";
import { FaPlay, FaCheckCircle, FaLock } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { CourseContext } from "../../contexts/Courses.context";


export default function EnrolledCourseDetailsDash() {
  const {userEnrolledCourseDetails, courseModules} = useContext(CourseContext)
  const {course_id} = useParams()
  const navigate = useNavigate()
  
  useEffect(() => {
    if(course_id){
      userEnrolledCourseDetails(course_id)
    }
  },[course_id])
  
  // console.log(courseModules)
  
  return (
    <div className="ecdd-wrapper">

      {/* HEADER */}
      <div className="ecdd-header">
        <div>
          <h4>React Mastery Bootcamp</h4>
          <p>Build real-world React applications step by step</p>
        </div>

        <Badge bg="success" className="ecdd-badge">Enrolled</Badge>
      </div>

      {/* PROGRESS */}
      <div className="ecdd-progress">
        <small>Course Progress</small>
        <ProgressBar now={45} label="45%" />
      </div>

      {/* MODULES */}
      <div className="ecdd-modules">
        <h6 className="mb-3">Course Content</h6>

        
        {/* MODULE */}
        
        {
          courseModules?.map((module, i) => (
            <div className="ecdd-module" key={i}>
              <div className="ecdd-module-title">
                Module 1: { module.title }
              </div>
              
              {
                module?.videos?.map( (video, j)=> (
                  <div className="ecdd-lesson active" key={j}>
                    <FaCheckCircle />
                    <span> { video.title }  </span>
                    <Button size="sm" variant="outline-primary" onClick={()=>navigate(`/dashboard/learn/${course_id}/${video.id}?module=${module.id}`)}>Watch</Button>
                  </div>
                ) )
              }
              
             
    
             
            </div>
          ))
        }
        

        
      </div>

    </div>
  );
}
