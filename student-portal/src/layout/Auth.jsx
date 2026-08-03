import React, { useState } from "react";
import Login from "../Screens/Login";
import Register from "../Screens/Register";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="relative flex h-screen text-white overflow-hidden">

      {/* 🔥 Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>

      {/* Optional Glow Effect */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-lime-500/20 blur-[120px]"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-500/20 blur-[120px]"></div>

      {/* CONTENT WRAPPER */}
      <div className="relative flex w-full">

        {/* LEFT SECTION */}
        <div className="hidden md:flex w-1/2 flex-col justify-center px-16">

          <h4 className="text-lime-400 tracking-widest mb-4">
            WELCOME TO
          </h4>

          <h1 className="text-4xl font-bold mb-6 leading-tight">
            HireNet <br />
            <span className="text-lime-400">Portal</span>
          </h1>

          <p className="text-gray-400 mb-10">
            Connect with top recruiters, explore internships,
            and kickstart your dream career journey.
          </p>

          <div className="flex gap-6">
            <div className="border border-gray-700 px-6 py-4 rounded-xl backdrop-blur-md">
              <h2 className="text-lime-400 text-xl font-bold">200+</h2>
              <p className="text-sm text-gray-400">Companies</p>
            </div>

            <div className="border border-gray-700 px-6 py-4 rounded-xl backdrop-blur-md">
              <h2 className="text-lime-400 text-xl font-bold">5K+</h2>
              <p className="text-sm text-gray-400">Students</p>
            </div>

            <div className="border border-gray-700 px-6 py-4 rounded-xl backdrop-blur-md">
              <h2 className="text-lime-400 text-xl font-bold">95%</h2>
              <p className="text-sm text-gray-400">Placement Rate</p>
            </div>
          </div>

        </div>

        {/* 🔥 CENTER BORDER LINE */}
        <div className="hidden md:block w-[2px] bg-gradient-to-b from-transparent via-gray-300 to-transparent"></div>

        {/* RIGHT SECTION */}
        <div className="flex w-full md:w-1/2 items-center justify-center">
          <div className="bg-[#111]/80 backdrop-blur-lg p-10 rounded-2xl shadow-2xl w-96 border border-gray-800">

            {isLogin ? (
              <Login switchToRegister={() => setIsLogin(false)} />
            ) : (
              <Register switchToLogin={() => setIsLogin(true)} />
            )}

          </div>
        </div>

      </div>
    </div>
  );
};

export default Auth;