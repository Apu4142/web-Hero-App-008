import React from 'react';
import logoImg from '../assets/logo.png'
import { Link, NavLink } from 'react-router';
import { FaGithub } from "react-icons/fa";

const Navbar = () => {
    return (
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> 
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
              <li>
                <NavLink 
                  to='/'
                  className={({ isActive }) => 
                    isActive ? 'text-purple-600 font-semibold' : 'text-gray-700'
                  }
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to='/apps'
                  className={({ isActive }) => 
                    isActive ? 'text-purple-600 font-semibold' : 'text-gray-700'
                  }
                >
                  Apps
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to='/installation'
                  className={({ isActive }) => 
                    isActive ? 'text-purple-600 font-semibold' : 'text-gray-700'
                  }
                >
                  Installation
                </NavLink>
              </li>
            </ul>
          </div>
          <Link className='flex items-center' to={'/'}>
            <img className='h-10 w-10' src={logoImg} alt="Hero.io Logo" />
            <p className="font-bold text-2xl ml-2 text-purple-700">HERO.IO</p>
          </Link>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-2">
            <li>
              <NavLink 
                to='/'
                className={({ isActive }) => 
                  `font-semibold text-lg transition-all duration-200 ${
                    isActive 
                      ? 'text-purple-600 border-b-2 border-purple-600 pb-1' 
                      : 'text-gray-700 hover:text-purple-500'
                  }`
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink 
                to='/apps'
                className={({ isActive }) => 
                  `font-semibold text-lg transition-all duration-200 ${
                    isActive 
                      ? 'text-purple-600 border-b-2 border-purple-600 pb-1' 
                      : 'text-gray-700 hover:text-purple-500'
                  }`
                }
              >
                Apps
              </NavLink>
            </li>
            <li>
              <NavLink 
                to='/installation'
                className={({ isActive }) => 
                  `font-semibold text-lg transition-all duration-200 ${
                    isActive 
                      ? 'text-purple-600 border-b-2 border-purple-600 pb-1' 
                      : 'text-gray-700 hover:text-purple-500'
                  }`
                }
              >
                Installation
              </NavLink>
            </li>
          </ul>
        </div>

        <div onClick={() => window.open("https://github.com/Apu4142/web-Hero-App-008", "_blank")} className="navbar-end">
          <button className="btn bg-linear-to-r from-[#6832e4] to-[#9459ef] hover:bg-purple-800 text-white font-semibold transition-colors">
            <FaGithub className="text-xl" />
            Contribute
          </button>
        </div>
      </div>
    );
};

export default Navbar;