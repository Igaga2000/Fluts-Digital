import React from 'react';
import "../pages/Pages.css";
import { Link } from "react-router-dom";
import logo1 from "../assets/zfile/flutslogo1.jpg";

function Footer() {
  return (
    <div className='footer'>
        <footer className='footer'>
          <div className='first_footer'>
            <div className='first_footer_write_up_con'>
              <img src={logo1} alt='flutslogo' className='logo' />
              <p>Architecting the next generation of digital systems. Built with precision, engineered for reliability.</p>
            </div>

            <div className='footer_grid1'>
              <div className='footer_grid2'>
                <div className='footer_nav_links'>
                  <ul>
                    <p>STUDIO</p>
                    <li>
                      <Link to="/aboutus" className='footer_link'>
                        About Us
                      </Link>
                    </li>
                    <li>
                      <Link to="/ourservices" className='footer_link'>
                        Our Services
                      </Link>
                    </li>
                    <li>
                      <Link to="/mvs" className='footer_link'>
                        Mision & Vision Statement
                      </Link>
                    </li>
                  </ul>
                </div>

                <div className='footer_nav_links' >
                  <ul>
                    <p>LEGAL</p>
                    <li>
                      <Link to="/privacypolicy" className='footer_link'>
                        Privacy Policy
                      </Link>
                    </li>
                    <li>
                      <Link to="/termsofservices" className='footer_link'>
                        Terms of Services
                      </Link>
                    </li>
                    <li>
                      <Link to="/contactus" className='footer_link'>
                        Contact Us
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>

              <div className='footer_grid2'>

                <div className='footer_nav_links'>
                  <ul>
                    <p>FOLLOW</p>
                    <li>LinkedIn</li>
                    <li>X / Twitter</li>
                    <li>Instagram</li>
                    <li>Medium</li>
                  </ul>
                </div>
              </div>

            </div>


          </div>

          <div className='second_footer'>
            <div className='second_footer_labels1'>
              © 2026 Eleven36. All rights reserved.
            </div>
            <div className='second_footer_labels2'>
              <p>Lagos, Nigeria</p>
              <p>Abuja, Nigeria</p>
              <p>Dubai, UAE</p>
            </div>
          </div>
        </footer>
    </div>
  )
}

export default Footer;