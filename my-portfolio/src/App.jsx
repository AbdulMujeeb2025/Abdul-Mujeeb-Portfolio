import React from 'react'
import Navbar from "./components/Navbar";
import Home from "./sections/Home";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Footer from "./sections/Footer";
import Contact from "./sections/Contact";

import CustomCursor from "./components/customCursor";
import IntroAnimation from './components/IntroAnimation';

const App = () => {

  const [intro, setintro] = React.useState(false);

  return (
    <>
      {!intro && <IntroAnimation onFinish={() => setintro(true)} />}

      {intro && (
        <div className='relative gradient text-white'>
          <CustomCursor />

          <Navbar />
          <Home />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
          <Footer />
        </div>
      )}
    </>
  );
};

export default App;
