import React from "react";

import DishAnalyzer from "./pages/dishAnalyzer/DishAnalyzer";

import RecipeMemoryGame from "./pages/games/MemoryGame";
import IngredientGuessGame from "./pages/games/IngredientGuessGame";

import KitchenRussGame from "./pages/games/KitchenRussGame";
import CaloriesGuess from "./pages/games/CaloriesGuess";

import RecipeSPOON from "./pages/recipeSearch/reciSPOON";

import MealBox from "./pages/mealPlanner/MealPlanner";
import { Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import MyProfile from "./pages/MyProfile";
import NavBar from "./components/NavBar";
import FunZone from "./pages/Funzone";
import Footer from "./components/Footer";
import Homepage from "./pages/homepage/HomePage";
import Register from "./pages/Register";
import ProtectedRoutes from "./components/ProtectedRoutes";

const App = () => {
  return (
    <>
      <NavBar />

      <Routes>

      <Route path="/" element={<Homepage />} />
        <Route element={<ProtectedRoutes/>}>
        
        <Route path="/meal-planner" element={<MealBox />} />
        <Route path="/dish-analyzer" element={<DishAnalyzer />} />
        <Route path="/kitchen-russ-game" element={<KitchenRussGame />} />
        <Route path="/calories-guess-game" element={<CaloriesGuess />} />

        <Route path="/recipe-search" element={<RecipeSPOON />} />
        <Route path="/memory-game" element={<RecipeMemoryGame />} />
        <Route
          path="/ingredient-guess-game"
          element={<IngredientGuessGame />}
        />
         <Route path="/fun-zone" element={<FunZone />} />
         <Route path="/my-profile" element={<MyProfile />} />
         </Route>
        
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

       
       
      </Routes>
      <Footer />
    </>
  );
};

export default App;
