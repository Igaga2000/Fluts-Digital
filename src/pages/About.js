import React from 'react'
import Vms from './Vms';
import Headers from '../components/Headers';
import Desc from '../components/Desc';
import Nav from '../components/Nav';
import Footer from '../components/Footer';

// import transition from "../components/transitionnn";

import { motion } from "framer-motion";

function About() {
  return (
    <motion.div 
      className='about'
      
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
    >
      <Nav />

      <div className='header_space1'>
        <Headers label="ABOUT US" 
          header="Fluts Digitals International Limited was born out of a struggle we deeply understood:"
        className="header_space"
        />
      </div>

      <Desc 
        desc="The frustration that non-tech-savvy individuals and startups face when trying to find trusworthy, 
      capable developers. Many where left with incomplete projects, missed deadlines, or poor execution 
      that didn't reflect their vision. We saw how this gap was stifling innovation ans burning dreams 
      before they even got a chance to take off.
      
      So, we created Fluts Digitals not just as a development agency, but as a reliable partner that startups 
      and creators can truely count on. Founded in October 2024 and based in Edo state, we've committed 
      ourselves to helping ideas take flight through dependable, forward-thinnking technology solutions. 

      More than just a service provider, Fluts is a true innovation partner. Whether you're creating a stunning web presence, 
      developing a robust mobile app, or pioneering blockchain platforms, we bring strategic thinking 
      and technical mastery to every step of the journey.
      "
      />

      <Desc desc="Behind our work stands two passionate leaders:

        Muhammed Musa Alugbeh: Founder & CEO. Guides strategi vision and champions Web3 innovation.

        Endurance Akhimien: Co-Founder & CTO. Guides our technical delivery with excellence in design, architecture, 
        and engineering. 

        Together, our mission is to transform ambitious ideas into scalable, secure, and market-ready digital experiences 
        that drive real impact. At Fluts, your vision becomes our mission, and we're committed to lifting every 
        startup and developer we work with to new heights. 

      " />

      <Vms />

      <Footer />
    </motion.div>
  )
}

export default About;