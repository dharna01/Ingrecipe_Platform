import React, { useState, useEffect } from "react";
import { Heart, Search, Filter, X, Info } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Progress } from "@/components/ui/progress";
import { useTheme } from "../../components/ThemeContext";

const API_KEY = "437dd801bb864af7b610d17e3ff9a806";

const RecipeSPOON = () => {
  const { isDarkMode } = useTheme();
  const [recipes, setRecipes] = useState([]);
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    cuisine: "",
    diet: "",
    intolerances: "",
    type: "",
    maxReadyTime: "",
  });
  const [activeTab, setActiveTab] = useState("all");

  const cuisineTypes = [
    "Italian",
    "Mexican",
    "Indian",
    "Chinese",
    "American",
    "Thai",
    "Japanese",
    "French",
    "Mediterranean",
    "Greek",
    "Spanish",
    "Korean",
  ];

  const dietTypes = [
    "Vegetarian",
    "Vegan",
    "Gluten Free",
    "Ketogenic",
    "Paleo",
    "Pescetarian",
    "Whole30",
    "Low FODMAP",
  ];

  const intoleranceTypes = [
    "Dairy",
    "Egg",
    "Gluten",
    "Peanut",
    "Seafood",
    "Shellfish",
    "Soy",
    "Tree Nut",
    "Wheat",
  ];

  const mealTypes = [
    "Main Course",
    "Side Dish",
    "Dessert",
    "Appetizer",
    "Salad",
    "Bread",
    "Breakfast",
    "Soup",
    "Beverage",
    "Snack",
  ];

  const cookingTimes = ["15 minutes", "30 minutes", "45 minutes", "60 minutes"];

  useEffect(() => {
    fetchRandomRecipes();
    const savedFavorites = localStorage.getItem("favorites");
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (searchQuery || Object.values(activeFilters).some(filter => filter !== "")) {
      searchRecipes();
    }
  }, [activeFilters]);

  const fetchRandomRecipes = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.spoonacular.com/recipes/random?apiKey=${API_KEY}&number=9`
      );
      const data = await response.json();
      setRecipes(data.recipes);
    } catch (error) {
      console.error("Error fetching recipes:", error);
    }
    setLoading(false);
  };

  const searchRecipes = async () => {
    setLoading(true);
    const filters = {
      ...(activeFilters.cuisine && { cuisine: activeFilters.cuisine }),
      ...(activeFilters.diet && { diet: activeFilters.diet }),
      ...(activeFilters.intolerances && {
        intolerances: activeFilters.intolerances,
      }),
      ...(activeFilters.type && { type: activeFilters.type }),
      ...(activeFilters.maxReadyTime && {
        maxReadyTime: activeFilters.maxReadyTime.split(" ")[0],
      }),
    };

    const queryParams = new URLSearchParams({
      apiKey: API_KEY,
      query: searchQuery,
      addRecipeInformation: true,
      number: 9,
      ...filters,
    }).toString();

    try {
      const response = await fetch(
        `https://api.spoonacular.com/recipes/complexSearch?${queryParams}`
      );
      const data = await response.json();
      setRecipes(data.results);
    } catch (error) {
      console.error("Error searching recipes:", error);
    }
    setLoading(false);
  };

  const getRecipeDetails = async (id) => {
    try {
      const [recipeResponse, nutritionResponse] = await Promise.all([
        fetch(
          `https://api.spoonacular.com/recipes/${id}/information?apiKey=${API_KEY}`
        ),
        fetch(
          `https://api.spoonacular.com/recipes/${id}/nutritionWidget.json?apiKey=${API_KEY}`
        ),
      ]);

      const recipeData = await recipeResponse.json();
      const nutritionData = await nutritionResponse.json();

      const nutrients = [
        {
          name: "Calories",
          amount: parseFloat(nutritionData.calories),
          unit: "kcal",
          dailyNeeds: 2000,
        },
        {
          name: "Protein",
          amount: parseFloat(nutritionData.protein),
          unit: "g",
          dailyNeeds: 50,
        },
        {
          name: "Carbohydrates",
          amount: parseFloat(nutritionData.carbs),
          unit: "g",
          dailyNeeds: 300,
        },
        {
          name: "Fat",
          amount: parseFloat(nutritionData.fat),
          unit: "g",
          dailyNeeds: 65,
        },
        ...nutritionData.good.map((nutrient) => ({
          name: nutrient.title,
          amount: parseFloat(nutrient.amount),
          unit: nutrient.unit,
          dailyNeeds:
            (nutrient.percentOfDailyNeeds * 100) / parseFloat(nutrient.amount),
        })),
        ...nutritionData.bad.map((nutrient) => ({
          name: nutrient.title,
          amount: parseFloat(nutrient.amount),
          unit: nutrient.unit,
          dailyNeeds:
            (nutrient.percentOfDailyNeeds * 100) / parseFloat(nutrient.amount),
        })),
      ];

      setSelectedRecipe({
        ...recipeData,
        nutrition: { nutrients },
      });
    } catch (error) {
      console.error("Error fetching recipe details:", error);
    }
  };

  const toggleFavorite = (recipe) => {
    if (favorites.some((fav) => fav.id === recipe.id)) {
      setFavorites(favorites.filter((fav) => fav.id !== recipe.id));
    } else {
      setFavorites([...favorites, recipe]);
    }
  };

  const FilterSection = ({ title, options, filterKey }) => (
    <div className="mb-6">
      <h3 className={`text-lg font-semibold mb-2 ${
        isDarkMode ? "text-gray-200" : "text-gray-800"
      }`}>
        {title}
      </h3>
      <div className="space-y-2">
        {options.map((option) => (
          <Button
            key={option}
            variant={activeFilters[filterKey] === option ? "secondary" : "ghost"}
            className={`w-full justify-start ${
              isDarkMode ? "text-gray-200 hover:bg-gray-700" : ""
            }`}
            onClick={() => {
              setActiveFilters((prev) => ({
                ...prev,
                [filterKey]: prev[filterKey] === option ? "" : option,
              }));
            }}
          >
            {option}
          </Button>
        ))}
      </div>
    </div>
  );

  const RecipeCard = ({ recipe }) => (
    <Card
      className={`transform transition-all duration-300 hover:scale-105 ${
        isDarkMode ? "bg-gray-800 border-gray-700" : ""
      }`}
    >
      <CardHeader className="relative p-0">
        <img
          src={recipe.image || "/api/placeholder/400/300"}
          alt={recipe.title}
          className="w-full h-48 object-cover rounded-t-lg"
        />
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(recipe);
          }}
        >
          <Heart
            className={`h-6 w-6 ${
              favorites.some((fav) => fav.id === recipe.id)
                ? "fill-red-500 text-red-500"
                : isDarkMode
                ? "text-gray-300"
                : "text-gray-500"
            }`}
          />
        </Button>
      </CardHeader>
      <CardContent className="p-4">
        <CardTitle
          className={`text-lg mb-2 line-clamp-2 ${
            isDarkMode ? "text-gray-200" : ""
          }`}
        >
          {recipe.title}
        </CardTitle>
        <CardDescription
          className={`line-clamp-2 ${isDarkMode ? "text-gray-400" : ""}`}
        >
          {recipe.summary?.replace(/<[^>]*>/g, "")}
        </CardDescription>
        <Button
          className={`mt-4 w-full ${
            isDarkMode ? "bg-orange-600 hover:bg-orange-700" : ""
          }`}
          onClick={() => getRecipeDetails(recipe.id)}
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  );

  const NutritionCard = ({ nutrient }) => (
    <Card
      className={`text-center p-2 ${
        isDarkMode ? "bg-gray-800 border-gray-700 text-gray-200" : ""
      }`}
    >
      <p className="font-semibold">{nutrient.name}</p>
      <p>
        {nutrient.amount}
        {nutrient.unit}
      </p>
    </Card>
  );

  const MacronutrientBar = ({ macros }) => {
    const total = macros.protein + macros.carbs + macros.fat;
    const proteinPercentage = (macros.protein / total) * 100;
    const carbsPercentage = (macros.carbs / total) * 100;
    const fatPercentage = (macros.fat / total) * 100;

    return (
      <div className="w-full h-4 flex rounded-full overflow-hidden">
        <div
          className="bg-blue-500"
          style={{ width: `${proteinPercentage}%` }}
          title={`Protein: ${macros.protein}g`}
        />
        <div
          className="bg-green-500"
          style={{ width: `${carbsPercentage}%` }}
          title={`Carbs: ${macros.carbs}g`}
        />
        <div
          className="bg-red-500"
          style={{ width: `${fatPercentage}%` }}
          title={`Fat: ${macros.fat}g`}
        />
      </div>
    );
  };

  const NutrientProgress = ({ nutrient }) => {
    const percentage = (nutrient.amount / nutrient.dailyNeeds) * 100;

    return (
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className={`font-medium ${isDarkMode ? "text-gray-200" : ""}`}>
            {nutrient.name}
          </span>
          <span className={isDarkMode ? "text-gray-300" : ""}>
            {nutrient.amount}
            {nutrient.unit}
          </span>
        </div>
        <Progress value={percentage} className="h-2" />
        <div
          className={`text-xs ${
            isDarkMode ? "text-gray-400" : "text-gray-500"
          } text-right`}
        >
          {percentage.toFixed(1)}% of daily value
        </div>
      </div>
    );
  };

  const NutritionPanel = ({ nutrition }) => {
    if (!nutrition?.nutrients?.length) return null;

    const macronutrients = {
      protein:
        nutrition.nutrients.find((n) => n.name === "Protein")?.amount || 0,
      carbs:
        nutrition.nutrients.find((n) => n.name === "Carbohydrates")?.amount ||
        0,
      fat: nutrition.nutrients.find((n) => n.name === "Fat")?.amount || 0,
    };

    const calories =
      nutrition.nutrients.find((n) => n.name === "Calories")?.amount || 0;

    const mainNutrients = [
      "Protein",
      "Carbohydrates",
      "Fat",
      "Fiber",
      "Sugar",
      "Sodium",
      "Cholesterol",
    ];

    const vitamins = nutrition.nutrients.filter(
      (n) =>
        n.name.startsWith("Vitamin") ||
        n.name.includes("Calcium") ||
        n.name.includes("Iron") ||
        n.name.includes("Potassium") ||
        n.name.includes("Magnesium")
    );

    return (
      <div className="space-y-6">
        <div
          className={`${
            isDarkMode ? "bg-gray-800" : "bg-white"
          } p-6 rounded-lg shadow-sm`}
        >
          <h3
            className={`text-xl font-semibold mb-4 ${
              isDarkMode ? "text-gray-200" : ""
            }`}
          >
            Nutrition Facts
          </h3>

          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span
                className={`text-2xl font-bold ${
                  isDarkMode ? "text-gray-200" : ""
                }`}
              >
                {calories.toFixed(0)}
              </span>
              <span className={isDarkMode ? "text-gray-400" : "text-gray-500"}>
                calories
              </span>
            </div>
            <MacronutrientBar macros={macronutrients} />
            <div className="flex justify-between text-sm mt-2">
              <span className="text-blue-500">
                Protein: {macronutrients.protein.toFixed(1)}g
              </span>
              <span className="text-green-500">
                Carbs: {macronutrients.carbs.toFixed(1)}g
              </span>
              <span className="text-red-500">
                Fat: {macronutrients.fat.toFixed(1)}g
              </span>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h4
                className={`text-lg font-semibold mb-3 ${
                  isDarkMode ? "text-gray-200" : ""
                }`}
              >
                Main Nutrients
              </h4>
              <div className="space-y-4">
                {nutrition.nutrients
                  .filter((n) => mainNutrients.includes(n.name))
                  .map((nutrient, index) => (
                    <NutrientProgress key={index} nutrient={nutrient} />
                  ))}
              </div>
            </div>

            <div>
              <h4
                className={`text-lg font-semibold mb-3 ${
                  isDarkMode ? "text-gray-200" : ""
                }`}
              >
                Vitamins & Minerals
              </h4>
              <div className="grid grid-cols-2 gap-4">
                {vitamins.map((vitamin, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center"
                  >
                    <span
                      className={`text-sm ${isDarkMode ? "text-gray-300" : ""}`}
                    >
                      {vitamin.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-sm font-medium ${
                          isDarkMode ? "text-gray-200" : ""
                        }`}
                      >
                        {vitamin.amount.toFixed(1)}
                        {vitamin.unit}
                      </span>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <Info
                              className={`h-4 w-4 ${
                                isDarkMode ? "text-gray-400" : "text-gray-500"
                              }`}
                            />
                          </TooltipTrigger>
                          <TooltipContent>
                            {(
                              (vitamin.amount / vitamin.dailyNeeds) *
                              100
                            ).toFixed(1)}
                            % of daily value
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const RecipeDetails = ({ recipe }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card
        className={`w-full max-w-4xl max-h-[90vh] overflow-y-auto ${
          isDarkMode ? "bg-gray-800 border-gray-700" : ""
        }`}
      >
        <CardHeader className="relative">
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-4"
            onClick={() => setSelectedRecipe(null)}
          >
            <X className={`h-6 w-6 ${isDarkMode ? "text-gray-300" : ""}`} />
          </Button>
          <img
            src={recipe.image || "/api/placeholder/400/300"}
            alt={recipe.title}
            className="w-full h-64 object-cover rounded-lg mb-4"
          />
          <CardTitle
            className={`text-2xl mb-2 ${isDarkMode ? "text-gray-200" : ""}`}
          >
            {recipe.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3
              className={`text-xl font-semibold mb-2 ${
                isDarkMode ? "text-gray-200" : ""
              }`}
            >
              Summary
            </h3>
            <p className={isDarkMode ? "text-gray-300" : ""}>
              {recipe.summary?.replace(/<[^>]*>/g, "")}
            </p>
          </div>

          <div>
            <h3
              className={`text-xl font-semibold mb-2 ${
                isDarkMode ? "text-gray-200" : ""
              }`}
            >
              Ingredients
            </h3>
            <ul className="list-disc list-inside">
              {recipe.extendedIngredients?.map((ingredient, index) => (
                <li key={index} className={isDarkMode ? "text-gray-300" : ""}>
                  {ingredient.original}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              className={`text-xl font-semibold mb-2 ${
                isDarkMode ? "text-gray-200" : ""
              }`}
            >
              Instructions
            </h3>
            <ol className="list-decimal list-inside space-y-2">
              {recipe.analyzedInstructions?.[0]?.steps?.map((step, index) => (
                <li key={index} className={isDarkMode ? "text-gray-300" : ""}>
                  {step.step}
                </li>
              ))}
            </ol>
          </div>

          <NutritionPanel nutrition={recipe.nutrition} />

          {recipe.sourceUrl && (
            <div>
              <h3
                className={`text-xl font-semibold mb-2 ${
                  isDarkMode ? "text-gray-200" : ""
                }`}
              >
                Source
              </h3>
              <a
                href={recipe.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-blue-600 hover:text-blue-800 underline ${
                  isDarkMode ? "text-blue-400 hover:text-blue-300" : ""
                }`}
              >
                View Original Recipe
              </a>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div
      className={`min-h-screen w-screen ${
        isDarkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
      }`}
    >
      <div className="h-[60px] "></div>
      <header
        className={`${isDarkMode ? "bg-gray-800" : "bg-white"} shadow-sm`}
      >
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h1
              className={`text-2xl font-bold ${
                isDarkMode ? "text-gray-100" : "text-gray-900"
              }`}
            >
              Recipe Explorer
            </h1>
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="flex items-center gap-2">
                <Input
                  type="text"
                  placeholder="Search recipes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-64 ${
                    isDarkMode
                      ? "bg-gray-700 text-gray-100"
                      : "bg-white text-gray-900"
                  }`}
                />
                <Button
                  onClick={searchRecipes}
                  className={
                    isDarkMode ? "bg-orange-600 hover:bg-orange-700" : ""
                  }
                >
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
              </div>

              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    variant="outline"
                    className={isDarkMode ? "border-gray-600" : ""}
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent
                  className={isDarkMode ? "bg-gray-800 text-gray-100" : ""}
                >
                  <SheetHeader>
                    <SheetTitle className={isDarkMode ? "text-gray-100" : ""}>
                      Filters
                    </SheetTitle>
                  </SheetHeader>
                  <div className="py-4 overflow-y-auto h-full">
                    <FilterSection
                      title="Cuisine"
                      options={cuisineTypes}
                      filterKey="cuisine"
                    />
                    <FilterSection
                      title="Diet"
                      options={dietTypes}
                      filterKey="diet"
                    />
                    <FilterSection
                      title="Intolerances"
                      options={intoleranceTypes}
                      filterKey="intolerances"
                    />
                    <FilterSection
                      title="Meal Type"
                      options={mealTypes}
                      filterKey="type"
                    />
                    <FilterSection
                      title="Cooking Time"
                      options={cookingTimes}
                      filterKey="maxReadyTime"
                    />
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
          <TabsList className={isDarkMode ? "bg-gray-700" : ""}>
            <TabsTrigger
              value="all"
              className={isDarkMode ? "data-[state=active]:bg-gray-600" : ""}
            >
              All Recipes
            </TabsTrigger>
            <TabsTrigger
              value="favorites"
              className={isDarkMode ? "data-[state=active]:bg-gray-600" : ""}
            >
              Favorites
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div
                  className={`animate-spin rounded-full h-12 w-12 border-b-2 ${
                    isDarkMode ? "border-gray-300" : "border-gray-900"
                  }`}
                ></div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recipes.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="favorites">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favorites.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {selectedRecipe && <RecipeDetails recipe={selectedRecipe} />}
      </main>
    </div>
  );
};

export default RecipeSPOON;
