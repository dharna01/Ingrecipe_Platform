import React, { useState, useEffect } from "react";
import {
  Search,
  Lightbulb,
  Hash,
  Text,
  Type,
  Trophy,
  XCircle,
} from "lucide-react";
import { useTheme } from "../../components/ThemeContext";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";

const IngredientGuessGame = () => {
  const { isDarkMode } = useTheme();
  const [currentIngredient, setCurrentIngredient] = useState(null);
  const [guess, setGuess] = useState("");
  const [guessesLeft, setGuessesLeft] = useState(5);
  const [feedback, setFeedback] = useState("");
  const [currentClueIndex, setCurrentClueIndex] = useState(0);
  const [hints, setHints] = useState([]);
  const [availableHints, setAvailableHints] = useState([]);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showVictoryModal, setShowVictoryModal] = useState(false);
  const [showGameOverModal, setShowGameOverModal] = useState(false);
  const [guessCount, setGuessCount] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);

  // Sample ingredients data - you would replace this with your full list
  const ingredients = [
    {
      name: "Tomato",
      category: "Vegetable",
      clues: [
        "I'm red and juicy",
        "I'm often used in salads",
        "I'm technically a fruit",
      ],
    },
    {
      name: "Basil",
      category: "Herb",
      clues: [
        "I'm green and aromatic",
        "I'm a key ingredient in pesto",
        "I pair well with tomatoes and mozzarella",
      ],
    },
    {
      name: "Cinnamon",
      category: "Spice",
      clues: [
        "I'm a warm, sweet spice",
        "I'm often used in baking",
        "I come from tree bark",
      ],
    },
    {
      name: "Salmon",
      category: "Fish",
      clues: [
        "I'm a pink-fleshed fish",
        "I'm rich in omega-3 fatty acids",
        "I can be smoked or grilled",
      ],
    },
    {
      name: "Avocado",
      category: "Fruit",
      clues: [
        "I'm creamy and green",
        "I'm the main ingredient in guacamole",
        "I'm sometimes called an alligator pear",
      ],
    },
    {
      name: "Quinoa",
      category: "Grain",
      clues: [
        "I'm a complete protein",
        "I'm originally from South America",
        "I'm often used as a rice substitute",
      ],
    },
    {
      name: "Garlic",
      category: "Vegetable",
      clues: [
        "I'm known for my strong odor",
        "I come in cloves",
        "I'm believed to have health benefits",
      ],
    },
    {
      name: "Honey",
      category: "Sweetener",
      clues: [
        "I'm made by bees",
        "I have a golden color",
        "I'm often used as a natural sweetener",
      ],
    },
    {
      name: "Turmeric",
      category: "Spice",
      clues: [
        "I'm bright yellow",
        "I'm known for anti-inflammatory properties",
        "I'm a key ingredient in curry powder",
      ],
    },
    {
      name: "Kale",
      category: "Vegetable",
      clues: [
        "I'm a leafy green",
        "I'm known as a superfood",
        "I can be eaten raw or cooked",
      ],
    },
    {
      name: "Chickpea",
      category: "Legume",
      clues: [
        "I'm the main ingredient in hummus",
        "I'm also known as garbanzo beans",
        "I'm high in protein and fiber",
      ],
    },
    {
      name: "Ginger",
      category: "Root",
      clues: [
        "I'm a spicy root",
        "I'm often used in Asian cuisine",
        "I can help with nausea",
      ],
    },
    {
      name: "Olive Oil",
      category: "Oil",
      clues: [
        "I'm a key component of the Mediterranean diet",
        "I'm pressed from a fruit",
        "I come in extra virgin variety",
      ],
    },
    {
      name: "Mushroom",
      category: "Fungus",
      clues: [
        "I'm neither plant nor animal",
        "I come in many varieties",
        "I have a umami flavor",
      ],
    },
    {
      name: "Lemon",
      category: "Fruit",
      clues: [
        "I'm yellow and citrusy",
        "I'm often used for flavoring",
        "My juice can prevent apple slices from browning",
      ],
    },
    {
      name: "Coconut",
      category: "Fruit",
      clues: [
        "I have a hard shell and white flesh",
        "My water is a popular drink",
        "I'm often used in tropical cuisine",
      ],
    },
    {
      name: "Rosemary",
      category: "Herb",
      clues: [
        "I'm an aromatic herb",
        "I have needle-like leaves",
        "I pair well with roasted meats",
      ],
    },
    {
      name: "Almond",
      category: "Nut",
      clues: ["I'm a tree nut", "I can be made into milk", "I'm heart-shaped"],
    },
    {
      name: "Paprika",
      category: "Spice",
      clues: [
        "I'm made from ground peppers",
        "I'm often used in Hungarian cuisine",
        "I can be sweet or smoked",
      ],
    },
    {
      name: "Tofu",
      category: "Protein",
      clues: [
        "I'm made from soybeans",
        "I'm high in protein",
        "I can absorb flavors easily",
      ],
    },
  ];
  // Add more ingredients here

  const startNewRound = () => {
    const newIngredient =
      ingredients[Math.floor(Math.random() * ingredients.length)];
    setCurrentIngredient(newIngredient);
    setCurrentClueIndex(0);
    setGuessesLeft(5);
    setGuess("");
    setFeedback("");
    setHints([]);
    setIsCorrect(false);
    setGuessCount(0);
    setHintsUsed(0);

    setAvailableHints([
      {
        id: "length",
        icon: <Hash size={20} />,
        text: `Length: ${newIngredient.name.length} letters`,
        used: false,
      },
      {
        id: "category",
        icon: <Type size={20} />,
        text: `Category: ${newIngredient.category}`,
        used: false,
      },
      {
        id: "first-last",
        icon: <Text size={20} />,
        text: `Starts with '${newIngredient.name[0]}' and ends with '${
          newIngredient.name[newIngredient.name.length - 1]
        }'`,
        used: false,
      },
      {
        id: "vowels",
        icon: <Lightbulb size={20} />,
        text: `Contains ${
          newIngredient.name
            .toLowerCase()
            .split("")
            .filter((char) => "aeiou".includes(char)).length
        } vowels`,
        used: false,
      },
    ]);
  };

  useEffect(() => {
    startNewRound();
  }, []);

  const handleGuess = () => {
    setGuessCount((prev) => prev + 1);

    if (guess.trim().toLowerCase() === currentIngredient.name.toLowerCase()) {
      setFeedback("Correct! You guessed it!");
      setIsCorrect(true);
      setShowVictoryModal(true);
    } else {
      const newGuessesLeft = guessesLeft - 1;
      setGuessesLeft(newGuessesLeft);

      if (newGuessesLeft > 0) {
        setFeedback("Incorrect. Try again!");
        setCurrentClueIndex((prev) =>
          Math.min(prev + 1, currentIngredient.clues.length - 1)
        );
      } else {
        setFeedback(
          `Game Over! The correct answer was ${currentIngredient.name}`
        );
        setShowGameOverModal(true);
      }
    }
    setGuess("");
  };

  const giveHint = (hint) => {
    if (!hint.used) {
      setHints((prev) => [...prev, hint.text]);
      setHintsUsed((prev) => prev + 1);
      setAvailableHints((prev) =>
        prev.map((h) => (h.id === hint.id ? { ...h, used: true } : h))
      );
    }
  };

  const handleNextRound = () => {
    setShowVictoryModal(false);
    setShowGameOverModal(false);
    startNewRound();
  };

  const calculateScore = () => {
    const baseScore = 1000;
    const guessDeduction = guessCount * 100;
    const hintDeduction = hintsUsed * 150;
    return Math.max(baseScore - guessDeduction - hintDeduction, 100);
  };

  return (
    <div className="min-h-fit h-fit w-fit mx-auto mt-20 overflow-hidden rounded bg-gradient-to-b from-orange-50 to-orange-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl dark:shadow-2xl dark:shadow-black/20 p-6 max-w-md w-full space-y-6">
        <h1 className="text-2xl font-bold text-center text-orange-600 dark:text-orange-400">
          Guess the Ingredient!
        </h1>

        <div className="space-y-4">
          <div className="bg-orange-50 dark:bg-gray-700/50 p-4 rounded-lg">
            <p className="font-semibold text-orange-800 dark:text-orange-300">
              Clue: {currentIngredient?.clues[currentClueIndex]}
            </p>
          </div>

          <div className="flex gap-2">
            {availableHints.map((hint) => (
              <button
                key={hint.id}
                onClick={() => giveHint(hint)}
                disabled={hint.used}
                className={`p-2 rounded-full ${
                  hint.used
                    ? "bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500"
                    : "bg-orange-100 dark:bg-orange-900/50 text-orange-600 dark:text-orange-400 hover:bg-orange-200 dark:hover:bg-orange-800/50"
                }`}
              >
                {hint.icon}
              </button>
            ))}
          </div>

          {hints.length > 0 && (
            <div className="space-y-2">
              {hints.map((hint, index) => (
                <p
                  key={index}
                  className="text-sm text-gray-600 dark:text-gray-400"
                >
                  {hint}
                </p>
              ))}
            </div>
          )}

          <div className="flex gap-2">
            <input
              type="text"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              placeholder="Enter your guess..."
              className="flex-1 p-2 border dark:border-gray-700 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-500 dark:focus:ring-orange-400"
            />
            <button
              onClick={handleGuess}
              disabled={!guess.trim()}
              className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 disabled:bg-gray-300 dark:disabled:bg-gray-700"
            >
              <Search size={20} />
            </button>
          </div>

          {feedback && (
            <p className="text-center font-medium text-orange-600 dark:text-orange-400">
              {feedback}
            </p>
          )}

          <p className="text-center text-gray-600 dark:text-gray-400">
            Guesses remaining: {guessesLeft}
          </p>
        </div>
      </div>

      <AlertDialog open={showVictoryModal} onOpenChange={setShowVictoryModal}>
        <AlertDialogContent className="sm:max-w-[425px] dark:bg-gray-800 dark:border-gray-700">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-center text-2xl flex items-center justify-center gap-2 dark:text-gray-100">
              <Trophy className="text-yellow-500" size={28} />
              Congratulations!
            </AlertDialogTitle>
            <AlertDialogDescription className="text-center space-y-4">
              <p className="text-xl font-semibold text-gray-700 dark:text-gray-300">
                You correctly guessed: {currentIngredient?.name}
              </p>
              <div className="bg-orange-50 dark:bg-gray-700/50 p-4 rounded-lg space-y-2">
                <p className="text-lg font-bold text-orange-600 dark:text-orange-400">
                  Score: {calculateScore()} points
                </p>
                <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  <p>Guesses used: {guessCount}</p>
                  <p>Hints used: {hintsUsed}</p>
                  <p>Remaining lives: {guessesLeft}</p>
                </div>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction
              onClick={handleNextRound}
              className="w-full bg-orange-500 text-white hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-700"
            >
              Next Ingredient
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={showGameOverModal} onOpenChange={setShowGameOverModal}>
        <AlertDialogContent className="sm:max-w-[425px] dark:bg-gray-800 dark:border-gray-700">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-center text-2xl flex items-center justify-center gap-2 dark:text-gray-100">
              <XCircle className="text-red-500" size={28} />
              Game Over!
            </AlertDialogTitle>
            <AlertDialogDescription className="text-center space-y-4">
              <p className="text-xl font-semibold text-gray-700 dark:text-gray-300">
                The correct answer was: {currentIngredient?.name}
              </p>
              <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg space-y-2">
                <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  <p>Guesses used: {guessCount}</p>
                  <p>Hints used: {hintsUsed}</p>
                </div>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction
              onClick={handleNextRound}
              className="w-full bg-orange-500 text-white hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-700"
            >
              Try Again
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default IngredientGuessGame;
