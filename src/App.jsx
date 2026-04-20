import { BrowserRouter, Route, Routes } from "react-router-dom"
import { MainLayout } from "./components/layout/MainLayout.jsx"
import About from "./pages/About.jsx"
import Contact from "./pages/Contact.jsx"
import Cultivation from "./pages/Cultivation.jsx"
import Home from "./pages/Home.jsx"
import Products from "./pages/Products.jsx"
import Services from "./pages/Services.jsx"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/cultivation" element={<Cultivation />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
