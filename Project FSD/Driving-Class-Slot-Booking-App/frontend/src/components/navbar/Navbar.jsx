// Navbar.jsx

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { BiSolidSun, BiSolidMoon } from "react-icons/bi";
import { HiMenuAlt3, HiMenuAlt1 } from "react-icons/hi";
import ResponsiveMenu from "./ResponsiveMenu"; // Ensure this file exists and is styled as needed
import "./Navbar.css";

const Navbar = ({ theme, setTheme }) => {
  const [showMenu, setShowMenu] = useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  const navLinks = [
    { id: 1, name: "HOME", link: "/" },
    { id: 2, name: "LEARNING", link: "/learning" },
    { id: 3, name: "LOGIN", link: "/login" },
  ];

  return (
    <div className={`relative z-10 shadow-md w-full ${theme === "dark" ? "bg-black text-white" : "bg-white text-black"} duration-300`}>
      <div className="container py-4 md:py-2">
        <div className="flex justify-between items-center">
          <div>
            <span className="text-3xl font-bold font-serif">DRIVVA</span>
          </div>
          <nav className="hidden md:block">
            <ul className="flex items-center gap-8">
              {navLinks.map(({ id, name, link }) => (
                <li key={id} className="py-4">
                  <Link
                    to={link}
                    className="text-lg font-medium hover:text-primary py-2 hover:border-b-2 hover:border-primary transition-colors duration-500"
                  >
                    {name}
                  </Link>
                </li>
              ))}
              {theme === "dark" ? (
                <BiSolidSun
                  onClick={() => setTheme("light")}
                  className="text-2xl cursor-pointer"
                />
              ) : (
                <BiSolidMoon
                  onClick={() => setTheme("dark")}
                  className="text-2xl cursor-pointer"
                />
              )}
            </ul>
          </nav>
          <div className="flex items-center gap-4 md:hidden">
            {theme === "dark" ? (
              <BiSolidSun
                onClick={() => setTheme("light")}
                className="text-2xl cursor-pointer"
              />
            ) : (
              <BiSolidMoon
                onClick={() => setTheme("dark")}
                className="text-2xl cursor-pointer"
              />
            )}
            {showMenu ? (
              <HiMenuAlt1
                onClick={toggleMenu}
                className="cursor-pointer"
                size={30}
              />
            ) : (
              <HiMenuAlt3
                onClick={toggleMenu}
                className="cursor-pointer"
                size={30}
              />
            )}
          </div>
        </div>
      </div>
      {showMenu && <ResponsiveMenu />}
    </div>
  );
};

export default Navbar;
