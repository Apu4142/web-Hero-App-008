import React from "react";
import { Link } from "react-router"; 
import logo from '../assets/logo.png'

const Footer = () => {
  return (
    <footer className="bg-blue-950 text-gray-200 py-10 mt-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">

        <div className="text-center md:text-left">
         <div className="flex gap-2">
           <img className="h-10 w-10" src={logo} alt="" />
           <h2 className="text-2xl font-bold text-white tracking-wide">
            HERO.<span className="text-blue-400">IO</span>
          </h2>
         </div>
          <p className="text-sm mt-2 text-gray-400 max-w-sm">
            Discover, download, and manage the world’s most popular apps in one place. 
            Fast, secure, and designed for your daily digital life.
          </p>
        </div>
        <div className="flex flex-wrap justify-center md:justify-end gap-6 text-sm">
          <a className="hover:text-blue-400 transition">About</a>
          <a  className="hover:text-blue-400 transition">Contact</a>
          <a  className="hover:text-blue-400 transition">Privacy Policy</a>
          <a className="hover:text-blue-400 transition">Terms</a>
        </div>
      </div>
      <div className="border-t border-gray-700 my-6"></div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">

        <div className="flex gap-5">
          <a href="#" className="hover:text-blue-400 transition">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 4.56a9.93 9.93 0 0 1-2.83.78 4.94 4.94 0 0 0 2.16-2.72 9.86 9.86 0 0 1-3.12 1.2A4.92 4.92 0 0 0 16.68 3a4.92 4.92 0 0 0-4.92 4.92c0 .39.04.77.13 1.14A13.97 13.97 0 0 1 1.67 3.15a4.92 4.92 0 0 0 1.52 6.57 4.91 4.91 0 0 1-2.23-.61v.06a4.93 4.93 0 0 0 3.94 4.83 4.93 4.93 0 0 1-2.22.08 4.93 4.93 0 0 0 4.6 3.42A9.87 9.87 0 0 1 0 19.54a13.94 13.94 0 0 0 7.55 2.21c9.05 0 14-7.5 14-14v-.64A9.9 9.9 0 0 0 24 4.56z"/>
            </svg>
          </a>
          <a href="#" className="hover:text-blue-400 transition">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0C.488 3.45.029 5.814 0 12c.029 6.186.488 8.55 4.385 8.816 3.6.246 11.626.245 15.23 0 3.897-.266 4.356-2.63 4.385-8.816-.029-6.186-.488-8.55-4.385-8.816zM9 16V8l8 4-8 4z"/>
            </svg>
          </a>
          <a href="#" className="hover:text-blue-400 transition">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.378 14.192 5 15.115 5H18V0h-3.808C10.596 0 9 1.583 9 4.615V8z"/>
            </svg>
          </a>
        </div>
        <p className="text-sm text-gray-400 text-center">
         Copyright © 2025 - All right reserved
        </p>
      </div>

      /////
      
    </footer>
  );
};

export default Footer;
