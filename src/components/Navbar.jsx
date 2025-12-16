import React, { useEffect, useState } from "react";
import { assets } from "../assets/assets";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);

  return (
    <div className="absolute top-0 w-full left-0 z-10">
      <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-2 lg:px-32 bg-transparent">
        <img src={assets.logo} alt="" />
        <ul className="hidden md:flex gap-7 text-white">
          <a href="#Header" className="cursor-pointer hover:text-gray-400">
            Home
          </a>
          <a href="#About" className="cursor-pointer hover:text-gray-400">
            About
          </a>
          <a href="#Projects" className="cursor-pointer hover:text-gray-400">
            Projects
          </a>
          <a
            href="#Testimonials"
            className="cursor-pointer hover:text-gray-400"
          >
            Testimonials
          </a>
        </ul>
        <div className="flex gap-1">
          <button className="hidden md:block bg-white px-8 py-2 rounded-l-full font-semibold cursor-pointer hover:bg-transparent hover:text-white hover:ring-2 ring-amber-100 duration-500">
            Sign In
          </button>
          <button className="hidden md:block bg-white px-8 py-2 rounded-r-full font-semibold cursor-pointer hover:bg-transparent hover:text-white hover:ring-2 ring-amber-100 duration-500">
            Sign Up
          </button>
          <img
            onClick={() => setMenuOpen(true)}
            src={assets.menu_icon}
            alt=""
            className="md:hidden w-7 cursor-pointer"
          />
        </div>
        {/* ----------Mobile Menu---------- */}
        <div
          className={`md:hidden fixed top-0 left-0 w-full bg-white/95 backdrop-blur-sm transition-all duration-300 ease-in-out ${
            menuOpen ? "h-screen opacity-100" : "h-0 opacity-0"
          } overflow-hidden`}
        >
          <div className="flex justify-between py-4 px-6 cursor-pointer">
            <img
              src={assets.logo}
              alt="Logo"
              class="invert md:invert-0 transition-all duration-300"
            ></img>
            <img
              onClick={() => setMenuOpen(false)}
              src={assets.cross_icon}
              alt=""
              className="w-6"
            />
          </div>
          <ul className="flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium">
            <a
              onClick={() => setMenuOpen(false)}
              href="#Header"
              className="px-4 py-2 inline-block rounded-full"
            >
              Home
            </a>
            <a
              onClick={() => setMenuOpen(false)}
              href="#About"
              className="px-4 py-2 inline-block rounded-full"
            >
              About
            </a>
            <a
              onClick={() => setMenuOpen(false)}
              href="#Projects"
              className="px-4 py-2 inline-block rounded-full"
            >
              Projects
            </a>
            <a
              onClick={() => setMenuOpen(false)}
              href="#Testimonials"
              className="px-4 py-2 inline-block rounded-full"
            >
              Testimonials
            </a>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
