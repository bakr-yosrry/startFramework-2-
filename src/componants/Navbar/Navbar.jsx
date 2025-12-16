import React from "react";
import { Link } from "react-router-dom";
import "./navbar.css";

export default function Navbar() {
  return (
    <>
      <nav className="fixed top-0 left-0 w-full bg-[#2c3e50] py-4 z-50">
        <div className="container mx-auto px-4 flex items-center justify-between">
         
          <Link to="/" className="text-white uppercase font-extrabold text-2xl">
            Start Framework
          </Link>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-white text-2xl"
          >
            <i className="fa-solid fa-bars"></i>
          </button>

          <div
            className={`
            w-full lg:w-auto lg:flex
            ${open ? "block" : "hidden"}
          `}
          >
            <ul className="flex flex-col lg:flex-row lg:items-center lg:space-x-6 mt-4 lg:mt-0">
              <li>
                <Link
                  to="/about"
                  className="block text-white uppercase font-bold mt-3 lg:mt-0 px-2 hover:text-teal-300 transition"
                >
                  about
                </Link>
              </li>

              <li>
                <Link
                  to="/portfolio"
                  className="block text-white uppercase font-bold mt-3 lg:mt-0 px-2 hover:text-teal-300 transition"
                >
                  portfolio
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="block text-white uppercase font-bold mt-3 lg:mt-0 px-2 hover:text-teal-300 transition"
                >
                  contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
