import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Search,
  ChefHat,
  Loader2,
  Utensils,
  Scale,
  Gauge,
  Apple,
  Cookie,
  Beef,
  RefreshCw,
} from "lucide-react";
import { useTheme } from "../../components/ThemeContext";

const DishAnalyzer = () => {
  const { isDarkMode } = useTheme();
  const [dishName, setDishName] = useState("");
  const [nutritionData, setNutritionData] = useState(null);
  const [randomDishes, setRandomDishes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  const apiKey = "95bda465360545639972f194c8e917db";

  const analyzeNutrition = async (e) => {
    e.preventDefault();
    setAnalyzing(true);
    setError(null);

    try {
      const response = await fetch(
        `https://api.spoonacular.com/recipes/guessNutrition?title=${encodeURIComponent(
          dishName
        )}&apiKey=${apiKey}`
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to analyze nutrition");
      }

      setNutritionData(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setAnalyzing(false);
    }
  };

  const getRandomDishes = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://api.spoonacular.com/recipes/random?number=6&apiKey=${apiKey}`
      );
      const data = await response.json();

      const dishesWithNutrition = await Promise.all(
        data.recipes.map(async (recipe) => {
          const nutritionResponse = await fetch(
            `https://api.spoonacular.com/recipes/${recipe.id}/nutritionWidget.json?apiKey=${apiKey}`
          );
          const nutritionData = await nutritionResponse.json();
          return { ...recipe, nutrition: nutritionData };
        })
      );

      setRandomDishes(dishesWithNutrition);
    } catch (error) {
      setError("Failed to load random dishes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getRandomDishes();
  }, []);

  return (
    <div
      className={`min-h-screen ${
        isDarkMode
          ? "bg-gray-900"
          : "bg-gradient-to-br from-orange-50 to-orange-100"
      } py-12 px-4 sm:px-6 lg:px-8`}
    >
      <div className="h-[60px]"></div>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <ChefHat className="h-16 w-16 mx-auto text-orange-500 mb-6" />
          <h1
            className={`text-4xl md:text-5xl font-bold ${
              isDarkMode ? "text-orange-400" : "text-orange-800"
            } mb-4`}
          >
            Dish Nutrition Analyzer
          </h1>
          <p
            className={`text-xl ${
              isDarkMode ? "text-orange-300" : "text-orange-700"
            }`}
          >
            Discover the nutritional content of any dish instantly
          </p>
        </div>

        <Card
          className={`mb-12 ${
            isDarkMode
              ? "border-gray-700 bg-gray-800"
              : "border-orange-200 bg-white"
          } shadow-xl hover:shadow-2xl transition-shadow duration-300`}
        >
          <CardHeader
            className={
              isDarkMode
                ? "bg-gray-700"
                : "bg-gradient-to-r from-orange-100 to-orange-200"
            }
          >
            <CardTitle
              className={`text-center text-2xl ${
                isDarkMode ? "text-orange-400" : "text-orange-800"
              }`}
            >
              Analyze Any Dish
            </CardTitle>
          </CardHeader>
          <CardContent
            className={`${isDarkMode ? "bg-gray-800" : "bg-white"} p-6`}
          >
            <form onSubmit={analyzeNutrition} className="space-y-6">
              <div className="relative">
                <Input
                  type="text"
                  value={dishName}
                  onChange={(e) => setDishName(e.target.value)}
                  placeholder="Enter dish name (e.g., Spaghetti Carbonara)"
                  className={`pl-12 py-3 text-lg ${
                    isDarkMode
                      ? "bg-gray-700 text-gray-100 border-gray-600"
                      : "border-orange-300"
                  } focus:border-orange-500 focus:ring-orange-500`}
                  required
                />
                <Search className="absolute left-4 top-4 h-6 w-6 text-orange-400" />
              </div>
              <Button
                type="submit"
                disabled={analyzing}
                className={`w-full py-3 text-lg ${
                  isDarkMode
                    ? "bg-orange-600 hover:bg-orange-700"
                    : "bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600"
                } text-white transition-all duration-300`}
              >
                {analyzing ? (
                  <Loader2 className="h-6 w-6 animate-spin mr-2" />
                ) : (
                  <Utensils className="h-6 w-6 mr-2" />
                )}
                {analyzing ? "Analyzing..." : "Analyze Nutrition"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {error && (
          <Alert
            variant="destructive"
            className={`mb-12 ${
              isDarkMode
                ? "bg-red-900 border-red-800 text-red-100"
                : "bg-red-50 border-red-200 text-red-800"
            }`}
          >
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {nutritionData && (
          <Card
            className={`mb-12 ${
              isDarkMode
                ? "border-gray-700 bg-gray-800"
                : "border-orange-200 bg-white"
            } shadow-xl`}
          >
            <CardHeader
              className={
                isDarkMode
                  ? "bg-gray-700"
                  : "bg-gradient-to-r from-orange-100 to-orange-200"
              }
            >
              <CardTitle
                className={`text-center text-2xl ${
                  isDarkMode ? "text-orange-400" : "text-orange-800"
                }`}
              >
                Nutrition Analysis for "{dishName}"
              </CardTitle>
            </CardHeader>
            <CardContent
              className={`${isDarkMode ? "bg-gray-800" : "bg-white"} p-6`}
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  {
                    icon: Gauge,
                    label: "Calories",
                    data: nutritionData.calories,
                  },
                  { icon: Beef, label: "Protein", data: nutritionData.protein },
                  { icon: Cookie, label: "Carbs", data: nutritionData.carbs },
                  { icon: Scale, label: "Fat", data: nutritionData.fat },
                ].map((item, index) => (
                  <div
                    key={index}
                    className={`p-6 ${
                      isDarkMode
                        ? "bg-gray-700"
                        : "bg-gradient-to-br from-orange-50 to-orange-100"
                    } rounded-xl text-center shadow-md`}
                  >
                    <item.icon className="h-8 w-8 mx-auto mb-3 text-orange-500" />
                    <div
                      className={`text-lg ${
                        isDarkMode ? "text-orange-300" : "text-orange-700"
                      } mb-1`}
                    >
                      {item.label}
                    </div>
                    <div
                      className={`text-2xl font-semibold ${
                        isDarkMode ? "text-orange-400" : "text-orange-900"
                      }`}
                    >
                      {item.data?.value || "N/A"}
                      <span className="text-sm ml-1">{item.data?.unit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="relative">
          <div className="flex justify-between items-center mb-8">
            <h2
              className={`text-3xl font-bold ${
                isDarkMode ? "text-orange-400" : "text-orange-800"
              }`}
            >
              Random Dishes
            </h2>
            <Button
              onClick={getRandomDishes}
              className={`${
                isDarkMode
                  ? "bg-orange-600 hover:bg-orange-700"
                  : "bg-orange-500 hover:bg-orange-600"
              } text-white`}
            >
              <RefreshCw className="h-5 w-5 mr-2" />
              Refresh Dishes
            </Button>
          </div>

          {loading ? (
            <div className="text-center py-16">
              <Loader2 className="h-12 w-12 animate-spin mx-auto text-orange-500 mb-6" />
              <p
                className={`text-xl ${
                  isDarkMode ? "text-orange-300" : "text-orange-700"
                }`}
              >
                Loading delicious dishes...
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {randomDishes.map((dish) => (
                <Card
                  key={dish.id}
                  className={`${
                    isDarkMode
                      ? "border-gray-700 bg-gray-800"
                      : "border-orange-200 bg-white"
                  } shadow-xl hover:shadow-2xl transition-shadow duration-300`}
                >
                  <CardContent
                    className={`p-6 ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
                  >
                    <img
                      src={dish.image}
                      alt={dish.title}
                      className="w-full h-56 object-cover rounded-lg mb-6 shadow-md"
                    />
                    <h3
                      className={`font-semibold text-xl ${
                        isDarkMode ? "text-orange-400" : "text-orange-800"
                      } mb-4 truncate`}
                    >
                      {dish.title}
                    </h3>
                    <div className="space-y-3">
                      {["Calories", "Protein", "Carbs", "Fat"].map(
                        (nutrient, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between text-base"
                          >
                            <span
                              className={
                                isDarkMode
                                  ? "text-orange-300"
                                  : "text-orange-600"
                              }
                            >
                              {nutrient}:
                            </span>
                            <span
                              className={`font-medium ${
                                isDarkMode
                                  ? "text-orange-400"
                                  : "text-orange-800"
                              }`}
                            >
                              {dish.nutrition?.[nutrient.toLowerCase()]}
                            </span>
                          </div>
                        )
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DishAnalyzer;
