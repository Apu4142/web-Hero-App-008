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
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
       <li>
        <NavLink to='/'>Home</NavLink>
      </li>
       <li>
        <NavLink to='/apps'>Apps</NavLink>
      </li>
       <li>
        <NavLink to='/installation'>Installation</NavLink>
      </li>
      </ul>
    </div>
    <Link className='flex items-center' to={'/'} >
        <img className='h-10 w-10' src={logoImg} alt="" />
        <a className="font-bold text-2xl ml-2 text-purple-600">HERO.IO</a>
    </Link>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      <li className='font-semibold text-xl text-purple-500 underline'>
        <NavLink to='/'>Home</NavLink>
      </li>
       <li className='font-semibold text-xl'>
        <NavLink to='/apps'>Apps</NavLink>
      </li>
       <li className='font-semibold text-xl'>
        <NavLink to='/installation'>Installation</NavLink>
      </li>
    </ul>
  </div>
  <div className="navbar-end">
    <NavLink className="btn bg-purple-700 text-white font-semibold"> <FaGithub />Contribute</NavLink>
  </div>
</div>
    );
};

export default Navbar;