"use client"
import Image from "next/image";
import { useEffect } from "react";

export default function Home() {

  return (
    <>
      <header className="flex relative z-50 justify-between items-center px-20 group  h-20   transition-all duration-[2s] shadow-[0px_0px_10px_1px_rgba(255,255,255,0.3)] w-[50%] my-10 mx-auto rounded-full">
        <div className="bg-gradient-to-r to-white flex w-[10%] group-hover:from-red-500 opacity-10  left-0 absolute z-20 justify-between transition-all duration-[3s]  rounded-full group-hover:w-[100%] items-center h-20 shadow-[0px_0px_10px_1px_rgba(255,255,255,0.3)]">
        </div>
        <div className="h-12  w-12 relative z-50 rounded-full transition-all duration-[1s] bg-gradient-to-bl to-gray-100   from-red-600 "></div>
        <div className="text-white relative z-50 flex gap-20 text-lg  transition-all duration-[1s] ">
          <a href="#" className="cursor-pointer">Home</a>
          <a href="#" className="cursor-pointer">About</a>
          <a href="#" className="cursor-pointer">Contact</a>
        </div>
        <div className="flex left-0 bg-[rgba(0,0,0,0)] justify-between absolute px-20 items-center z-20 group-hover:rotate-180 h-20   transition-all duration-[3s] hover:shadow-[0px_0px_20px_10px_rgba(255,255,255,0.3)] w-[100%]  rounded-full">
        </div>
      </header>
    </>
  );
}
