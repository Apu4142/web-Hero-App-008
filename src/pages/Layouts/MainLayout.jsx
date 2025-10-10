import React from 'react';
import Navbar from '../../components/Navbar';
import { Outlet } from 'react-router';
import Footer from '../../components/Footer';
import { ToastContainer } from 'react-toastify';

const MainLayout = () => {
    return (
         <div className='flex flex-col min-h-screen bg-[#f5f5f5]'>
            <Navbar></Navbar>
            <div className='flex-1 max-w-screen-xl mx-auto w-full px-4 md:px-8 lg:px-12 py-4 md:py-8 lg:py-12'>
                 <Outlet></Outlet>
                   <ToastContainer />
            </div>
            <Footer></Footer>
           
        </div>
    );
};

export default MainLayout;