import React, { useState, useEffect } from "react";
import { Timer, Award, ChefHat, Heart } from "lucide-react";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { useTheme } from "../../components/ThemeContext";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";

const KitchenRushGame = () => {
  const { isDarkMode } = useTheme();
  const recipes = [
    {
      name: "Fruit Salad",
      ingredients: ["Apple", "Banana", "Orange", "Grapes"],
      hint: "Mix these fresh fruits together for a healthy snack!",
      difficulty: 1,
    },
    {
      name: "Cheese Sandwich",
      ingredients: ["Bread", "Cheese", "Lettuce", "Tomato"],
      hint: "Layer these between two slices of bread for a quick lunch!",
      difficulty: 2,
    },
    {
      name: "Vegetable Soup",
      ingredients: ["Carrot", "Potato", "Onion", "Celery"],
      hint: "Chop and boil these veggies for a warm, comforting soup!",
      difficulty: 3,
    },
    {
      name: "Grilled Chicken",
      ingredients: ["Chicken Breast", "Olive Oil", "Salt", "Pepper"],
      hint: "Marinate and grill the chicken for a delicious main course!",
      difficulty: 2,
    },
    {
      name: "Pasta Carbonara",
      ingredients: ["Pasta", "Bacon", "Eggs", "Parmesan Cheese"],
      hint: "Toss cooked pasta with bacon, eggs, and parmesan for a creamy dish!",
      difficulty: 3,
    },
    {
      name: "Tacos",
      ingredients: ["Ground Beef", "Tortillas", "Lettuce", "Tomato", "Cheese"],
      hint: "Cook the ground beef and assemble tacos with your favorite toppings!",
      difficulty: 2,
    },
    {
      name: "Baked Salmon",
      ingredients: ["Salmon Fillet", "Lemon", "Herbs", "Olive Oil"],
      hint: "Season the salmon and bake until cooked through for a healthy dinner!",
      difficulty: 2,
    },
    {
      name: "Chicken Stir-Fry",
      ingredients: ["Chicken Breast", "Vegetables", "Soy Sauce", "Rice"],
      hint: "Stir-fry chicken and vegetables in soy sauce and serve over rice!",
      difficulty: 3,
    },
    {
      name: "Meatball Subs",
      ingredients: [
        "Meatballs",
        "Sub Rolls",
        "Marinara Sauce",
        "Mozzarella Cheese",
      ],
      hint: "Serve meatballs in sub rolls with marinara sauce and melted mozzarella!",
      difficulty: 3,
    },
    {
      name: "Roasted Vegetables",
      ingredients: [
        "Carrots",
        "Brussels Sprouts",
        "Sweet Potatoes",
        "Olive Oil",
      ],
      hint: "Toss vegetables in olive oil and roast in the oven until tender!",
      difficulty: 2,
    },
    {
      name: "Breakfast Omelette",
      ingredients: ["Eggs", "Cheese", "Vegetables", "Ham"],
      hint: "Whisk eggs and fill with cheese, vegetables, and ham for a breakfast classic!",
      difficulty: 2,
    },
    {
      name: "Chili Con Carne",
      ingredients: ["Ground Beef", "Beans", "Tomatoes", "Onion"],
      hint: "Simmer ground beef, beans, and tomatoes for a hearty and spicy stew!",
      difficulty: 3,
    },
    {
      name: "Greek Salad",
      ingredients: [
        "Tomatoes",
        "Cucumbers",
        "Red Onion",
        "Feta Cheese",
        "Olives",
      ],
      hint: "Combine tomatoes, cucumbers, red onion, feta cheese, and olives for a refreshing salad!",
      difficulty: 1,
    },
    {
      name: "Beef Burgers",
      ingredients: ["Ground Beef", "Buns", "Lettuce", "Tomato", "Cheese"],
      hint: "Grill or pan-fry burgers and assemble with your favorite toppings!",
      difficulty: 2,
    },
    {
      name: "Spinach and Ricotta Stuffed Shells",
      ingredients: [
        "Pasta Shells",
        "Spinach",
        "Ricotta Cheese",
        "Marinara Sauce",
      ],
      hint: "Fill pasta shells with spinach and ricotta mixture and bake until golden!",
      difficulty: 3,
    },
    {
      name: "Chicken and Rice Bowl",
      ingredients: ["Chicken Breast", "Rice", "Vegetables", "Soy Sauce"],
      hint: "Cook chicken and rice, then top with vegetables and a drizzle of soy sauce!",
      difficulty: 2,
    },
    {
      name: "Lentil Soup",
      ingredients: ["Lentils", "Vegetables", "Broth", "Spices"],
      hint: "Simmer lentils and vegetables in broth with spices for a nutritious soup!",
      difficulty: 3,
    },
    {
      name: "Caprese Salad",
      ingredients: ["Tomatoes", "Mozzarella Cheese", "Basil", "Olive Oil"],
      hint: "Layer tomatoes, mozzarella cheese, and basil, then drizzle with olive oil!",
      difficulty: 1,
    },
    {
      name: "Chicken Quesadillas",
      ingredients: ["Chicken Breast", "Tortillas", "Cheese", "Salsa"],
      hint: "Fill tortillas with chicken, cheese, and salsa, then cook until crispy and melted!",
      difficulty: 2,
    },
    {
      name: "Eggplant Parmesan",
      ingredients: [
        "Eggplant",
        "Tomato Sauce",
        "Mozzarella Cheese",
        "Breadcrumbs",
      ],
      hint: "Bread and fry eggplant slices, layer with tomato sauce and mozzarella cheese, and bake until golden!",
      difficulty: 3,
    },
  ];

  const MAX_LEVEL = recipes.length;

  const [currentRecipe, setCurrentRecipe] = useState(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45);
  const [gameActive, setGameActive] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [remainingIngredients, setRemainingIngredients] = useState([]);
  const [availableIngredients, setAvailableIngredients] = useState([]);
  const [lives, setLives] = useState(3);
  const [level, setLevel] = useState(1);
  const [streak, setStreak] = useState(0);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [showLevelModal, setShowLevelModal] = useState(false);
  const [levelBonus, setLevelBonus] = useState(0);
  const [usedRecipes, setUsedRecipes] = useState([]);
  const [feedbackVisible, setFeedbackVisible] = useState(false);

  useEffect(() => {
    const savedHighScore = localStorage.getItem("kitchenRushHighScore");
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore));
    }
  }, []);

  useEffect(() => {
    if (gameActive && timeLeft > 0 && !showLevelModal) {
      const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && gameActive) {
      loseLife();
    }
  }, [timeLeft, gameActive, showLevelModal]);

  const startGame = () => {
    setGameActive(true);
    setScore(0);
    setLives(3);
    setLevel(1);
    setStreak(0);
    setTimeLeft(45);
    setFeedback("");
    setShowAlert(false);
    setUsedRecipes([]);
    nextRound();
  };

  const loseLife = () => {
    setLives((prev) => {
      const newLives = prev - 1;
      if (newLives === 0) {
        endGame(false);
        return 0;
      }
      nextRound();
      return newLives;
    });
    setStreak(0);
  };

  const getNextRecipe = () => {
    const availableRecipes = recipes.filter(
      (r) => r.difficulty === level && !usedRecipes.includes(r.name)
    );

    if (availableRecipes.length === 0) {
      return recipes.find((r) => r.difficulty === level);
    }

    const recipe =
      availableRecipes[Math.floor(Math.random() * availableRecipes.length)];
    setUsedRecipes((prev) => [...prev, recipe.name]);
    return recipe;
  };

  const nextRound = () => {
    if (level > MAX_LEVEL) {
      endGame(true);
      return;
    }

    const recipe = getNextRecipe();
    setCurrentRecipe(recipe);
    setRemainingIngredients([...recipe.ingredients]);
    setTimeLeft(Math.max(45 - (level - 1) * 5, 25));

    const distractors = [
      "Mushroom",
      "Pepper",
      "Cucumber",
      "Broccoli",
      "Egg",
      "Milk",
      "Flour",
      "Butter",
      "Rice",
      "Pasta",
      "Sugar",
      "Salt",
      "Honey",
      "Garlic",
    ].slice(0, 4 + level * 2);

    const allIngredients = [...recipe.ingredients, ...distractors];
    setAvailableIngredients(shuffleArray(allIngredients));
  };

  const shuffleArray = (array) => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  const showFeedback = (message) => {
    setFeedback(message);
    setFeedbackVisible(true);
    setTimeout(() => setFeedbackVisible(false), 1000);
  };

  const handleIngredientClick = (ingredient) => {
    if (!gameActive) return;

    if (remainingIngredients.includes(ingredient)) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      setScore((prev) => prev + 10 * (1 + Math.floor(newStreak / 3)));
      setRemainingIngredients((prev) =>
        prev.filter((ing) => ing !== ingredient)
      );
      showFeedback("Correct! 🎉");

      if (remainingIngredients.length === 1) {
        completeRecipe();
      }
    } else {
      setStreak(0);
      showFeedback("Wrong ingredient! ❌");
      setScore((prev) => Math.max(0, prev - 5));
    }
  };

  const completeRecipe = () => {
    const recipeBonus = 30 * level;
    const timeBonus = timeLeft * 2;
    const totalBonus = recipeBonus + timeBonus;

    setScore((prev) => {
      const newScore = prev + totalBonus;
      if (newScore > highScore) {
        setHighScore(newScore);
        localStorage.setItem("kitchenRushHighScore", newScore.toString());
      }
      return newScore;
    });

    setLevelBonus(totalBonus);
    const nextLevel = level + 1;

    if (nextLevel > MAX_LEVEL) {
      setTimeout(() => endGame(true), 1000);
    } else {
      setLevel(nextLevel);
      setShowLevelModal(true);
    }
  };

  const handleNextLevel = () => {
    setShowLevelModal(false);
    nextRound();
  };

  const handleStopGame = () => {
    setShowLevelModal(false);
    endGame(false);
  };

  const endGame = (isWin) => {
    setGameActive(false);
    setShowAlert(true);
    if (isWin) {
      setAlertMessage("🏆 Congratulations! You've become a Kitchen Master! 🏆");
    } else {
      setAlertMessage("Game Over! Better luck next time! 👨‍🍳");
    }
  };

  return (
    // <div className={`min-h-screen h-screen w-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-100'} flex items-center justify-center p-4 transition-colors duration-200`}>
    <div className="w-full max-w-7xl h-fit max-h-[800px] mx-auto flex flex-col">
      <div
        className={`${
          isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"
        } rounded-xl shadow-lg p-4 sm:p-6 md:p-8 flex-1 flex flex-col relative border transition-colors duration-200`}
      >
        {feedbackVisible && (
          <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50">
            <Alert
              className={`${
                isDarkMode
                  ? "bg-gray-800 border-orange-500"
                  : "bg-white border-orange-500"
              } shadow-lg border-2`}
            >
              <AlertTitle className="text-xl font-bold dark:text-white">
                {feedback}
              </AlertTitle>
            </Alert>
          </div>
        )}

        <div className="text-center mb-4 sm:mb-6">
          <h1
            className={`text-2xl sm:text-3xl font-bold ${
              isDarkMode ? "text-white" : "text-gray-800"
            } mb-2 transition-colors duration-200`}
          >
            Kitchen Rush
          </h1>
          <ChefHat
            className="inline-block text-orange-500 mb-2 sm:mb-4"
            size={32}
          />
          <div
            className={`text-sm ${
              isDarkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            High Score: {highScore}
          </div>
        </div>

        {showAlert ? (
          <Alert
            className={`mb-6 ${isDarkMode ? "bg-gray-700" : "bg-gray-50"}`}
          >
            <AlertTitle className="text-lg text-center dark:text-white">
              {alertMessage}
            </AlertTitle>
          </Alert>
        ) : null}

        <div className="mb-4 sm:mb-6 flex justify-between items-center flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Timer className="text-orange-500" size={20} />
            <span
              className={`text-lg sm:text-xl font-semibold ${
                isDarkMode ? "text-white" : "text-gray-800"
              }`}
            >
              {timeLeft}s
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="text-orange-500" size={20} />
            <span
              className={`text-lg sm:text-xl font-semibold ${
                isDarkMode ? "text-white" : "text-gray-800"
              }`}
            >
              Score: {score}
            </span>
          </div>
          <div className="flex items-center gap-1">
            {[...Array(lives)].map((_, i) => (
              <Heart
                key={i}
                className="text-red-500"
                size={20}
                fill="currentColor"
              />
            ))}
          </div>
        </div>

        {currentRecipe && gameActive && (
          <div className="flex-1 flex flex-col mb-4">
            <div className="flex justify-between items-center mb-2 sm:mb-4">
              <span
                className={`text-sm font-semibold ${
                  isDarkMode ? "text-gray-300" : "text-gray-600"
                }`}
              >
                Level {level}
              </span>
              <span className="text-sm font-semibold text-orange-500">
                Streak: {streak} {streak >= 3 && "🔥"}
              </span>
            </div>
            <h2
              className={`text-xl sm:text-2xl font-bold text-center ${
                isDarkMode ? "text-white" : "text-gray-800"
              } mb-2`}
            >
              {currentRecipe.name}
            </h2>
            <p
              className={`text-center ${
                isDarkMode ? "text-gray-300" : "text-gray-600"
              } mb-4 text-sm sm:text-base`}
            >
              {currentRecipe.hint}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-4 flex-1">
              {availableIngredients.map((ingredient, index) => (
                <button
                  key={index}
                  onClick={() => handleIngredientClick(ingredient)}
                  className={`p-2 sm:p-4 ${
                    isDarkMode
                      ? "bg-orange-900/50 hover:bg-orange-800/50 text-orange-100"
                      : "bg-orange-100 hover:bg-orange-200 text-orange-800"
                  } rounded-lg transition-colors transform hover:scale-105 active:scale-95 text-sm sm:text-base`}
                >
                  {ingredient}
                </button>
              ))}
            </div>
          </div>
        )}

        {!gameActive && (
          <button
            onClick={startGame}
            className="block w-full py-2 sm:py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-base sm:text-lg mt-2 sm:mt-4 transform hover:scale-105 active:scale-95"
          >
            {showAlert ? "Play Again" : "Start Game"}
          </button>
        )}

        <AlertDialog open={showLevelModal} onOpenChange={setShowLevelModal}>
          <AlertDialogContent
            className={`sm:max-w-[425px] ${
              isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"
            }`}
          >
            <AlertDialogHeader>
              <AlertDialogTitle
                className={`text-center text-2xl ${
                  isDarkMode ? "text-white" : "text-gray-800"
                }`}
              >
                Level {level - 1} Complete! 🎉
              </AlertDialogTitle>
              <AlertDialogDescription className="text-center">
                <div
                  className={`text-lg font-semibold mb-2 ${
                    isDarkMode ? "text-gray-200" : "text-gray-700"
                  }`}
                >
                  Bonus Points: +{levelBonus}
                </div>
                <div
                  className={`text-base ${
                    isDarkMode ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  Get ready for Level {level}!
                </div>
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="flex flex-col sm:flex-row gap-2">
              <AlertDialogCancel
                onClick={handleStopGame}
                className="sm:flex-1 bg-gray-500 text-white hover:bg-gray-600"
              >
                End Game
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={handleNextLevel}
                className="sm:flex-1 bg-orange-500 text-white hover:bg-orange-600"
              >
                Continue to Level {level}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
};

export default KitchenRushGame;
