import { lazy } from "react"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Homelayout from "./pages/HomeLayout"
import HomePage from "./pages/Homepage"
import CourseDetails from "./pages/CourseDetails"
import Courses from "./pages/Courses"
import ContactPage from "./pages/Contact"
import NotFoundPage from "./pages/Notfound"
import AboutPage from './pages/About'
// import DashLayout from "./pages/dashboard/DashLayout"
const DashLayout = lazy(()=>import('./pages/dashboard/DashLayout'))
const Learning = lazy(() => import('./pages/dashboard/Learning'))
import DashboardHome from "./pages/dashboard/DashboardHome"
import EnrolledCourse from "./pages/dashboard/EnrolledCourse"
import DashboardProfile from "./pages/dashboard/Profile"
import DashboardSettings from "./pages/dashboard/Settings"
import DashboardPaymentHistory from "./pages/dashboard/PaymentHistory"
import CoursePaymentPage from "./pages/Payment"
import LoginPage from "./pages/Login"
import RegisterPage from "./pages/Register"
import PrivateRoutes from "./routes/Private"
import PublicRoutes from "./routes/Public"
import { Toaster } from "react-hot-toast"
import EnrolledCourseDetails from "./pages/dashboard/EnrollCourseDetails"
import EnrolledCourseDetailsDash from "./pages/dashboard/EnrollCourseDetails"
import AccountRestricted from "./pages/AccountRestricted"


function App(){

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Homelayout />,
      children: [
        {
          path: "/",
          element: <HomePage />
        },
        {
          path: 'course-details/:id',
          element: <CourseDetails />
        },
        {
          path: 'courses',
          element: <Courses />
        },
        {
          path: "contact",
          element: <ContactPage />
        },
        {
          path: "about",
          element: <AboutPage />
        },
        {
          path: "payment/:course_id",
          element: <CoursePaymentPage />
        }
      ]
    },
    {
      path: "*",
      element: <NotFoundPage />
    },
    {
      path: "dashboard",
      element: <PrivateRoutes><DashLayout /></PrivateRoutes> ,
      children: [
        {
          path: "",
          element: <DashboardHome />
        },
        {
          path: "my-courses",
          element: <EnrolledCourse />
        },
        {
          path: "profile",
          element: <DashboardProfile />
        },
        {
          path: "settings",
          element: <DashboardSettings />
        },
        {
          path: "payment-history",
          element: <DashboardPaymentHistory />
        },
        {
          path: "learn/:course_id/:video_id",
          element: <Learning />
        },
        {
          path: "my-course-details/:course_id",
          element: <EnrolledCourseDetailsDash />
        }
      ]
    },
    {
      path: "login",
      element: <PublicRoutes><LoginPage /></PublicRoutes>
    },
    {
      path: "register",
      element: <PublicRoutes><RegisterPage /></PublicRoutes>
    },
    {
      path: 'account-restricted',
      element: <PrivateRoutes> <AccountRestricted /> </PrivateRoutes>
    }
    
  ])

  return(
    <>
      <Toaster
        position="top-center"
        reverseOrder={false}
      />
      <RouterProvider router={router} />
    </>
  )
}

export default App