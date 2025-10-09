import React from 'react';

const LoadingSp = () => {
    return (
             <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
            <div className="relative">
                <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-purple-400 rounded-full opacity-20 animate-ping"></div>
            </div>
            <p className="mt-6 text-lg font-semibold text-gray-700 animate-pulse">
                Loading...
            </p>
            <p className="mt-2 text-sm text-gray-500">
                Please wait while we fetch your data
            </p>
        </div>
    );
};

export default LoadingSp;