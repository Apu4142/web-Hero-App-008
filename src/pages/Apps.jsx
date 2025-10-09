import React, { useState } from "react";
import useApps from "../Hooks/useApps";
import AppCard from "../components/AppCard";
import { Link } from "react-router";

const Apps = () => {
  const { apps = [] } = useApps();
  const [search, setSearch] = useState("");
  const term = search.trim().toLocaleLowerCase();
  const searchApps = term
    ? apps.filter((app) => app.title.toLocaleLowerCase().includes(term))
    : apps;

  console.log(apps);
  return (
    <div>
      <div className="mt-6 text-center">
        <h1 className="font-bold text-4xl mb-2">Our All Applications</h1>
        <p className="text-gray-500">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>
      <div>
        <div className="flex justify-between items-center py-4">
          <h1 className="text-3xl font-bold">
            All Apps{" "}
            <span className="text-sm text-gray-500">
              ({searchApps.length}) Products Found.
            </span>
          </h1>
          <label className="input">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="search"
              placeholder="Search Products"
            />
          </label>
        </div>
      </div>
      {searchApps.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
          {searchApps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      ) : (      
          <p className="text-center font-bold text-gray-600  mt-10 text-6xl">
            No App Found
          </p>    
      )}
    </div>
  );
};

export default Apps;
