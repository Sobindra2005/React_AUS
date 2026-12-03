import './App.css'
import OTPVerification from './pages/Tasks/otpVerification'

function App() {
  return (
    <section className="relative flex min-h-screen w-full flex-col overflow-hidden bg-primary font-sans text-[#191919]">
      {/* <ProductDetails product={product}/> */}
      {/* <HomePage /> */}
      {/* Navbar */}
      <OTPVerification />
    </section>
  )
}

export default App