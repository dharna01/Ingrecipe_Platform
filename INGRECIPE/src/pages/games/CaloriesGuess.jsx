import React, { useState, useEffect, useCallback } from "react";
import { useTheme } from "../../components/ThemeContext";

function CaloriesGuess() {
  const { isDarkMode } = useTheme();
  const [currentDish, setCurrentDish] = useState(null);
  const [guess, setGuess] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiKey = "437dd801bb864af7b610d17e3ff9a806";

  const getRandomDish = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const endpoint = `https://api.spoonacular.com/recipes/random?apiKey=${apiKey}&number=1`;
      const response = await fetch(endpoint);
      const data = await response.json();
      const dish = data.recipes[0];

      const nutritionResponse = await fetch(
        `https://api.spoonacular.com/recipes/${dish.id}/nutritionWidget.json?apiKey=${apiKey}`
      );
      const nutritionData = await nutritionResponse.json();

      setCurrentDish({
        image: dish.image,
        title: dish.title,
        extendedIngredients: dish.extendedIngredients,
        calories: nutritionData.calories,
      });
    } catch (error) {
      console.error("Error fetching dish data:", error);
      setError("Failed to load dish. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [apiKey]);

  useEffect(() => {
    getRandomDish();
  }, [getRandomDish]);

  const checkGuess = () => {
    const actualCalories = parseInt(currentDish.calories);
    const difference = Math.abs(parseInt(guess) - actualCalories);
    let resultText;

    if (difference <= 50) {
      resultText = `Great guess! The actual calorie count is ${actualCalories}.`;
    } else {
      resultText = `Close! The actual calorie count is ${actualCalories}. You were off by ${difference} calories.`;
    }

    setResult(resultText);
    setShowModal(true);
  };

  const handleGuessChange = (e) => {
    setGuess(e.target.value);
  };

  const handleNewDish = () => {
    getRandomDish();
    setGuess("");
    setShowModal(false);
  };

  if (isLoading)
    return (
      <div className="text-center dark:text-gray-200 text-gray-800 mt-12">
        Loading...
      </div>
    );

  if (error)
    return <div className="text-center text-red-500 mt-12">{error}</div>;

  return (
    <div
      className={`max-w-md mx-auto p-4 mt-12 rounded-lg shadow-lg ${
        isDarkMode ? "bg-gray-800 dark:bg-gray-800/30" : "bg-white"
      }`}
    >
      <h1 className="text-3xl font-bold text-orange-500 text-center mb-4">
        Guess the Calories!
      </h1>
      {currentDish && (
        <div>
          <img
            src={currentDish.image}
            alt={currentDish.title}
            className="w-full h-64 object-cover mb-4 rounded-lg shadow-md"
          />
          <h2 className="text-2xl font-bold text-orange-500 mb-2">
            {currentDish.title}
          </h2>
          <p
            className={`text-lg mb-4 ${
              isDarkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            Ingredients:{" "}
            {currentDish.extendedIngredients
              .map((ing) => ing.original)
              .join(", ")}
          </p>
          <input
            type="number"
            value={guess}
            onChange={handleGuessChange}
            placeholder="Guess the calories"
            className={`w-full p-2 mb-4 rounded-lg border ${
              isDarkMode
                ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                : "bg-white border-gray-300 text-gray-800 placeholder-gray-500"
            } focus:ring-2 focus:ring-orange-500 focus:border-transparent`}
            aria-label="Calorie guess input"
          />
          <div className="flex justify-between">
            <button
              onClick={checkGuess}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200"
              aria-label="Submit guess"
            >
              Submit Guess
            </button>
            <button
              onClick={handleNewDish}
              className={`font-bold py-2 px-4 rounded-lg transition-colors duration-200 ${
                isDarkMode
                  ? "bg-gray-700 hover:bg-gray-600 text-gray-200"
                  : "bg-gray-200 hover:bg-gray-300 text-gray-800"
              }`}
              aria-label="Get new dish"
            >
              New Dish
            </button>
          </div>
        </div>
      )}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4">
          <div
            className={`rounded-lg p-6 w-11/12 md:w-1/2 max-w-md ${
              isDarkMode ? "bg-gray-800" : "bg-white"
            }`}
          >
            <h2 className="text-2xl font-bold text-orange-500 mb-2">Result</h2>
            <p
              className={`text-lg ${
                isDarkMode ? "text-gray-300" : "text-gray-600"
              }`}
            >
              {result}
            </p>
            <button
              onClick={() => setShowModal(false)}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg mt-4 transition-colors duration-200"
              aria-label="Close result modal"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CaloriesGuess;
