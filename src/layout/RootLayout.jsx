import React from "react";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar/Navbar";

const RootLayout = () => {
  return (
    <div className="h-full flex flex-col bg-[#f5f5f5]">
      <Navbar></Navbar>
      <div className="flex-1">
        <Outlet></Outlet>
      </div>
    </div>
  );
};

export default RootLayout;
