import React from "react";

const Card = ({ title, value, color, icon }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md">
      
      <div>
        <p className="text-gray-500">{title}</p>
        <h2 className={`text-3xl font-bold ${color}`}>{value}</h2>
      </div>

      <div className="text-4xl text-gray-400">
        {icon}
      </div>

    </div>
  );
};

export default Card;