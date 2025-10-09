import React from "react";
import { Link, NavLink } from "react-router";
import appStore from "../assets/app-store.png";
import heroImg from "../assets/hero.png";
import useApps from "../Hooks/useApps";
import AppCard from "../components/AppCard";

const Home = () => {
  const { apps} = useApps();
  const featuredApps = apps.slice(0, 8);

  return (
    <div className="">
        <div>
        <div className="text-center">
          <h1 className="text-center font-bold text-5xl">
            We Build <br />{" "}
            <span className=" text-purple-500 font-extrabold">Productive</span>{" "}
            Apps
          </h1>
          <p className="mt-3 text-gray-500 text-sm font-sans">
            At HERO.IO, we craft innovative apps designed to make everyday life
            simpler, smarter, and more exciting. <br /> Our goal is to turn your
            ideas into digital experiences that truly make an impact.
          </p>
        </div>
        <div  className="flex justify-center items-center font-bold gap-2 mt-4">
          <div onClick={() => window.open("https://play.google.com/store/apps/details?id=com.instagram.android", "_blank")} className="btn bg-white px-7 py-6  flex items-center shadow">
            <img
              className=" h-8 w-8 bg-none"
              src="https://i.ibb.co/hJvkD048/play-img.jpg"
              alt=""
            />
            <button  
            >Google Play</button>
          </div>
          <div onClick={() => window.open("https://www.apple.com/app-store/", "_blank")} className="btn bg-white px-7 py-6 flex items-center shadow">
            <img className=" h-8 w-8" src={appStore} alt="" />
            <button>App Store</button>
          </div>
        </div>
        <div className="mt-8 flex justify-center">
          <img src={heroImg} alt="" />
        </div>
      </div>

      <div>
        <div className="bg-linear-to-r from-[#6832e4] to-[#9459ef] text-white text-center py-12 rounded-2xl">
          <h1 className="font-bold text-5xl mb-6">
            Trusted by Millions, Built for You
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6  ">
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

      <div>
        <div className="mt-6 text-center">
          <h1 className="font-bold text-2xl">Trending Apps</h1>
          <p className="text-gray-500 text-sm mt-2">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
          {featuredApps.map((app) => (
            <AppCard key={app.id} app={app}></AppCard>
          ))}
        </div>
      </div>

      <div  className=" text-center   mt-4">
          <NavLink to={'/apps'} className="btn bg-linear-to-r from-[#6832e4] to-[#9459ef] text-white font-semibold px-8 text-xl rounded-lg">Show All</NavLink>
      </div>
    </div>
  );
};

export default Home;
