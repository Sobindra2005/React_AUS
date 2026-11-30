import './App.css'
import { product } from './data'
import { ProductDetails } from './pages/productDetails'
import { HomePage } from './pages/home'
import { Cart } from './pages/cart'
import { Header } from './components/header'

function App() {
  return (
    <section className="relative flex min-h-screen w-full flex-col overflow-hidden bg-primary font-sans text-[#191919]">
      {/* <ProductDetails product={product}/> */}
      {/* <HomePage /> */}
      {/* Navbar */}
      <Cart />
    </section>
  )
}

export default App