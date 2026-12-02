import React, { useState } from "react";
import { Play, Soup, ChefHat, Brain, Menu, X } from "lucide-react";
import { useTheme } from "../components/ThemeContext";
import CaloriesGuess from "./games/CaloriesGuess";
import IngredientGuessGame from "./games/IngredientGuessGame";
import KitchenRushGame from "./games/KitchenRussGame";
import RecipeMemoryGame from "./games/MemoryGame";

const FunZone = () => {
  const { isDarkMode } = useTheme();
  const [activeGame, setActiveGame] = useState("recipe-memory");
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeGame) {
      case "calories-guess":
        return <CaloriesGuess />;
      case "ingredient-guess":
        return <IngredientGuessGame />;
      case "kitchen-rush":
        return <KitchenRushGame />;
      case "recipe-memory":
        return <RecipeMemoryGame />;
      default:
        return <RecipeMemoryGame />;
    }
  };

  const NavButton = ({ id, icon: Icon, children }) => (
    <button
      onClick={() => {
        setActiveGame(id);
        setSidebarOpen(false);
      }}
      className={`flex items-center w-full p-3 rounded-lg transition-colors ${
        activeGame === id
          ? isDarkMode
            ? "bg-orange-500/10 text-orange-500"
            : "bg-orange-100 text-orange-600"
          : isDarkMode
          ? "text-gray-300 hover:bg-gray-800"
          : "text-gray-700 hover:bg-gray-100"
      }`}
    >
      <Icon className="w-5 h-5 mr-3" />
      <span>{children}</span>
    </button>
  );

  return (
    <>
      <div
        className={`min-h-screen pt-[60px] ${
          isDarkMode ? "bg-gray-900" : "bg-gray-100"
        }`}
      >
        {/* Mobile Header Bar */}

        <div
          className={`md:hidden fixed top-[60px] left-0 right-0 h-12 shadow-sm flex items-center px-4 z-40 ${
            isDarkMode
              ? "bg-gray-900 shadow-gray-800"
              : "bg-white shadow-gray-200"
          }`}
        >
          <button
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            className={`p-2 rounded-lg ${
              isDarkMode
                ? "hover:bg-gray-800 text-gray-300"
                : "hover:bg-gray-100 text-gray-600"
            }`}
          >
            {isSidebarOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
          <h2
            className={`ml-3 text-lg font-semibold ${
              isDarkMode ? "text-gray-100" : "text-gray-800"
            }`}
          >
            Fun Zone
          </h2>
        </div>

        <div className="flex relative pt-12 md:pt-0">
          {/* Overlay for mobile */}
          {isSidebarOpen && (
            <div
              className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
              onClick={() => setSidebarOpen(false)}
            />
          )}

          {/* Sidebar */}

          <nav
            className={`
            fixed md:static
            top-[132px] md:top-[60px]
            w-64 shadow-lg
            transition-transform duration-300 ease-in-out
            h-[calc(100vh-132px)] md:h-[calc(100vh-60px)]
            z-40
            overflow-y-auto
            ${
              isDarkMode
                ? "bg-gray-900 shadow-gray-800/50"
                : "bg-white shadow-gray-200"
            }
            ${
              isSidebarOpen
                ? "translate-x-0"
                : "-translate-x-full md:translate-x-0"
            }
          `}
          >
            <div className="p-4">
              <div className="h-[60px]"></div>
              <h2
                className={`text-2xl font-bold mb-6 hidden md:block ${
                  isDarkMode ? "text-gray-100" : "text-gray-800"
                }`}
              >
                Fun Zone
              </h2>
              <ul className="space-y-2">
                <li>
                  <NavButton id="recipe-memory" icon={Brain}>
                    Recipe Memory
                  </NavButton>
                </li>
                <li>
                  <NavButton id="ingredient-guess" icon={Soup}>
                    Ingredient Guess
                  </NavButton>
                </li>
                <li>
                  <NavButton id="kitchen-rush" icon={ChefHat}>
                    Kitchen Rush
                  </NavButton>
                </li>
                <li>
                  <NavButton id="calories-guess" icon={Play}>
                    Calories Guess
                  </NavButton>
                </li>
              </ul>
            </div>
          </nav>

          {/* Main Content */}
          <main
            className={`flex-1 p-4 md:h-[calc(100vh-60px)] overflow-y-auto ${
              isDarkMode ? "bg-gray-900" : "bg-gray-100"
            }`}
          >
            {/* <div className="h-[60px]"></div> */}
            {renderContent()}
          </main>
        </div>
      </div>
    </>
  );
};

export default FunZone;
