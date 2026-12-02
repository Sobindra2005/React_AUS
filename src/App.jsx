import './App.css'
import MultiStepForm from './pages/Tasks/multiForm'

function App() {
  return (
    <section className="relative flex min-h-screen w-full flex-col overflow-hidden bg-primary font-sans text-[#191919]">
      {/* <ProductDetails product={product}/> */}
      {/* <HomePage /> */}
      {/* Navbar */}
      <MultiStepForm />
    </section>
  )
}

export default App