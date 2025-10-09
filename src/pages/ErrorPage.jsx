import React from "react";
import { Link, NavLink } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Error from '../assets/error-404.png'

const ErrorPage = () => {
  return (
    <>
      <Navbar></Navbar>
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
  <div className="text-center">
    <div className="mb-8">
      <img 
        className="w-full max-w-md mx-auto" 
        src={Error} 
        alt="404 Not Found" 
      />
    </div>
    <h1 className="text-3xl font-bold text-gray-900 mb-3">
      Oops, page not found!
    </h1>
    
    <p className="text-gray-600 mb-8">
      The page you are looking for is not available.
    </p>
    <NavLink to={'/'} className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow-md">
      Go Back!
    </NavLink>
  </div>
</div>
      <Footer></Footer>
    </>
  );
};

export default ErrorPage;
