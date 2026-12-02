import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Loader2,
  ChefHat,
  Calendar,
  Apple,
  Filter,
  X,
  ChevronRight,
  Info,
  Clock,
  Users,
  UtensilsCrossed,
  Menu,
  Sun,
  Moon,
} from "lucide-react";
import { useTheme } from "../../components/ThemeContext";

const MealBox = () => {
  const { isDarkMode, toggleDarkMode } = useTheme();
  const [loading, setLoading] = useState(false);
  const [weekPlan, setWeekPlan] = useState(null);
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [showPreferences, setShowPreferences] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [preferences, setPreferences] = useState({
    calories: 2000,
    diet: "",
    excludeIngredients: "",
    intolerances: [],
    mealType: "all",
    cookingTime: 60,
    cuisineType: "any",
  });

  const dietOptions = [
    { value: "", label: "Any", icon: "🍴" },
    { value: "vegetarian", label: "Vegetarian", icon: "🥗" },
    { value: "vegan", label: "Vegan", icon: "🌱" },
    { value: "paleo", label: "Paleo", icon: "🥩" },
    { value: "ketogenic", label: "Ketogenic", icon: "🥑" },
    { value: "pescatarian", label: "Pescatarian", icon: "🐟" },
    { value: "mediterranean", label: "Mediterranean", icon: "🫒" },
    { value: "non-vegetarian", label: "Non-Vegetarian", icon: "🍖" },
  ];

  const intoleranceOptions = [
    { value: "Dairy", icon: "🥛" },
    { value: "Egg", icon: "🥚" },
    { value: "Gluten", icon: "🌾" },
    { value: "Peanut", icon: "🥜" },
    { value: "Seafood", icon: "🦐" },
    { value: "Soy", icon: "🫘" },
    { value: "Tree Nut", icon: "🌰" },
    { value: "Wheat", icon: "🌾" },
    { value: "Shellfish", icon: "🦞" },
    { value: "Sesame", icon: "⚪" },
  ];

  const cuisineOptions = [
    { value: "any", label: "Any Cuisine", icon: "🌎" },
    { value: "italian", label: "Italian", icon: "🍝" },
    { value: "mexican", label: "Mexican", icon: "🌮" },
    { value: "indian", label: "Indian", icon: "🍛" },
    { value: "chinese", label: "Chinese", icon: "🥢" },
    { value: "japanese", label: "Japanese", icon: "🍱" },
    { value: "thai", label: "Thai", icon: "🍜" },
    { value: "mediterranean", label: "Mediterranean", icon: "🫒" },
  ];

  const mealTypeOptions = [
    { value: "all", label: "All Meals", icon: "🍽️" },
    { value: "breakfast", label: "Breakfast", icon: "🍳" },
    { value: "main course", label: "Main Course", icon: "🍖" },
    { value: "side dish", label: "Side Dish", icon: "🥗" },
    { value: "dessert", label: "Dessert", icon: "🍰" },
    { value: "snack", label: "Snack", icon: "🥨" },
  ];

  useEffect(() => {
    const savedMealPlan = localStorage.getItem("weekMealPlan");
    const savedMealPlanTimestamp = localStorage.getItem(
      "weekMealPlanTimestamp"
    );

    if (savedMealPlan && savedMealPlanTimestamp) {
      const currentTime = new Date().getTime();
      const oneDayAgo = currentTime - 24 * 60 * 60 * 1000;

      if (parseInt(savedMealPlanTimestamp) > oneDayAgo) {
        try {
          const parsedMealPlan = JSON.parse(savedMealPlan);
          setWeekPlan(parsedMealPlan);
        } catch (error) {
          console.error("Error parsing saved meal plan:", error);
        }
      }
    }
  }, []);

  const handlePreferenceChange = (key, value) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleIntoleranceToggle = (intolerance) => {
    setPreferences((prev) => ({
      ...prev,
      intolerances: prev.intolerances.includes(intolerance)
        ? prev.intolerances.filter((i) => i !== intolerance)
        : [...prev.intolerances, intolerance],
    }));
  };

  const SPOONACULAR_API_KEY = "0e38b03b714240d5a7d1a9438e6c79fb";

  const generateMealPlan = async () => {
    setLoading(true);
    setShowPreferences(false);
    setWeekPlan(null);
    try {
      let url = `https://api.spoonacular.com/mealplanner/generate?apiKey=${SPOONACULAR_API_KEY}&timeFrame=week&targetCalories=${preferences.calories}`;

      if (preferences.diet) url += `&diet=${preferences.diet}`;
      if (preferences.excludeIngredients)
        url += `&exclude=${preferences.excludeIngredients}`;
      if (preferences.intolerances.length)
        url += `&intolerances=${preferences.intolerances.join(",")}`;
      if (preferences.mealType !== "all")
        url += `&type=${preferences.mealType}`;
      if (preferences.cuisineType !== "any")
        url += `&cuisine=${preferences.cuisineType}`;
      url += `&maxReadyTime=${preferences.cookingTime}`;

      console.log("API URL:", url);

      const response = await fetch(url);
      const data = await response.json();

      console.log("API Response:", data);

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch meal plan");
      }

      if (data.week) {
        localStorage.setItem("weekMealPlan", JSON.stringify(data.week));
        localStorage.setItem(
          "weekMealPlanTimestamp",
          new Date().getTime().toString()
        );

        setWeekPlan(data.week);
      } else {
        throw new Error("No meal plan data in the response");
      }
    } catch (error) {
      console.error("Error:", error);
      alert(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const clearSavedMealPlan = () => {
    localStorage.removeItem("weekMealPlan");
    localStorage.removeItem("weekMealPlanTimestamp");
    setWeekPlan(null);
  };

  const getMealDetails = async (mealId) => {
    try {
      const response = await fetch(
        `https://api.spoonacular.com/recipes/${mealId}/information?apiKey=${SPOONACULAR_API_KEY}&includeNutrition=true`
      );
      if (!response.ok) throw new Error("Failed to fetch meal details");
      const data = await response.json();
      setSelectedMeal(data);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div
      className={`min-h-screen ${
        isDarkMode
          ? "bg-gray-900 text-white"
          : "bg-gradient-to-br from-orange-50 to-orange-100 text-gray-900"
      }`}
    >
      <div className="h-[60px]"></div>
      <header
        className={`${
          isDarkMode ? "bg-gray-800/80" : "bg-white/80"
        } backdrop-blur-sm  top-0 z-50`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <h1
                className={`text-2xl font-bold ${
                  isDarkMode
                    ? "text-orange-400"
                    : "bg-gradient-to-r from-orange-400 to-orange-600 text-transparent bg-clip-text"
                }`}
              >
                Foodie Planner
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowPreferences(!showPreferences)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
                  isDarkMode
                    ? "bg-gray-700 text-gray-300"
                    : "bg-orange-100 text-orange-600"
                } hover:bg-opacity-80 transition-colors`}
              >
                <Filter className="h-4 w-4" />
                <span className="text-sm">Preferences</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Preferences Panel */}
      <div
        className={`fixed inset-y-0 right-0 w-full sm:w-96 ${
          isDarkMode ? "bg-gray-800" : "bg-white"
        } shadow-2xl transform transition-transform duration-300 z-50 ${
          showPreferences ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="h-full overflow-y-auto px-6 py-8">
          <div className="flex justify-between items-center mb-8">
            <h2
              className={`text-2xl font-semibold ${
                isDarkMode ? "text-orange-400" : "text-orange-600"
              }`}
            >
              Preferences
            </h2>
            <button
              onClick={() => setShowPreferences(false)}
              className={`p-2 ${
                isDarkMode ? "hover:bg-gray-700" : "hover:bg-orange-100"
              } rounded-full`}
            >
              <X
                className={`h-5 w-5 ${
                  isDarkMode ? "text-gray-300" : "text-orange-400"
                }`}
              />
            </button>
          </div>

          <div className="space-y-8">
            {/* Preferences content */}
            {/* ... (Include all your preference options here, adjusting styles for dark mode) */}

            {/* Calories Target */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Daily Calories Target
              </label>
              <div className="relative">
                <input
                  type="range"
                  min="1000"
                  max="5000"
                  step="100"
                  value={preferences.calories}
                  onChange={(e) =>
                    handlePreferenceChange("calories", e.target.value)
                  }
                  className="w-full h-2 bg-orange-200 dark:bg-orange-900 rounded-lg appearance-none cursor-pointer"
                />
                <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-orange-400 text-white px-2 py-1 rounded text-sm">
                  {preferences.calories} cal
                </span>
              </div>
            </div>

            {/* Cooking Time */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Maximum Cooking Time (minutes)
              </label>
              <div className="relative">
                <input
                  type="range"
                  min="15"
                  max="120"
                  step="15"
                  value={preferences.cookingTime}
                  onChange={(e) =>
                    handlePreferenceChange("cookingTime", e.target.value)
                  }
                  className="w-full h-2 bg-orange-200 dark:bg-orange-900 rounded-lg appearance-none cursor-pointer"
                />
                <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-orange-400 text-white px-2 py-1 rounded text-sm">
                  {preferences.cookingTime} min
                </span>
              </div>
            </div>

            {/* Diet Preference */}
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Diet Preference
              </label>
              <div className="grid grid-cols-2 gap-3">
                {dietOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handlePreferenceChange("diet", option.value)}
                    className={`p-3 rounded-lg border-2 text-left transition-all ${
                      preferences.diet === option.value
                        ? "border-orange-400 bg-orange-50 dark:bg-orange-900/50"
                        : "border-gray-200 dark:border-gray-700 hover:border-orange-300 dark:hover:border-orange-600"
                    }`}
                  >
                    <span className="text-xl mb-1">{option.icon}</span>
                    <span className="block text-sm dark:text-gray-300">
                      {option.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Cuisine Type */}
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Cuisine Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                {cuisineOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() =>
                      handlePreferenceChange("cuisineType", option.value)
                    }
                    className={`p-3 rounded-lg border-2 text-left transition-all ${
                      preferences.cuisineType === option.value
                        ? "border-orange-400 bg-orange-50 dark:bg-orange-900/50"
                        : "border-gray-200 dark:border-gray-700 hover:border-orange-300 dark:hover:border-orange-600"
                    }`}
                  >
                    <span className="text-xl mb-1">{option.icon}</span>
                    <span className="block text-sm dark:text-gray-300">
                      {option.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Meal Type */}
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Meal Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                {mealTypeOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() =>
                      handlePreferenceChange("mealType", option.value)
                    }
                    className={`p-3 rounded-lg border-2 text-left transition-all ${
                      preferences.mealType === option.value
                        ? "border-orange-400 bg-orange-50 dark:bg-orange-900/50"
                        : "border-gray-200 dark:border-gray-700 hover:border-orange-300 dark:hover:border-orange-600"
                    }`}
                  >
                    <span className="text-xl mb-1">{option.icon}</span>
                    <span className="block text-sm dark:text-gray-300">
                      {option.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Intolerances */}
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Food Intolerances
              </label>
              <div className="grid grid-cols-2 gap-3">
                {intoleranceOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleIntoleranceToggle(option.value)}
                    className={`p-3 rounded-lg border-2 text-left transition-all ${
                      preferences.intolerances.includes(option.value)
                        ? "border-orange-400 bg-orange-50 dark:bg-orange-900/50"
                        : "border-gray-200 dark:border-gray-700 hover:border-orange-300 dark:hover:border-orange-600"
                    }`}
                  >
                    <span className="text-xl mb-1">{option.icon}</span>
                    <span className="block text-sm dark:text-gray-300">
                      {option.value}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Excluded Ingredients */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Exclude Ingredients
              </label>
              <input
                type="text"
                value={preferences.excludeIngredients}
                onChange={(e) =>
                  handlePreferenceChange("excludeIngredients", e.target.value)
                }
                placeholder="e.g., mushrooms, olives (comma-separated)"
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent dark:bg-gray-800 dark:border-gray-700"
              />
            </div>

            {/* Generate Button */}
            <button
              onClick={generateMealPlan}
              disabled={loading}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-orange-400 to-orange-600 dark:from-orange-600 dark:to-orange-800 text-white font-medium hover:from-orange-500 hover:to-orange-700 transition-colors disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin mx-auto" />
              ) : (
                "Generate Meal Plan"
              )}
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!weekPlan && !loading && (
          <div className="text-center py-16">
            <ChefHat
              className={`h-16 w-16 mx-auto ${
                isDarkMode ? "text-orange-400" : "text-orange-400"
              } mb-4`}
            />
            <h2
              className={`text-2xl font-semibold ${
                isDarkMode ? "text-gray-100" : "text-gray-700"
              } mb-2`}
            >
              Ready to Plan Your Meals?
            </h2>
            <p
              className={`${
                isDarkMode ? "text-gray-300" : "text-gray-500"
              } mb-8`}
            >
              Customize your preferences and generate a personalized meal plan.
            </p>
            <button
              onClick={() => setShowPreferences(true)}
              className={`inline-flex items-center space-x-2 px-6 py-3 rounded-lg ${
                isDarkMode
                  ? "bg-orange-500 hover:bg-orange-600"
                  : "bg-orange-400 hover:bg-orange-500"
              } text-white transition-colors`}
            >
              <Filter className="h-5 w-5" />
              <span>Set Preferences</span>
            </button>
          </div>
        )}

        {loading && (
          <div className="text-center py-16">
            <Loader2
              className={`h-12 w-12 animate-spin mx-auto ${
                isDarkMode ? "text-orange-400" : "text-orange-400"
              } mb-4`}
            />
            <p className={isDarkMode ? "text-gray-300" : "text-gray-600"}>
              Crafting your perfect meal plan...
            </p>
          </div>
        )}

        {weekPlan && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(weekPlan).map(([day, meals]) => (
                <Card
                  key={day}
                  className={`overflow-hidden hover:shadow-lg transition-shadow ${
                    isDarkMode ? "bg-gray-800" : "bg-white"
                  }`}
                >
                  <CardContent className="p-6">
                    <h3
                      className={`text-lg font-semibold ${
                        isDarkMode ? "text-gray-100" : "text-gray-800"
                      } mb-4 capitalize`}
                    >
                      {day}
                    </h3>
                    <div className="space-y-4">
                      {meals.meals.map((meal) => (
                        <button
                          key={meal.id}
                          onClick={() => getMealDetails(meal.id)}
                          className={`w-full text-left p-4 rounded-lg ${
                            isDarkMode
                              ? "bg-gray-700 hover:bg-gray-600"
                              : "bg-white hover:border-orange-300"
                          } border transition-colors group`}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <h4
                                className={`font-medium ${
                                  isDarkMode
                                    ? "text-gray-100 group-hover:text-orange-400"
                                    : "text-gray-800 group-hover:text-orange-400"
                                } transition-colors`}
                              >
                                {meal.title}
                              </h4>
                              <div
                                className={`flex items-center space-x-4 mt-2 text-sm ${
                                  isDarkMode ? "text-gray-400" : "text-gray-500"
                                }`}
                              >
                                <div className="flex items-center space-x-1">
                                  <Clock className="h-4 w-4" />
                                  <span>{meal.readyInMinutes}min</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Users className="h-4 w-4" />
                                  <span>{meal.servings} servings</span>
                                </div>
                              </div>
                            </div>
                            <ChevronRight
                              className={`h-5 w-5 ${
                                isDarkMode
                                  ? "text-gray-400 group-hover:text-orange-400"
                                  : "text-gray-400 group-hover:text-orange-400"
                              } transition-colors`}
                            />
                          </div>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            {weekPlan && (
              <div className="text-center mt-4">
                <button
                  onClick={clearSavedMealPlan}
                  className={`text-sm ${
                    isDarkMode
                      ? "text-red-400 hover:text-red-300"
                      : "text-red-500 hover:underline"
                  }`}
                >
                  Clear Saved Meal Plan
                </button>
              </div>
            )}
          </div>
        )}

        {/* Meal Details Modal */}
        {selectedMeal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div
              className={`${
                isDarkMode ? "bg-gray-800" : "bg-white"
              } rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto`}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <h2
                    className={`text-2xl font-semibold ${
                      isDarkMode ? "text-gray-100" : "text-gray-800"
                    }`}
                  >
                    {selectedMeal.title}
                  </h2>
                  <button
                    onClick={() => setSelectedMeal(null)}
                    className={`p-2 ${
                      isDarkMode ? "hover:bg-gray-700" : "hover:bg-orange-100"
                    } rounded-full`}
                  >
                    <X
                      className={`h-5 w-5 ${
                        isDarkMode ? "text-gray-300" : "text-orange-400"
                      }`}
                    />
                  </button>
                </div>

                {selectedMeal.image && (
                  <img
                    src={selectedMeal.image}
                    alt={selectedMeal.title}
                    className="w-full h-64 object-cover rounded-lg mb-6"
                  />
                )}

                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div
                    className={`text-center p-3 ${
                      isDarkMode ? "bg-gray-700" : "bg-orange-50"
                    } rounded-lg`}
                  >
                    <Clock
                      className={`h-5 w-5 mx-auto mb-1 ${
                        isDarkMode ? "text-orange-400" : "text-orange-400"
                      }`}
                    />
                    <span
                      className={`block text-sm ${
                        isDarkMode ? "text-gray-300" : "text-gray-600"
                      }`}
                    >
                      Ready in
                    </span>
                    <span className="font-medium">
                      {selectedMeal.readyInMinutes}min
                    </span>
                  </div>
                  <div
                    className={`text-center p-3 ${
                      isDarkMode ? "bg-gray-700" : "bg-orange-50"
                    } rounded-lg`}
                  >
                    <Users
                      className={`h-5 w-5 mx-auto mb-1 ${
                        isDarkMode ? "text-orange-400" : "text-orange-400"
                      }`}
                    />
                    <span
                      className={`block text-sm ${
                        isDarkMode ? "text-gray-300" : "text-gray-600"
                      }`}
                    >
                      Servings
                    </span>
                    <span className="font-medium">{selectedMeal.servings}</span>
                  </div>
                  <div
                    className={`text-center p-3 ${
                      isDarkMode ? "bg-gray-700" : "bg-orange-50"
                    } rounded-lg`}
                  >
                    <UtensilsCrossed
                      className={`h-5 w-5 mx-auto mb-1 ${
                        isDarkMode ? "text-orange-400" : "text-orange-400"
                      }`}
                    />
                    <span
                      className={`block text-sm ${
                        isDarkMode ? "text-gray-300" : "text-gray-600"
                      }`}
                    >
                      Calories
                    </span>
                    <span className="font-medium">
                      {Math.round(
                        selectedMeal.nutrition?.nutrients?.[0]?.amount || 0
                      )}
                    </span>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3
                      className={`text-lg font-semibold mb-3 ${
                        isDarkMode ? "text-gray-100" : "text-gray-800"
                      }`}
                    >
                      Ingredients
                    </h3>
                    <ul className="list-disc pl-5 space-y-2">
                      {selectedMeal.extendedIngredients?.map((ingredient) => (
                        <li
                          key={ingredient.id}
                          className={
                            isDarkMode ? "text-gray-300" : "text-gray-600"
                          }
                        >
                          {ingredient.original}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3
                      className={`text-lg font-semibold mb-3 ${
                        isDarkMode ? "text-gray-100" : "text-gray-800"
                      }`}
                    >
                      Instructions
                    </h3>
                    <ol className="list-decimal pl-5 space-y-4">
                      {selectedMeal.analyzedInstructions?.[0]?.steps?.map(
                        (step) => (
                          <li
                            key={step.number}
                            className={
                              isDarkMode ? "text-gray-300" : "text-gray-600"
                            }
                          >
                            {step.step}
                          </li>
                        )
                      )}
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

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
  );
};

export default MealBox;
