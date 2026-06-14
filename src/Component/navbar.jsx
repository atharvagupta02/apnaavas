import React from "react";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "./photos/logo.png";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logo}
              alt="Apna Aavaas"
              className="h-20 w-auto"
            />
          </Link>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            <Link
              to="/buy"
              className="text-[15px] font-medium text-slate-600 hover:text-blue-700 transition"
            >
              Buy
            </Link>

            <Link
              to="/Rent"
              className="text-[15px] font-medium text-slate-600 hover:text-blue-700 transition"
            >
              Rent
            </Link>

            <Link
              to="/commercial"
              className="text-[15px] font-medium text-slate-600 hover:text-blue-700 transition"
            >
              Commercial
            </Link>

            <Link
              to="/projects"
              className="text-[15px] font-medium text-slate-600 hover:text-blue-700 transition"
            >
              Projects
            </Link>


          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link
              to="/Contact"
              className="hidden md:flex px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition"
            >
              Post Property
            </Link>

            <Link
              to="/login"
              className="px-5 py-2.5 rounded-lg border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 transition"
            >
              Login
            </Link>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Navbar;