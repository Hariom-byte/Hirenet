import React from "react";
import { useParams, useNavigate } from "react-router";
import users from "../data/users";
import Chart from "../Feature/Chart";

const ProfileDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const user = users.find((u) => u.id === parseInt(id));

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
        <h2 className="text-2xl font-bold text-red-500 mb-4">
          User not found
        </h2>
        <button
          onClick={() => navigate("/main/profile")}
          className="bg-orange-500 text-white px-4 py-2 rounded-xl shadow"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
   <div className="min-h-screen 
bg-gradient-to-br from-black via-gray-900 to-green-900 
text-white p-8">

  {/* 🔥 Profile Hero Section */}
  <div className="bg-black/60 backdrop-blur-xl 
  border border-green-500/20 
  rounded-3xl p-10 shadow-xl">

    <div className="flex flex-col md:flex-row items-center gap-8">
      
      <img
        src={user.img}
        alt={user.name}
        className="w-32 h-32 rounded-full 
        border-4 border-orange-500 
        object-cover shadow-lg"
      />

      <div className="text-center md:text-left">
        <h2 className="text-4xl font-bold">
          {user.name}
        </h2>

        <p className="text-gray-400 mt-1">
          {user.role}
        </p>

        <p className="mt-3 text-lg">
          🎓 CGPA: <span className="text-green-400 font-semibold">{user.cgpa}</span>
        </p>

        <button
          onClick={() => navigate(`/main/edit/${user.id}`)}
          className="mt-5 bg-orange-500 hover:bg-orange-600 
          px-6 py-2 rounded-xl font-semibold 
          shadow-lg transition"
        >
          Edit Profile
        </button>
      </div>
    </div>
  </div>

  {/* 🧩 Main Content Grid */}
  <div className="grid md:grid-cols-2 gap-8 mt-10">

    {/* 💻 Skills Section */}
    <div className="bg-black/60 backdrop-blur-xl 
    border border-white/10 
    rounded-2xl p-6 shadow-lg">

      <h3 className="text-xl font-semibold mb-6">
        💻 Skills
      </h3>

      <div className="flex flex-wrap gap-3">
        {user.skills.map((skill, i) => (
          <span
            key={i}
            className="bg-orange-500/20 
            text-orange-400 
            px-4 py-1 rounded-full 
            text-sm font-medium 
            hover:bg-orange-500/30 
            transition"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>

    {/* 💼 Eligible Companies */}
    <div className="bg-black/60 backdrop-blur-xl 
    border border-white/10 
    rounded-2xl p-6 shadow-lg">

      <h3 className="text-xl font-semibold mb-6">
        💼 Eligible Companies
      </h3>

      <div className="space-y-4">
        {user.eligibleCompanies.map((company, i) => (
          <div
            key={i}
            className="flex justify-between items-center 
            p-4 bg-white/5 rounded-xl 
            hover:border-orange-500 
            border border-white/10 transition"
          >
            <span className="font-medium text-gray-300">
              {company}
            </span>

            <button className="bg-orange-500 
            hover:bg-orange-600 
            text-white px-4 py-1 
            text-sm rounded-lg transition">
              Apply
            </button>
          </div>
        ))}
      </div>
    </div>
  </div>

  {/* 📊 Performance Section */}
  <div className="mt-10 bg-black/60 backdrop-blur-xl 
  border border-white/10 
  rounded-2xl p-8 shadow-lg">

    <h3 className="text-xl font-semibold mb-8">
      📊 Performance Analytics
    </h3>

    <Chart />
  </div>

</div>
  );
};

export default ProfileDetails;