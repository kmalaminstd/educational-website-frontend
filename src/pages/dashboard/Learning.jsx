import { useContext } from "react";
import { FaPlay, FaCheck } from "react-icons/fa";
import { CourseContext } from "../../contexts/Courses.context";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useEffect } from "react";

export default function Learning() {
  const { userEnrolledCourseDetails, courseModules, getVideo, currentVideo } = useContext(CourseContext);

  const { course_id, video_id } = useParams();
  const [ searchParams ] = useSearchParams()
  const module_id = searchParams.get('module')
  const navigate = useNavigate()
  
  // console.log(course_id, video_id, module_id)
  
  useEffect(() => {
    if(video_id && course_id){
      userEnrolledCourseDetails(course_id)
    }
  },[video_id, course_id])
  
  useEffect(() => {
    if(module_id && video_id && courseModules.length > 0){
      getVideo(courseModules, module_id, video_id)
    }
  },[module_id, video_id, courseModules])
  
  console.log(currentVideo?.url)
  
  return (
    <div className="watch-alt-wrapper container-fluid py-4">
      <div className="row g-4">
        {/* LEFT: VIDEO + DETAILS */}
        <div className="col-lg-8">
          <div className="watch-alt-video-card">
            {/* <video
              className="watch-alt-video"
              controls
              poster="https://picsum.photos/1000/500"
            >
              <source
                src={currentVideo?.url}
                type="video/mp4"
              />
            </video>*/}
            <iframe width="560" height="315" src={currentVideo?.url?.replace("watch?v=", "embed/")} title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </div>

          <div className="watch-alt-info mt-3">
            <h4>{ currentVideo?.title }</h4>
            {/* <p>
              Learn the foundations of React, component-based architecture, and
              how modern UI development works.
            </p>*/}
          </div>
        </div>

        {/* RIGHT: MODULES */}
        <div className="col-lg-4">
          <div className="watch-alt-modules-card">
            <h5 className="mb-3">Course Modules</h5>

            {/* MODULE */}
            {
              courseModules.map((module, i) => (
                
                  <div className="watch-alt-module" key={module.id + i}>
                    <div className="watch-alt-module-title">
                    Module 1 : { module.title }
                    </div>
                    
                    {
                      module.videos.map((video, j) => (
                        
                        <div className={`watch-alt-lesson my-2 ${ Number(video.id) === Number(video_id) ? 'active' : '' } `} onClick={()=>navigate(`/dashboard/learn/${course_id}/${video.id}?module=${module.id}`)} key={video.id + j}>
                          <FaPlay className="watch-alt-icon" />
                          <div className="flex-grow-1">
                            <p>{ video.title }</p>
                            {/* <small>06:10</small>*/}
                          </div>
                          {
                            Number(video.id) === Number(video_id) && <FaCheck className="watch-alt-done" />
                          }
                          
                        </div>
                        
                      ))
                    }
      
                    
                  </div>
                )
                
              )
            }

            
          </div>
        </div>
      </div>
    </div>
  );
}
