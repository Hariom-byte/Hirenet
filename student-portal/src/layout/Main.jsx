import React from 'react'
import Sidebar from '../component/Sidebar'
import Navbar from '../component/Navbar'
import { Outlet } from "react-router";
import { Navigate } from "react-router";

const Main = () => {

     const isAuth = localStorage.getItem("isAuth");

      if (!isAuth) {
         return <Navigate to="/" />; // 🔥 not logged in → auth
       }
  return (
     <div className="flex h-screen overflow-hidden">
      
      <Sidebar />

      <div className="flex-1 flex flex-col">
        
        <Navbar />

        
       <div className="flex-1 overflow-y-auto p-6">
          <Outlet /> 
        </div>

      </div>
    </div>
  )
}

export default Main
