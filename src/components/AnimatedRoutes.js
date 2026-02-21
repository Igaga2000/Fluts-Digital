import React from 'react'
import { useLocation } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';

import About from '../pages/About';
import Ourservices from '../pages/Ourservices';
import Contactus from '../pages/Contactus';
import Homepage from '../pages/Homepage';

import { AnimatePresence } from "framer-motion";

import Privacypolicy from '../pages/Privacypolicy';
import Termsofservices from '../pages/Termsofservices';

function AnimatedRoutes() {
    const location = useLocation();
  return (
    <AnimatePresence>
        <Routes location={location} key={location.pathname}>
            {/* Route for the homepage ("/") */}

            <Route path="/" element={<Homepage />} />
            
            {/* Routes for other pages */}
            <Route path="/aboutus" element={<About />} />
            <Route path="/contactus" element={<Contactus />} />
            <Route path="/ourservices" element={<Ourservices />} />
            <Route path="/privacypolicy" element={<Privacypolicy />} />
            <Route path="/termsofservices" element={<Termsofservices />} />

            {/* Optional: Add a catch-all route for 404 pages */}
            {/* <Route path="*" element={<PageNotFound />} /> */}
        </Routes>
    </AnimatePresence>
  )
}

export default AnimatedRoutes;