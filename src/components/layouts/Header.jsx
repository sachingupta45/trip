import React from "react";
import { MapPin } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";


const Header = () => {
  const navigate = useNavigate();

  const linkClasses = ({ isActive }) =>
    isActive
      ? "text-indigo-600 font-semibold border-b-2 border-indigo-600 pb-1"
      : "text-gray-700 hover:text-indigo-600";

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <MapPin className="w-8 h-8 text-indigo-600" />
            <span className="text-2xl font-bold text-gray-900">TripAI</span>
          </div>

          <nav className="hidden md:flex space-x-8">
            <NavLink to="/" className={linkClasses}>
              Home
            </NavLink>

            <NavLink to="/signin" className={linkClasses}>
              Sign In
            </NavLink>
            {/* <NavLink to="/features" className={linkClasses}>
              Features
            </NavLink>
            <NavLink to="/about" className={linkClasses}>
              About
            </NavLink>
            <NavLink to="/contact" className={linkClasses}>
              Contact
            </NavLink> */}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
