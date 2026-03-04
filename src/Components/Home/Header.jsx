import React from "react";
import { BiSolidGrid } from "react-icons/bi";
import { BsFillInfoCircleFill } from "react-icons/bs";
import { RxAvatar } from "react-icons/rx";

export default function Header() {
  return (
    <header className="w-full bg-blue-600  text-white  flex items-center justify-between  py-2 px-4">
      <div className="flex item-center">
        <span className="text-3xl">
          <BiSolidGrid />
        </span>
        <h3 className="text-xl">Welcome To Microsoft Word</h3>
      </div>
      <div className="flex items-center gap-4 text-2xl">
      
        <RxAvatar />
        <BsFillInfoCircleFill />
      </div>
    </header>
  );
}
