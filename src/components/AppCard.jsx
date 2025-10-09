import React from 'react';
import download from '../assets/icon-downloads.png'
import star from '../assets/icon-ratings.png'
import { Link } from 'react-router';
import useApps from '../Hooks/useApps';
import LoadingSp from '../pages/LoadingSp';


const AppCard = ({app}) => {
  const {loading}= useApps()
  if (loading) {
    return <LoadingSp />;
  }
  const {image,title,downloads,ratingAvg,id} = app
    return (
     <div>
        <Link to={`/app/${id}`} className="card p-3 bg-base-100 border-2 border-gray-300 shadow hover:scale-105 transition ease-in-out h-[350px]">
  <figure className='h-[250px] overflow-hidden'>
    <img className='w-full object-cover'
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className=" font-semibold">{title}</h2>
  </div>
   <div className='flex justify-between'>
     <div className='flex items-center bg-green-200 rounded-2xl px-3 py-1'>
        <img className='h-4 w-4' src={download} alt="" />
        <p className='font-bold pl-1 text-green-600'>{downloads} M</p>
     </div>
     
     <div className='flex items-center gap-1 bg-amber-200 px-3 py-1 rounded-2xl'>
        <img className='h-4 w-4' src={star} alt="" />
        <p className='font-bold pl-1 text-amber-600'>{ratingAvg}</p>
     </div>   
   </div>
</Link>
     </div>
    );
};

export default AppCard;