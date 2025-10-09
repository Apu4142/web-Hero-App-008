import React, { useState } from "react";
import { useParams } from "react-router";
import useApps from "../Hooks/useApps";
import download from '../assets/icon-downloads.png'
import star from '../assets/icon-ratings.png'
import review from '../assets/icon-review.png'

const AppDetails = () => {
  const { id } = useParams();
  const { apps,error,loading } = useApps();
   const [isInstalled, setIsInstalled] = useState(false);
 
  const app = apps.find((a) => String(a.id) === id);

  if (loading) return <p>Loading...</p>;
  const {image,title,companyName,downloads,ratingAvg,reviews,size} = app || {}

    const handleAddToInstallation = () =>{

     const existingList = JSON.parse(localStorage.getItem('installation'))
        let updatedList = []  
        if (existingList){
            const isDuplicate =existingList.some(a => a.id === app.id)
            if (isDuplicate) {
                  setIsInstalled(true);
                return alert('sorry vai')
            }else if( isDuplicate === false){
                setIsInstalled(true);
                alert('add app')
            }
            updatedList = [...existingList,app]
        }else{
            updatedList.push(app)
        }
    
          localStorage.setItem('installation',JSON.stringify(updatedList))
   }


  return (
 <div>
  <div className="flex items-center gap-6 border-2 border-gray-300 rounded-2xl shadow-xl p-6 max-w-6xl">
    <div className="flex-shrink-0">
      <img className="w-[250px] h-[250px] object-contain" src={image} alt={title} />
    </div>
    
    <div className="flex-1">
      <p className="font-bold text-2xl pb-1">{title}</p>
      <p className="text-gray-600 pb-6">Developed by <span className="text-blue-600">{companyName}</span></p>
      
      <div className="flex items-start gap-8 pb-6">
        <div className="flex flex-col items-center">
          <img className="w-8 h-8 mb-2" src={download} alt="Downloads" />
          <p className="text-sm text-gray-600 mb-1">Downloads</p>
          <p className="font-bold text-xl">{downloads}</p>
        </div>
        
        <div className="flex flex-col items-center">
          <img className="w-8 h-8 mb-2" src={star} alt="Rating" />
          <p className="text-sm text-gray-600 mb-1">Average Ratings</p>
          <p className="font-bold text-xl">{ratingAvg}</p>
        </div>
        
        <div className="flex flex-col items-center">
          <img className="w-8 h-8 mb-2" src={review} alt="Reviews" />
          <p className="text-sm text-gray-600 mb-1">Total Reviews</p>
          <p className="font-bold text-xl">{reviews}</p>
        </div>
      </div>
              <button
            onClick={handleAddToInstallation}
            disabled={isInstalled}
            className={`inline-block font-semibold px-6 py-3 rounded-lg transition-colors ${
              isInstalled
                ? "bg-gray-400 text-white cursor-not-allowed"
                : "bg-green-500 hover:bg-green-600 text-white"
            }`}
          >
            {isInstalled ? "Installed" : `Install Now (${size} MB)`}
          </button>
    </div>
  </div>
</div>
  );
};

export default AppDetails;
