
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";


const appData = {
  ratings: [
    { name: "1 star", count: 1200 },
    { name: "2 star", count: 1800 },
    { name: "3 star", count: 6300 },
    { name: "4 star", count: 9400 },
    { name: "5 star", count: 10500 },
  ],
};

const RatingsChart = () => {
  const { ratings } = appData;

  return (
    <div style={{ width: "100%", height: 400 }}>
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>
        Ratings Overview
      </h2>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={ratings}
          layout="vertical" 
          margin={{ top: 20, right: 40, left: 40, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={false} />
          <XAxis type="number" />
          <YAxis type="category" dataKey="name" width={80} />
          <Tooltip />
          <Legend />
          <Bar dataKey="count" fill="#82ca9d" radius={[0, 6, 6, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RatingsChart;
