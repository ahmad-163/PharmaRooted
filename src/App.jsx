import React from 'react'
import Navbar from './components/Navbar'
import CursorDot from './components/CursorDot'
import Hero from './components/Hero'
import RitualSplit from './components/RitualSplit'
import IngredientKey from './components/IngredientKey'
import LabNotebook from './components/LabNotebook'
import TourDates from './components/TourDates'
import StallWall from './components/StallWall'
import ContactCTA from './components/ContactCTA'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh' }}>
      <CursorDot />
      <Navbar />
      <main>
        <Hero />
        <RitualSplit />
        <IngredientKey />
        <LabNotebook />
        <TourDates />
        <StallWall />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
