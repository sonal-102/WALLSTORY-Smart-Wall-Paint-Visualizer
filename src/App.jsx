import React, { useEffect } from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'

import Section1 from './components/section1/section1'
import Section2 from './components/section2/section2'
import Section3 from './components/Section3.jsx/section3'
import Section4 from './components/section4/section4'
import Navbar from './components/section1/navbar'
import Colors from './components/pages/colors/colors'
import Footer from './components/footer/footer'
import Inspiration from "./components/pages/inspiration/inspiration"
import Products from "./components/pages/products/products"
import Tips from "./components/pages/tips/tips"
import Professionals from "./components/pages/professionals/professionals"
import Favourites from "./components/pages/favs/fav"
import Visualizer from "./components/pages/visualizer/visualizer"
import AdminApp from './components/admin/admin'

const ScrollToTop = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    })
  }, [pathname])

  return null
}

const Home = () => {
  return (
    <>
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
    </>
  )
}

const App = () => {
  const location = useLocation()

  if (location.pathname.startsWith('/admin')) {
    return (
      <>
        <ScrollToTop />
        <AdminApp />
      </>
    )
  }

  return (
    <>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/colors" element={<Colors />} />
        <Route path="/inspiration" element={<Inspiration />} />
        <Route path="/products" element={<Products />} />
        <Route path="/tips" element={<Tips />} />
        <Route path="/professionals" element={<Professionals />} />
        <Route path="/favourites" element={<Favourites />} />
        <Route path="/visualizer" element={<Visualizer />} />
        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App