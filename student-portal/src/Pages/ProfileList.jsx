import React, { useState } from "react";
import { Link } from "react-router";
import users from "../data/users";

const ProfileList = () => {
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      
      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search profile..."
        className="w-full md:w-1/3 px-4 py-2 rounded-xl border shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 mb-8"
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {filteredUsers.map((user) => (
          <Link to={`/main/profile/${user.id}`} key={user.id}>
            <div className="
              bg-white 
              p-6 
              rounded-2xl 
              shadow-md 
              hover:shadow-2xl 
              transition-all 
              duration-300 
              hover:-translate-y-2 
              border 
              border-gray-100
            ">
              <h2 className="text-lg font-bold text-gray-800">
                {user.name}
              </h2>
              <p className="text-gray-500 mt-1">
                {user.role}
              </p>
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
};

export default ProfileList;