import React from "react";

import AppError from '../assets/App-Error.png'
import { NavLink } from "react-router";

const ErrorAppPage = () => {
  return (
    <div>
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
        <div className="text-center">
          <div className="mb-8">
            <img
              className="w-full max-w-md mx-auto"
              src={AppError}
              alt="404 Not Found"
            />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            OPPS!! APP NOT FOUND
          </h1>

          <p className="text-gray-600 mb-8">
            The App you are requesting is not found on our system.  please try another apps
          </p>
          <NavLink
            to={"/"}
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow-md"
          >
            Go Back!
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default ErrorAppPage;
