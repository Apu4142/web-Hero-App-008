import React, { useState, useEffect } from "react";
import { useParams } from "react-router";
import useApps from "../Hooks/useApps";
import download from "../assets/icon-downloads.png";
import star from "../assets/icon-ratings.png";
import review from "../assets/icon-review.png";
import RatingsChart from "./RatingsChart";
import ErrorAppPage from "./ErrorAppPage";
import LoadingSp from "./LoadingSp";
import { toast } from "react-toastify";


const AppDetails = () => {
  const { id } = useParams();
  const { apps, loading, } = useApps();

  const [isInstalled, setIsInstalled] = useState(false);

  const app = apps.find((a) => String(a.id) === id);

  useEffect(() => {
    const existingList = JSON.parse(localStorage.getItem("installation")) || [];
    const alreadyInstalled = existingList.some((a) => a.id === Number(id));
    if (alreadyInstalled) setIsInstalled(true);
  }, [id]);

  if (loading) return <LoadingSp />;

  if (!app) {
    return <ErrorAppPage />;
  }

  const { image, title, companyName, downloads, ratingAvg, reviews, size,description } = app;

  const handleAddToInstallation = () => {
    const existingList = JSON.parse(localStorage.getItem("installation")) || [];
    const isDuplicate = existingList.some((a) => a.id === app.id);

    if (isDuplicate) {
      setIsInstalled(true);
      alert("Sorry, This app is already installed!");
      return;
    }

    const updatedList = [...existingList, app];
    localStorage.setItem("installation", JSON.stringify(updatedList));
    setIsInstalled(true);
    toast("App Successfully Installed!");
  };

  return (
    <div className="p-4 md:p-6 ">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 border-b-2 border-gray-200  p-4 md:p-6 max-w-6xl mx-auto ">
        <div className="flex-shrink-0 mb-4 md:mb-0 shadow bg-white p-3 rounded-sm">
          <img
            className="w-40 h-40 mx-auto md:w-[250px] md:h-[250px] object-contain"
            src={image}
            alt={title}
          />
        </div>

        <div className="text-center md:text-left md:flex-1 ">
         <div className="border-b-2 border-gray-200 mb-5">
           <p className="font-bold text-xl md:text-2xl pb-1">{title}</p>
          <p className="text-gray-600 pb-4 text-sm font-sm md:text-base">
            Developed by{" "}
            <span className="text-purple-700 font-semibold underline-offset-auto">{companyName}</span>
          </p>
         </div>

          <div className="flex justify-center md:justify-start flex-wrap gap-6 pb-6">
            <div className="flex flex-col items-center mr-4">
              <img className="w-8 h-8 mb-2" src={download} alt="Downloads" />
              <p className="text-sm text-gray-600 mb-1">Downloads</p>
              <p className="font-bold text-lg md:text-xl">{downloads} M</p>
            </div>

            <div className="flex flex-col items-center mr-4">
              <img className="w-8 h-8 mb-2" src={star} alt="Rating" />
              <p className="text-sm text-gray-600 mb-1">Average Ratings</p>
              <p className="font-bold text-lg md:text-xl">{ratingAvg}</p>
            </div>

            <div className="flex flex-col items-center">
              <img className="w-8 h-8 mb-2" src={review} alt="Reviews" />
              <p className="text-sm text-gray-600 mb-1">Total Reviews</p>
              <p className="font-bold text-lg md:text-xl">{reviews}</p>
            </div>
          </div>

      
          <button
            onClick={handleAddToInstallation}
            disabled={isInstalled}
            className={`w-full md:w-auto font-semibold px-6 py-3 rounded-lg transition-colors ${
              isInstalled
                ? "bg-gray-400 text-white cursor-not-allowed"
                : "bg-green-500 hover:bg-green-600 text-white"
            }`}
          >
            {isInstalled ? "Installed ✅" : `Install Now (${size} MB)`}
          </button>
        </div>
      </div>

      <div className="mt-10 w-full">
        <RatingsChart />
      </div>

      <div className="mt-10">
        <h1 className="font-bold text-2xl mb-3">Description</h1>
        <p className="text-gray-500 font-medium text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export default AppDetails;
