import React from 'react';
import './Pages.css';
import { Link } from "react-router-dom";
import rightArrow from "../assets/rightarrow.png"; 
import playIcon from "../assets/playbuttonarrowhead.png"; 
import logo1 from "../assets/zfile/flutslogo1.jpg";

import integrity from "../assets/Newassets/integrity.png";
import transparency from "../assets/Newassets/transparencyy.png";
import empowerment from "../assets/Newassets/empowerment.png";
import innovation from "../assets/Newassets/innovationn.png";
import excellence from "../assets/Newassets/excellencee.png";
import heroimg from "../assets/Newassets/heroimg.jpg";
import corevalues from "../assets/Newassets/corevalues.jpg";
import Nav from '../components/Nav';
import Footer from '../components/Footer';

import { motion } from "framer-motion";

function Homepage() {
  return (
    <motion.div 
      className='Homepage'
      
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.1 }}
    >

      <div className='nav_bar_container'>
        <Nav />
      </div>

        <header className="homepage_header">
          <div className='first_sub_header'><span className='blue_text'>● Fluts Digitals International</span></div>
          <div className='main_header'><h1>TRANSFORMING IDEAS INTO <span className='blue_text'>CUTTING-EDGE WEB, MOBILE & BLOCKCHAIN</span> EXPERIENCES</h1></div>
          <div className='second_sub_header_paragraph'>
            Your trusted partner in driving innovation - Empowering developers and startups to succeed in today's 
            digital era.
          </div>

          <div className='header_cta_container'>
            <div className='header_first_cta'>
              <div className='header_first_cta_desc'><Link to="/contactus" className='header_first_cta_link'>Start a Project</Link></div>
              <img src={rightArrow} alt='Arrow-left' className='arrow_left_icon' />
            </div>

            <div className='header_second_cta'>
              <img src={playIcon} alt='Play_icon' className='arrow_left_icon' />
              <div className='header_first_cta_desc'><Link to="/ourservices" className='header_second_cta_link'>Explore Services</Link></div> 
            </div>
          </div>

          <div className='small_sub_header'>TRUSTED BY FORWARD THINKING COMPANIES ACROSS INDUSTRIES.</div>
        </header>

        <main className='main'>
          <div className='main_flex_con'>
            <div className='main_flex_text'>
              <div className='main_header'> 
                <h2 className='h2_header'>Welcome To <span className='blue_text'>Flut's Digital International Limited</span></h2> 
              </div>
              <div className='main_desc'>
                We're thrilled you're here. In response to Nigeria's evolving tech landscape and the scarcity of skilled Web3 developers, we created 
                Fluts Digitals to bridge that gap. Our mission is simple but powerful: to equip developers and startups with the tools, expertise, and 
                infrastructure to build scalable, future-ready digital products. 
              </div>
            </div>

            <img src={heroimg} className='hero_img' />
          </div>


          <div className='main_premier_ecosystem'>
            <span className='black_overlay'></span>
            <span className='blue_text'>Fluts Digitals</span>
            <div className='main_premier_ecosystem_text_section'>
              <h2 className='h2_header'>Our Partnership <span className='blue_text'>Programme</span></h2>
            </div>

            <div className='main_premier_ecosystem_grid_section'>
              At Fluts Digitals, we partner with ambitious innovators like you to create robust digital solutions, weather it's bespoke website, a 
              high-performance mobile app, or a cutting-edge blockchain platform. From initial idea through development, deployment, and beyond, our 
              collaborative team walks alongside you, ensuring your're ready to launch and thrive in today's tech world.   
            </div>
          </div>

          <div className='main_securent platform'></div>

          {/* FOR NOW, JUMP TO IMPORTANT SECTIONS FOR NOW */}
          <div className='main_mission_critical'>
            <div className='main_mission_critical_flex'>
              <div className='main_mission_critical_header_desc'>
                
                <h2 className='h2_header'>Our <span className='blue_text'>Core Values.</span></h2>
                <p>
                  We engineer systems that operate under the highest demands of scale, security, 
                  and reliability — without compromise.
                </p>
              </div>

              <img src={corevalues} className='corevalues'/>
            </div>

            <div className='main_mission_critical_cards'>

              <div className='main_mission_critical_card'>
                <div className='main_mission_critical_card_flex_head'>
                  <img src={integrity} />
                  <p>
                    <span className='blue_text bb'>Integrity</span>
                  </p>
                </div>

                <p>We believe in doing things right the first time and standing by our word.</p>
              </div>

              <div className='main_mission_critical_card'>
                <div className='main_mission_critical_card_flex_head'>
                  <img src={innovation} />
                  <span className='blue_text bb'>Innovation</span>
                </div>
                <p>We strive to lead by creating, not copying. Every solution is tailored and forward-thinking.</p>
              </div>

              <div className='main_mission_critical_card'>
                <div className='main_mission_critical_card_flex_head'>
                  <img src={transparency} />
                  <span className='blue_text bb'>Transparency</span>
                </div>
                <p>We communicate openly and set clear expectation from day one.</p>
              </div>

              <div className='main_mission_critical_card'>
                <div className='main_mission_critical_card_flex_head'>
                  <img src={excellence} />
                  <span className='blue_text bb'>Excellence</span>
                </div>
                <p>We hold ourselves to the highest code, design, and delivery standards.</p>
              </div>

              <div className='main_mission_critical_card'>
                <div className='main_mission_critical_card_flex_head'>
                  <img src={empowerment} />
                  <span className='blue_text bb'>Empowerment</span>
                </div>
                <p>We build not just for our clients but also with them, transferring knowledge and enabling self-sufficient.</p>
              </div>
            </div>

          </div>

        </main>

        <Footer />
    </motion.div>
  )
}

export default Homepage;