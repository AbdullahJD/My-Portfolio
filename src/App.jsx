import React from 'react'
import './App.css'
import Navbar from './component/Navbar/Navbar';
import Hero from './component/Hero/Hero';
import Skills from './component/Skills/Skills';
import WorkExperience from './component/WorkExperience/WorkExperience';
import ContactMe from './component/ContactMe/ContactMe';
import Footer from './component/Footer/Footer';
import Projects from './component/Projects/Projects';

const App = () => {
  return (
    <>
    <Navbar />


    <div className='container'>
      <Hero /> 
      <Skills />
      <WorkExperience />
      <Projects />
      <ContactMe /> 
    </div>
    <Footer />
    </>
  )
}

export default App
