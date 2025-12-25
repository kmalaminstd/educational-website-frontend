import { useContext } from "react";
import { useEffect } from "react";
import { createContext, useState } from "react";
import { AuthContext } from "./Auth.context";

export const CourseContext = createContext()

export const CourseContextProvider = ({children}) => {
  const [allCourses, setAllCourses] = useState([])
  const [enrolledCourse, setEnrolledCourse] = useState([])
  const [getCourseIdFromDetails, setGetCourseIdFromDetails] = useState(null)
  const [courseInfoById, setCourseInfoById] = useState(null)
  const [courseModules, setCourseModules] = useState([])
  const [currentVideo, setCurrentVideo] = useState([])
  
  const {user} = useContext(AuthContext)
  // console.log(user?.id)
  
  const baseUri = `http://localhost:5111/user`
  
  // getting all active courses
  const getAllCourses = async () =>{
    try{
      const res = await fetch(`${baseUri}/courses`, {
        method: 'GET',
        headers: {
          'Content-Type' : 'application/json'
        }
      })
      const data = await res.json()
      // console.log(data)
      setAllCourses(data.courses)
    }catch(err){
      console.log(err)
    }
  }
  
  // const userDataFromLocalStorage = JSON.parse(localStorage.getItem('ed_user'))
  // console.log(userDataFromLocalStorage)
  
  // get information of a single Course
  const courseInfo = async (id, user_id = user?.id) => {
    try{
      // const res = await fetch(`${baseUri}/course-details/${id}`)
      const res = await fetch(`${baseUri}/get-restrict-course/${id}/${user_id}`)
      const data = await res.json()
      // console.log(data)
      setGetCourseIdFromDetails(data.course)
    }catch(err){
      console.log(err)
    }
  }
  
  useEffect(()=>{
    if(courseInfoById){
      courseInfo(courseInfoById)
    }
  },[courseInfoById])
  
  // all user enrolled course
  const userEnrolledCourseList = async () => {
    
    try{
      const res = await fetch(`${baseUri}/enrolled-course-list/${user.id}`, {
        method: 'GET',
        credentials: 'include',
        headers: {
          'Content-Type' : 'appliction/json'
        }
      })
      const data = await res.json()
      setEnrolledCourse(data.result)
      // console.log(data)
    }catch(err){
      console.log(err)
    }
    
  }
  
  // get the user enrolled course details
  const userEnrolledCourseDetails = async (course_id) => {
    
    // console.log( user.id)
    
    try{
      
      const res = await fetch(`${baseUri}/enrolled-course/${user?.id}/${course_id}`, {
        method: 'GET',
        credentials: 'include',
        headers: {
          'Content-Type' : 'application/json'
        }
      })
      const data = await res.json()
      // console.log(data)
      setCourseModules(data.course.modules)
    }catch(err){
      console.log(err)
    }
  }
  
  // find the video to show
  const getVideo = async (modules, module_id, video_id) => {
    try{
      
      const current_module = modules.find((module, i) => Number(module.id) === Number(module_id))
      const current_video = current_module.videos.find((video, i) => Number( video.id) === Number(video_id))
      setCurrentVideo(current_video)
      
    }catch(err){
      console.log(err)
    }
  }
  
  useEffect(()=>{
    getAllCourses()
  },[])
  
  const value = {
    allCourses,
    setCourseInfoById,
    getCourseIdFromDetails,
    userEnrolledCourseList,
    enrolledCourse,
    userEnrolledCourseDetails,
    courseModules,
    getVideo,
    currentVideo
  }
  
  return <CourseContext.Provider value={value}> {children} </CourseContext.Provider>
}