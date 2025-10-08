import React from "react";
import { Link, NavLink } from "react-router";
import appStore from '../assets/app-store.png'
import heroImg from '../assets/hero.png'

const Home = () => {
  return (
    <div>
      <div>
        <div className="text-center">
          <h1 className="text-center font-bold text-5xl">We Build <br /> <span className=" text-purple-500 font-extrabold">Productive</span> Apps</h1>
          <p className="mt-3 text-gray-500 text-sm font-sans">At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. <br /> Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
        </div>
        <div className="flex justify-center items-center font-bold gap-2 mt-4">

            <div className="btn bg-white px-7 py-6  flex items-center shadow">
              <img className=" h-8 w-8 bg-none" src="https://i.ibb.co/hJvkD048/play-img.jpg" alt="" />
              <NavLink >Google Play</NavLink>
            </div>

            <div className="btn bg-white px-7 py-6 flex items-center shadow">
              <img className=" h-8 w-8" src={appStore} alt="" />
              <NavLink>App Store</NavLink>
            </div>
        </div>
        <div className="mt-8 flex justify-center">
          <img src={heroImg} alt="" />
        </div>
      </div>

     <div className="border ">
       <div className=" bg-purple-500 text-white text-center py-12 ">
           <h1 className="font-bold text-5xl mb-6">Trusted by Millions, Built for You</h1>
          <div className="grid grid-cols-3 gap-6  ">

           <div>
             <p className="pb-2 text-gray-100 text-sm">Total Downloads</p>
             <p className="pb-2 font-bold text-6xl">29.6M</p>
             <p className="text-gray-100 text-sm">21% more than last month</p>
           </div>
           <div>
            <p className="pb-2 text-gray-100 text-sm">Total Reviews</p>
            <p className="pb-2 font-bold text-6xl">906K</p>
            <p className="text-gray-100 text-sm">46% more than last month</p>
           </div>
           <div>
            <p className="pb-2 text-gray-100 text-sm">Active Apps</p>
            <p className="pb-2 font-bold text-6xl">132+</p>
            <p className="text-gray-100 text-sm">31 more will Launch</p>
           </div>
          </div>
        </div>
     </div>
      
      <div className="mt-6 text-center">
        <h1 className="font-bold text-2xl">Trending Apps</h1>
        <p className="text-gray-500 text-sm mt-2">Explore All Trending Apps on the Market developed by us</p>
      </div>
    </div>
  );
};

export default Home;
