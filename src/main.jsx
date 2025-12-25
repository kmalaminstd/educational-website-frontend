import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import { AuthProvider } from './contexts/Auth.context.jsx';
import { CourseContextProvider } from './contexts/Courses.context.jsx';
import { PaymentProvider } from './contexts/Payment.context.jsx';
import PageLoading from './components/shared/PageLoading.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Suspense fallback={<PageLoading />}>
      <AuthProvider>
        <CourseContextProvider>
          <PaymentProvider>
            <App />
          </PaymentProvider>
        </CourseContextProvider>
      </AuthProvider>
    </Suspense>
  </StrictMode>,
)
