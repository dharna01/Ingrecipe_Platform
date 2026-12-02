import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { ChefHat, Menu, X, Sun, Moon, User } from "lucide-react";
import { useTheme } from "./ThemeContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { isDarkMode, toggleDarkMode } = useTheme();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuthStatus = () => {
      const authStatus = localStorage.getItem("isAuthenticated");
      setIsAuthenticated(!!authStatus);
    };

    checkAuthStatus();
    // Add event listener for auth changes
    window.addEventListener("storage", checkAuthStatus);

    return () => {
      window.removeEventListener("storage", checkAuthStatus);
    };
  }, []); // Empty dependency array to run only on mount and unmount

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsDropdownOpen(false);
    localStorage.removeItem("token");
    localStorage.removeItem("isAuthenticated");
    // Dispatch storage event to notify other components
    window.dispatchEvent(new Event("storage"));
    navigate("/");
  };

  const getLinkClass = ({ isActive }) => {
    return `${
      isActive ? "text-orange-500" : "dark:text-gray-100 text-gray-700"
    } 
    hover:text-orange-500 px-3 py-2 rounded-md text-sm font-medium`;
  };

  const getMobileLinkClass = ({ isActive }) => {
    return `${
      isActive ? "text-orange-500" : "dark:text-gray-100 text-gray-700"
    } 
    block hover:text-orange-500 px-3 py-2 rounded-md text-base font-medium`;
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 backdrop-blur-md bg-white/30 dark:bg-gray-900/30 
    border-b border-white/20 dark:border-gray-700/30 shadow-lg z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand - Always visible */}
          <div className="flex-shrink-0 flex items-center">
            <ChefHat className="h-8 w-8 text-orange-500" />
            <span className="ml-2 text-2xl font-bold text-gray-800 dark:text-white">
              <NavLink to="/">Ingrecipe</NavLink>
            </span>
          </div>

          {/* Desktop Navigation - Only visible when authenticated */}
          {isAuthenticated && (
            <div className="hidden md:flex items-center justify-center flex-1 space-x-8">
              <NavLink to="/" className={getLinkClass}>
                Home
              </NavLink>
              <NavLink to="/recipe-search" className={getLinkClass}>
                Recipe Search
              </NavLink>
              <NavLink to="/meal-planner" className={getLinkClass}>
                Meal Planner
              </NavLink>
              <NavLink to="/dish-analyzer" className={getLinkClass}>
                Dish Analyzer
              </NavLink>
              <NavLink to="/fun-zone" className={getLinkClass}>
                Games
              </NavLink>
            </div>
          )}

          {/* Theme Toggle and Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Theme Toggle - Always visible */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg text-gray-700 dark:text-gray-100 
              hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
            >
              {isDarkMode ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>

            {/* Conditional rendering based on authentication */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={toggleDropdown}
                  className="flex items-center space-x-2 p-2 rounded-lg text-gray-700 dark:text-gray-100 
                  hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
                >
                  <User className="h-5 w-5" />
                </button>
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5">
                    <NavLink
                      to="/my-profile"
                      className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      Profile
                    </NavLink>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex space-x-2">
                <NavLink
                  to="/login"
                  className="text-gray-700 dark:text-gray-100 px-4 py-2 rounded-lg 
                  hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
                >
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  className="bg-orange-500 text-white px-4 py-2 rounded-lg 
                  hover:bg-orange-600 transition-colors duration-200"
                >
                  Sign Up
                </NavLink>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Theme Toggle - Always visible */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg text-gray-700 dark:text-gray-100 
              hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
            >
              {isDarkMode ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>

            {/* Only show hamburger menu when authenticated */}
            {isAuthenticated && (
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-md 
                text-gray-700 dark:text-gray-100 hover:text-orange-500 focus:outline-none"
              >
                {isOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu - Only render when authenticated */}
      {isAuthenticated && isOpen && (
        <div className="md:hidden">
          <div
            className="px-2 pt-2 pb-3 space-y-1 backdrop-blur-md 
          bg-white/30 dark:bg-gray-900/30"
          >
            <NavLink to="/" className={getMobileLinkClass}>
              Home
            </NavLink>
            <NavLink to="/recipe-search" className={getMobileLinkClass}>
              Recipe Search
            </NavLink>
            <NavLink to="/meal-planner" className={getMobileLinkClass}>
              Meal Planner
            </NavLink>
            <NavLink to="/dish-analyzer" className={getMobileLinkClass}>
              Dish Analyzer
            </NavLink>
            <NavLink to="/fun-zone" className={getMobileLinkClass}>
              Games
            </NavLink>
            <NavLink to="/my-profile" className={getMobileLinkClass}>
              Profile
            </NavLink>
            <button
              onClick={handleLogout}
              className="w-full text-left px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-100 
              hover:text-orange-500"
            >
              Logout
            </button>
          </div>
        </div>
      )}

      {/* Mobile Auth Buttons - Only show when not authenticated */}
      {!isAuthenticated && (
        <div className="md:hidden px-2 pt-2 pb-3 space-y-2">
          <NavLink
            to="/login"
            className="block w-full text-center text-gray-700 dark:text-gray-100 px-4 py-2 rounded-lg 
            hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
          >
            Login
          </NavLink>
          <NavLink
            to="/register"
            className="block w-full text-center bg-orange-500 text-white px-4 py-2 rounded-lg 
            hover:bg-orange-600 transition-colors duration-200"
          >
            Sign Up
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
