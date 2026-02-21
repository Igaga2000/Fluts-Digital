import React from 'react'
import Nav from '../components/Nav';

import { motion } from "framer-motion";

function Contactus() {
  return (
    <motion.div 
      className='Contactus'

      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
    >
      <Nav />

      <div className='contactus_con'>
        <div>
          <h2>Get <span className='blue_text'>In Touch</span></h2>
          <p>
            We are always open to new ideas, partnerships, and collborations. 
            Let's discuss how we can help you bring your vision to life.
          </p>

          <div>
            <img src='' />
            <div>
              <p>EMAIL</p>
              <p>Info@fluts.io</p>
            </div>
          </div>

          <div>
            <img src='' />
            <div>
              <p>PHONE</p>
              <p>+(234)-813-330-8730</p>
            </div>
          </div>

        </div>

        <div>
          <form className='contactus_card'>
            <div className='contactus_card_input'>
              <label>FULL NAME</label>
              <input type='text' placeholder='Your Name' />
            </div>

            <div className='contactus_card_input'>
              <label>EMAIL ADRESS</label>
              <input type='text' placeholder='Work@email.com'/>
            </div>

            <div className='contactus_card_input'>
              <label>PROJECT TYPE</label>
              <input type='' />
            </div>

            <div className='contactus_card_input'>
              <textarea>

              </textarea>
            </div>

          </form>
        </div>
        <div></div>
      </div>
    </motion.div>
  )
}

export default Contactus;