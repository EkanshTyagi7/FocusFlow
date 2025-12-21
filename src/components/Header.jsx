import React, { useState } from "react";
import logo from "../assets/logo.svg";
import { Sun, Moon } from "lucide-react";

const Header = () => {
  const [click, setClick] = useState(false);
  return (
    <div className="flex items-center justify-between py-4 px-8 min-h-18.75 bg-white border-b-2 border-gray-300">
      <div className="flex justify-center items-center gap-2">
        <div className="w-10 h-10">
          <img src={logo} alt="logo" />
        </div>
        <h1 className="text-2xl font-bold">FocusFlow</h1>
      </div>
      <button className="cursor-pointer" onClick={() => setClick(!click)}>
        {!click ? <Sun /> : <Moon />}
      </button>
    </div>
  );
};

export default Header;
