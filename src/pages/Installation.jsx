import React, { useEffect, useState } from 'react';
import download from '../assets/icon-downloads.png';
import star from '../assets/icon-ratings.png';
import LoadingSp from './LoadingSp';
import { toast } from 'react-toastify';

const Installation = () => {
  const [installation, setInstallation] = useState([]);
  const [sortOrder, setSortOrder] = useState('none');
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    setLoading(true);
    const savedList = JSON.parse(localStorage.getItem('installation'));
    if (savedList) setInstallation(savedList);

    setTimeout(() => setLoading(false), 800);
  }, []);

  const sortedApp = (() => {
    if (sortOrder === 'price-asc') {
      return [...installation].sort((a, b) => a.downloads - b.downloads);
    } else if (sortOrder === 'price-desc') {
      return [...installation].sort((a, b) => b.downloads - a.downloads);
    } else {
      return installation;
    }
  })();

  const handleUninstall = (id) => {
    setLoading(true); 
    const existingList = JSON.parse(localStorage.getItem('installation')) || [];
    const updatedList = existingList.filter((a) => a.id !== id);
    setInstallation(updatedList);
    localStorage.setItem('installation', JSON.stringify(updatedList));
    setTimeout(() => setLoading(false), 200);
    toast('Uninstall !')
  };

  if (loading) {
    return <LoadingSp />;
  }

  return (
    <div>
      <div className='text-center'>
         <h1 className='font-bold text-3xl mb-2'>Your Installed Apps</h1>
         <p className='text-gray-500 text-sm mb-4'>Explore All Trending Apps on the Market developed by us</p>
      </div>
      <div className="flex justify-between items-center py-4">
        <h1 className="text-3xl font-bold">
          Install{' '}
          <span className="text-sm text-gray-500">
            ({sortedApp.length}) Products Found.
          </span>
        </h1>
        <label className="form-control w-full max-w-xs">
          <select
            className="select select-bordered"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="none">Sort by price</option>
            <option value="price-asc">Low→High</option>
            <option value="price-desc">High→Low</option>
          </select>
        </label>
      </div>

      {sortedApp.map((a) => (
        <div
          key={a.id}
          className="flex items-center justify-between gap-4  px-2 md:px-6 py-4 rounded-lg mb-3 bg-white"
          >
          <div className="flex items-center gap-4">
            <div className="w-15 h-15 md:w-24 md:h-22 bg-gray-300 rounded-lg flex-shrink-0 p-1">
              <img
                className="w-full h-full object-cover rounded-lg"
                src={a.image}
                alt={a.title}
              />
            </div>

            <div>
              <h3 className="text-[15px] text-xl mb-2 font-semibold ">
                {a.title}
              </h3>

              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1 text-green-500">
                  <img className="h-4 w-4" src={download} alt="" />
                  <span className="font-medium">{a.downloads} M</span>
                </div>

                <div className="flex items-center gap-1 text-orange-500">
                  <img className="h-4 w-4" src={star} alt="" />
                  <span className="font-medium">{a.ratingAvg}</span>
                </div>

                <div className="text-gray-600 font-semibold">
                  <span>{a.size} MB</span>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => handleUninstall(a.id)}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold px-3 md:px-6 py-2 rounded-lg transition-colors"
          >
            Uninstall
          </button>
        </div>
      ))}
    </div>
  );
};

export default Installation;
