import React, { useEffect, useState } from 'react';
import download from '../assets/icon-downloads.png'
import star from '../assets/icon-ratings.png'
import review from '../assets/icon-review.png'

const Installation = () => {
    const [installation, setInstallation] =useState([])
     const [sortOrder,setSortOrder] = useState('none')
    useEffect(() =>{
        const savedList = JSON.parse(localStorage.getItem('installation'))
        console.log(savedList)
        if (savedList) setInstallation(savedList)
    },[])
    return (
      <div>
            <div>

            </div>
            <div className="flex justify-between items-center py-4">
        <h1 className="text-3xl font-bold">
          Install{" "}
          <span className="text-sm text-gray-500">
            ({installation.length}) Products Found.
          </span>
        </h1>
         <label className="form-control w-full max-w-xs">
          <select className="select select-bordered"
          value={sortOrder}
           onChange={e => setSortOrder(e.target.value)}
          >
            <option value="none">Sort by price</option>
            <option value="price-asc">Low-&gt;High</option>
            <option value="price-desc">High-&gt;Low</option>
          </select>
         </label>
      </div>


        {
            installation.map( a =><div key={a.id} className="flex items-center justify-between gap-4 bg-gray-100 px-6 py-4 rounded-lg mb-3">
  <div className="flex items-center gap-4">
    <div className="w-20 h-20 bg-gray-300 rounded-lg flex-shrink-0">
      <img className="w-full h-full object-cover rounded-lg" src={a.image} alt={a.title} />
    </div>
    
    <div>
      <h3 className="font-semibold text-lg mb-2">{a.title}</h3>
      
      <div className="flex items-center gap-4 text-sm">
        <div className="flex items-center gap-1 text-green-500">
          <img className='h-4 w-4' src={download} alt="" />
          <span className="font-medium">{a.downloads}</span>
        </div>
        
        <div className="flex items-center gap-1 text-orange-500">
           <img className='h-4 w-4' src={star} alt="" />
          <span className="font-medium">{a.ratingAvg}</span>
        </div>
        
        <div className="text-gray-600">
          <span>{a.size} MB</span>
        </div>
      </div>
    </div>
  </div>
  
  <button className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-2 rounded-lg transition-colors">
    Uninstall
  </button>
</div>)
        }
      </div>
    );
};

export default Installation;