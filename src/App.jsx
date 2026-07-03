// import React from 'react'
import Nav from './Components/Nav'
import MainSection from './Components/MainSection'
import Footer from './Components/Footer'

const App = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />

      <main className="flex-grow">
        <MainSection />
      </main>

      <Footer />
    </div>
  )
}

export default App
