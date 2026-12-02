import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Timer, ChefHat, Medal } from "lucide-react";
import { useTheme } from "../../components/ThemeContext";

const RecipeMemoryGame = () => {
  const { isDarkMode } = useTheme();
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [moves, setMoves] = useState(0);
  const [showWinModal, setShowWinModal] = useState(false);

  const recipes = [
    { name: "Pasta", icon: "🍝" },
    { name: "Pizza", icon: "🍕" },
    { name: "Salad", icon: "🥗" },
    { name: "Soup", icon: "🥣" },
    { name: "Burger", icon: "🍔" },
    { name: "Sushi", icon: "🍱" },
    { name: "Taco", icon: "🌮" },
    { name: "Curry", icon: "🍛" },
  ];

  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const initializeGame = () => {
    const allCards = [...recipes, ...recipes].map((recipe, index) => ({
      ...recipe,
      id: index,
      isFlipped: false,
      isMatched: false,
    }));
    setCards(shuffleArray(allCards));
    setFlippedCards([]);
    setMatchedPairs(0);
    setMoves(0);
    setShowWinModal(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  const handleCardClick = (clickedCardId) => {
    if (flippedCards.length === 2) return;

    const newCards = cards.map((card) =>
      card.id === clickedCardId ? { ...card, isFlipped: true } : card
    );
    setCards(newCards);

    const newFlippedCards = [...flippedCards, clickedCardId];
    setFlippedCards(newFlippedCards);

    if (newFlippedCards.length === 2) {
      setMoves((prev) => prev + 1);
      const [firstId, secondId] = newFlippedCards;
      const firstCard = cards.find((card) => card.id === firstId);
      const secondCard = cards.find((card) => card.id === secondId);

      if (firstCard.name === secondCard.name) {
        setMatchedPairs((prev) => prev + 1);
        setCards((prevCards) =>
          prevCards.map((card) =>
            card.id === firstId || card.id === secondId
              ? { ...card, isMatched: true }
              : card
          )
        );
        setFlippedCards([]);
      } else {
        setTimeout(() => {
          setCards((prevCards) =>
            prevCards.map((card) =>
              card.id === firstId || card.id === secondId
                ? { ...card, isFlipped: false }
                : card
            )
          );
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  useEffect(() => {
    if (matchedPairs === recipes.length) {
      setShowWinModal(true);
    }
  }, [matchedPairs]);

  return (
    <div
      className={`min-h-fit w-full ${
        isDarkMode
          ? "bg-gradient-to-br from-gray-900 to-gray-800"
          : "bg-gradient-to-br from-orange-50 to-orange-100"
      } flex flex-col`}
    >
      <div className="container mx-auto px-4 py-4 flex-1 flex flex-col">
        <div className="text-center mb-2 md:mb-4">
          <h1
            className={`text-xl md:text-3xl font-bold ${
              isDarkMode ? "text-white" : "text-gray-800"
            } mb-1 flex items-center justify-center gap-2`}
          >
            <ChefHat className="w-5 h-5 md:w-6 md:h-6 text-orange-500" />
            Recipe Memory
          </h1>
        </div>

        <div className="flex justify-between items-center mb-2 md:mb-4">
          <div className="flex items-center gap-2">
            <Timer className="w-4 h-4 md:w-5 md:h-5 text-orange-500" />
            <span
              className={`text-sm md:text-base font-medium ${
                isDarkMode ? "text-gray-200" : "text-gray-700"
              }`}
            >
              Moves: {moves}
            </span>
          </div>
          <Button
            onClick={initializeGame}
            className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-1 text-xs md:text-sm"
          >
            New Game
          </Button>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <div className="grid grid-cols-4 gap-2 w-full max-w-screen-sm mx-auto aspect-square">
            {cards.map((card) => (
              <Card
                key={card.id}
                onClick={() =>
                  !card.isFlipped && !card.isMatched && handleCardClick(card.id)
                }
                className={`
                  relative aspect-square
                  w-full mx-auto
                  cursor-pointer transform transition-all duration-500
                  ${card.isFlipped || card.isMatched ? "rotate-y-180" : ""}
                  ${
                    card.isMatched
                      ? "bg-green-100 dark:bg-green-900"
                      : "hover:scale-105"
                  }
                  ${isDarkMode ? "border-gray-700" : "border-gray-200"}
                `}
              >
                <CardContent className="p-0 h-full flex items-center justify-center">
                  <div
                    className={`
                    absolute inset-0 flex items-center justify-center
                    ${
                      card.isFlipped || card.isMatched
                        ? "opacity-0"
                        : "opacity-100"
                    }
                    transition-opacity duration-500
                    bg-orange-500 text-white rounded-lg
                  `}
                  >
                    <span className="text-lg sm:text-xl lg:text-2xl">?</span>
                  </div>
                  <div
                    className={`
                    absolute inset-0 flex flex-col items-center justify-center
                    ${
                      card.isFlipped || card.isMatched
                        ? "opacity-100"
                        : "opacity-0"
                    }
                    transition-opacity duration-500
                    ${
                      isDarkMode
                        ? "bg-gray-800 text-white"
                        : "bg-white text-gray-800"
                    }
                    rounded-lg
                  `}
                  >
                    <span className="text-base sm:text-lg lg:text-xl mb-1">
                      {card.icon}
                    </span>
                    <span
                      className={`text-[8px] sm:text-xs lg:text-sm font-medium ${
                        isDarkMode ? "text-gray-300" : "text-gray-700"
                      }`}
                    >
                      {card.name}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {showWinModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card
              className={`w-full max-w-xs p-4 ${
                isDarkMode ? "bg-gray-800" : "bg-white"
              } rounded-xl`}
            >
              <div className="text-center">
                <Medal className="w-10 h-10 md:w-12 md:h-12 text-orange-500 mx-auto mb-3" />
                <h2
                  className={`text-lg md:text-xl font-bold ${
                    isDarkMode ? "text-white" : "text-gray-800"
                  } mb-2`}
                >
                  Congratulations!
                </h2>
                <p
                  className={`text-xs md:text-sm ${
                    isDarkMode ? "text-gray-300" : "text-gray-600"
                  } mb-3`}
                >
                  You've completed the game in {moves} moves!
                </p>
                <Button
                  onClick={initializeGame}
                  className="bg-orange-500 hover:bg-orange-600 text-white w-full text-xs md:text-sm py-2"
                >
                  Play Again
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeMemoryGame;
