import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import { ProductDetails } from './pages/productDetails'
import { product } from './data.js'
import { HomePage } from './pages/home.jsx'
import { IntialView } from './pages/index.jsx'
import StudyNest from './pages/studyNest/studyNestHome.jsx'
import OTPVerification from './pages/Tasks/otpVerification.jsx'
import MultiStepForm from './pages/Tasks/multiForm.jsx'
import { Layout } from './layout.jsx'
import NotFound from './components/notFound.jsx'
import { AcademyPage } from './pages/Tasks/AcademyPage.jsx'
import { AcademyProvider } from './lib/hooks.jsx'
import { SearchPage } from './pages/search.jsx'

function App() {
  return (
    <>
      {/* <Navbar /> */}
      <BrowserRouter>
        <Routes>
          <Route path='' element={<IntialView />} />
          <Route path='/study-nest' element={<StudyNest />} />
          <Route path='/otp' element={<OTPVerification />} />
          <Route path='multi-form' element={<MultiStepForm />} />
          <Route path='/vouge' element={<Layout />}>
            <Route index element={
              <HomePage />
            }
            />
            <Route path='search' element={<SearchPage />} />
            <Route path='product/:slug' element={<ProductDetails product={product} />} />
          </Route>
          <Route path='/academy' element={
            <AcademyProvider>
              <AcademyPage />
            </AcademyProvider>
          } />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App