import React, { useState } from 'react';
import '../pages/Pages.css';

import { Link } from "react-router-dom";
import logo1 from "../assets/zfile/flutslogo1.jpg";
import hamburgerIcon from "../assets/hamburger.png";
import close from "../assets/Newassets/close.png";  

function Nav() {

    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };
  return (
    <div className='nav'>
        <div className='nav_bar'>
            <div className='nav_bar_bar_items'>
                <Link to="/">
                    <img src={logo1} alt='flutslogo' className='logo' />
                </Link>

                <div className='hamburger_menu' >
                    <img src={hamburgerIcon} alt='ham-icon' className='hamburger_menu_icon' onClick={toggleMenu}/>
                    <img src={close} alt='close-icon' className={`hamburger_menu_icon_close ${isOpen ? "active" : ""}`}/>
                </div>

            </div>
            
            <div className={`nav_bar_nav_mobile ${isOpen ? "active" : ""} `}>

                <ul>
                    <li>
                    <Link to="/" className='mobile_nav_link'>Home</Link>
                    </li>

                    <li>
                    <Link to="/aboutus" className='mobile_nav_link'>ABOUT US</Link>
                    </li>

                    <li>
                    <Link to="/ourservices" className='mobile_nav_link'>OUR SERVICES</Link>
                    </li>

                    <li>
                    <Link to="/contactus" className='mobile_nav_link'>CONTACT US</Link>
                    </li>

                    <div className='nav_cta_mobile_con'><Link to="/contactus" className='nav_cta_mobile_link'>Start a Project</Link></div>
                </ul>

            </div>
            
            <div className='nav_bar_nav_desktop'>
                <ul>
                    <li>
                    <Link to="/aboutus" className='r_link'>ABOUT US</Link>          
                    </li>

                    <li>
                    <Link to="/ourservices" className='r_link'>OUR SERVICES</Link>
                    </li>

                    <li>
                    <Link to="/contactus" className='r_link'>CONTACT US</Link>
                    </li>

                </ul>
            </div>

            <div className='nav_cta_desktop'><Link to="/contactus">Start a Project</Link></div>

        </div>
    </div>
  )
}

export default Nav;