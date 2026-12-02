import React from "react";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
  ChefHat,
  Book,
  Users,
  Heart,
  Menu,
  FileText,
  Shield,
  FileTerminal,
} from "lucide-react";
import { useTheme } from "./ThemeContext";

const Footer = () => {
  const { isDarkMode } = useTheme();

  return (
    <footer
      className={`${
        isDarkMode
          ? "bg-gray-900"
          : "bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100"
      } w-full`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-16 pb-6 sm:pb-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4 sm:space-y-6">
            <div className="flex items-center justify-center sm:justify-start space-x-2">
              <ChefHat className="w-7 sm:w-8 lg:w-10 h-7 sm:h-8 lg:h-10 text-orange-500" />
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-orange-500">
                Ingrecipe
              </h2>
            </div>
            <p
              className={`text-sm sm:text-base lg:text-lg ${
                isDarkMode ? "text-gray-300" : "text-gray-600"
              } text-center sm:text-left`}
            >
              Discover, create, and share your favorite recipes with our growing
              culinary community. Join thousands of food enthusiasts in
              celebrating the joy of cooking.
            </p>
            <div className="flex space-x-3 sm:space-x-4 justify-center sm:justify-start">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className={`${
                    isDarkMode
                      ? "bg-gray-800 hover:bg-gray-700"
                      : "bg-white hover:shadow-md"
                  } p-2 rounded-full shadow hover:scale-110 transition-all duration-300`}
                >
                  <Icon className="w-4 sm:w-5 h-4 sm:h-5 text-orange-500" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <nav className="lg:col-span-2 text-center sm:text-left">
            <h3
              className={`text-base sm:text-lg font-semibold mb-4 sm:mb-6 ${
                isDarkMode ? "text-gray-100" : "text-gray-800"
              }`}
            >
              Explore
            </h3>
            <ul className="space-y-3 sm:space-y-4">
              {[
                { icon: Book, text: "Recipe Collection" },
                { icon: Users, text: "Community" },
                { icon: Heart, text: "Saved Recipes" },
              ].map(({ icon: Icon, text }, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className={`group inline-flex items-center gap-3 ${
                      isDarkMode
                        ? "text-gray-300 hover:text-orange-400"
                        : "text-gray-600 hover:text-orange-500"
                    } transition-colors text-sm sm:text-base`}
                  >
                    {Icon && (
                      <span
                        className={`p-1.5 sm:p-2 ${
                          isDarkMode
                            ? "bg-gray-800 group-hover:bg-gray-700"
                            : "bg-orange-100 group-hover:bg-orange-200"
                        } rounded-lg transition-colors`}
                      >
                        <Icon className="w-3 h-3 sm:w-4 sm:h-4" />
                      </span>
                    )}
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal Links */}
          <nav className="lg:col-span-2 text-center sm:text-left">
            <h3
              className={`text-base sm:text-lg font-semibold mb-4 sm:mb-6 ${
                isDarkMode ? "text-gray-100" : "text-gray-800"
              }`}
            >
              Legal
            </h3>
            <ul className="space-y-3 sm:space-y-4">
              {[
                { icon: FileText, text: "About Us" },
                { icon: Shield, text: "Privacy Policy" },
                { icon: FileTerminal, text: "Terms of Service" },
              ].map(({ icon: Icon, text }, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className={`group inline-flex items-center gap-3 ${
                      isDarkMode
                        ? "text-gray-300 hover:text-orange-400"
                        : "text-gray-600 hover:text-orange-500"
                    } transition-colors text-sm sm:text-base`}
                  >
                    {Icon && (
                      <span
                        className={`p-1.5 sm:p-2 ${
                          isDarkMode
                            ? "bg-gray-800 group-hover:bg-gray-700"
                            : "bg-orange-100 group-hover:bg-orange-200"
                        } rounded-lg transition-colors`}
                      >
                        <Icon className="w-3 h-3 sm:w-4 sm:h-4" />
                      </span>
                    )}
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Information */}
          <div className="lg:col-span-4 text-center sm:text-left">
            <h3
              className={`text-base sm:text-lg font-semibold mb-4 sm:mb-6 ${
                isDarkMode ? "text-gray-100" : "text-gray-800"
              }`}
            >
              Get in Touch
            </h3>
            <ul className="space-y-3 sm:space-y-4">
              {[
                {
                  icon: MapPin,
                  text: "123 Recipe Street, Foodie City, FC 12345",
                },
                { icon: Phone, text: "+1 (555) 123-4567" },
                { icon: Mail, text: "hello@ingrecipe.com" },
              ].map(({ icon: Icon, text }, index) => (
                <li
                  key={index}
                  className={`flex flex-col sm:flex-row items-center sm:items-start gap-2 ${
                    isDarkMode ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  <span
                    className={`p-1.5 sm:p-2 ${
                      isDarkMode ? "bg-gray-800" : "bg-orange-100"
                    } rounded-lg shrink-0`}
                  >
                    <Icon className="w-3 h-3 sm:w-4 sm:h-4 text-orange-500" />
                  </span>
                  <span className="text-sm sm:text-base">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className={`mt-8 sm:mt-12 pt-6 sm:pt-8 border-t ${
            isDarkMode ? "border-gray-700" : "border-gray-200"
          }`}
        >
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
            <p
              className={`text-xs sm:text-sm ${
                isDarkMode ? "text-gray-400" : "text-gray-600"
              } order-2 sm:order-1`}
            >
              © {new Date().getFullYear()} Ingrecipe. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 sm:gap-6 order-1 sm:order-2">
              {["Cookies", "Sitemap", "FAQs"].map((text, index) => (
                <a
                  key={index}
                  href="#"
                  className={`text-xs sm:text-sm ${
                    isDarkMode
                      ? "text-gray-400 hover:text-orange-400"
                      : "text-gray-600 hover:text-orange-500"
                  } transition-colors`}
                >
                  {text}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Menu Button - For smaller screens */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`fixed bottom-4 right-4 lg:hidden ${
            isDarkMode
              ? "bg-orange-600 hover:bg-orange-700"
              : "bg-orange-500 hover:bg-orange-600"
          } text-white p-3 rounded-full shadow-lg transition-colors`}
          aria-label="Scroll to top"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
