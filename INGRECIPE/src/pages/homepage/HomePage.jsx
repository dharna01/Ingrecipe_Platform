import React, { useState, useEffect } from "react";
import {
  ChefHat,
  Heart,
  Search,
  ArrowRight,
  Star,
  Calendar,
  Sparkles,
  Search as SearchIcon,
  GamepadIcon,
  Brain,
  BarChart,
  Users,
  Dices,
  Clock,
  ArrowUpRight,
  Utensils,
  Scale,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useTheme } from "../../components/ThemeContext";
import { motion } from "framer-motion";

const Homepage = () => {
  const [scrollY, setScrollY] = useState(0);
  const { isDarkMode } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const themeColors = isDarkMode
    ? {
        accent: "text-orange-500",
        accentBg: "bg-orange-500",
        accentHover: "bg-orange-600",
        background: "bg-gray-900",
        text: "text-gray-100",
        textSecondary: "text-gray-300",
        cardBg: "bg-gray-800/30",
        cardHover: "bg-gray-700/40",
        gradientFrom: "from-gray-900",
        gradientTo: "to-gray-900",
        border: "border-gray-700",
        glowAccent: "shadow-orange-500/20",
      }
    : {
        accent: "text-rose-500",
        accentBg: "bg-rose-500",
        accentHover: "bg-rose-600",
        background: "bg-rose-50",
        text: "text-gray-800",
        textSecondary: "text-gray-600",
        cardBg: "bg-white/70",
        cardHover: "bg-white/90",
        gradientFrom: "from-rose-50",
        gradientTo: "to-rose-50",
        border: "border-rose-100",
        glowAccent: "shadow-rose-500/20",
      };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div
      className={`relative overflow-hidden ${themeColors.background} w-screen`}
    >
      <div className="h-[65px]"></div>
      {/* Hero Section with Parallax Background */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Animated Background Circles */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className={`absolute -top-1/2 -left-1/2 w-full h-full rounded-full ${themeColors.accentBg} opacity-5 blur-3xl`}
          />
          <div
            className={`absolute top-1/4 -right-1/4 w-1/2 h-1/2 rounded-full ${themeColors.accentBg} opacity-5 blur-3xl`}
          />
        </div>

        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url('https://cdn.pixabay.com/photo/2017/09/16/19/21/salad-2756467_1280.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: `translateY(${scrollY * 0.5}px)`,
            filter: `brightness(${isDarkMode ? 40 : 90}%) saturate(${
              isDarkMode ? 100 : 90
            }%)`,
          }}
        />
        <div
          className={`absolute inset-0 ${
            isDarkMode ? "bg-orange-500/10" : "bg-rose-200/20"
          } mix-blend-overlay`}
        />
        <div
          className={`absolute inset-0 bg-gradient-to-b from-transparent ${themeColors.gradientTo}`}
        />

        <div className="relative h-full flex items-center justify-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.8 }}
            className="text-center px-4"
          >
            <h1
              className={`text-7xl md:text-9xl font-bold mb-8 tracking-tight ${themeColors.text} leading-tight`}
            >
              Taste the
              <span className={`block ${themeColors.accent} drop-shadow-2xl`}>
                Future
              </span>
            </h1>
            <p
              className={`text-2xl md:text-3xl mb-12 max-w-3xl mx-auto ${themeColors.textSecondary} leading-relaxed`}
            >
              AI-powered recipe discovery for the modern chef
            </p>
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
              <NavLink
                to="/register"
                className={`group ${themeColors.accentBg} hover:${themeColors.accentHover} text-white px-10 py-5 rounded-full text-xl flex items-center gap-3 transition-all hover:gap-5 shadow-xl hover:shadow-2xl ${themeColors.glowAccent}`}
              >
                Start Cooking
                <ArrowUpRight className="transition-all group-hover:transform group-hover:translate-x-1" />
              </NavLink>
              <div
                className={`flex items-center gap-3 ${themeColors.textSecondary} backdrop-blur-sm px-6 py-3 rounded-full ${themeColors.cardBg}`}
              >
                <Star className={themeColors.accent} fill="currentColor" />
                <span>Trusted by 1M+ home chefs</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className={`w-6 h-10 rounded-full border-2 ${themeColors.border} flex justify-center items-start p-2`}
          >
            <motion.div
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className={`w-1 h-1 rounded-full ${themeColors.accentBg}`}
            />
          </motion.div>
        </div>
      </section>

      {/* Core Features Section */}
      <section className="relative py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <span
              className={`${themeColors.accent} text-sm uppercase tracking-wider font-semibold`}
            >
              What We Offer
            </span>
            <h2 className={`text-5xl font-bold mt-4 ${themeColors.text}`}>
              Smart <span className={themeColors.accent}>Features</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Calendar,
                title: "Weekly Meal Planner",
                description:
                  "Plan your weekly meals with AI-powered suggestions based on your preferences",
              },
              {
                icon: BarChart,
                title: "Dish Analyzer",
                description:
                  "Get detailed nutritional breakdown and ingredient analysis for any recipe",
              },
              {
                icon: SearchIcon,
                title: "Smart Recipe Search",
                description:
                  "Find the perfect recipe using ingredients you have or filtering by cuisine",
              },
              {
                icon: Brain,
                title: "Recipe Assistant",
                description:
                  "Get real-time cooking guidance and ingredient substitution suggestions",
              },
            ].map((feature, i) => (
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: i * 0.2 }}
                key={i}
                className={`group backdrop-blur-md rounded-3xl p-8 transition-all ${themeColors.cardBg} hover:${themeColors.cardHover} 
                  border border-transparent hover:border-${themeColors.accent} shadow-xl hover:shadow-2xl ${themeColors.glowAccent}`}
              >
                <div
                  className={`${themeColors.accentBg} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transform group-hover:rotate-6 transition-transform`}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3
                  className={`text-2xl font-bold mb-4 ${themeColors.text} group-hover:${themeColors.accent} transition-colors`}
                >
                  {feature.title}
                </h3>
                <p className={`${themeColors.textSecondary} leading-relaxed`}>
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gaming Section */}
      <section
        className={`relative py-20 ${
          isDarkMode ? "bg-gray-800/50" : "bg-rose-100/20"
        }`}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <span
              className={`${themeColors.accent} text-sm uppercase tracking-wider font-semibold`}
            >
              Gaming Zone
            </span>
            <h2 className={`text-5xl font-bold mt-4 ${themeColors.text}`}>
              Play & <span className={themeColors.accent}>Learn</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Brain,
                title: "Guess the Ingredient!",
                description:
                  "Test your knowledge by identifying mystery ingredients from visual clues and hints",
                badge: "Most Popular",
                difficulty: "Medium",
              },
              {
                icon: GamepadIcon,
                title: "Recipe Memory",
                description:
                  "Match pairs of ingredients and complete recipes in this engaging memory challenge",
                badge: "New",
                difficulty: "Easy",
              },
              {
                icon: Clock,
                title: "Kitchen Rush",
                description:
                  "Race against time to prepare virtual dishes and become the fastest chef",
                badge: "Multiplayer",
                difficulty: "Hard",
              },
              {
                icon: Scale,
                title: "Guess the Calories!",
                description:
                  "Estimate calorie counts of different dishes and learn about nutrition",
                badge: "Educational",
                difficulty: "Medium",
              },
            ].map((game, i) => (
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: i * 0.1 }}
                key={i}
                className={`group relative overflow-hidden rounded-3xl p-6 transition-all ${themeColors.cardBg} hover:${themeColors.cardHover} 
                  border border-${themeColors.border} hover:border-${themeColors.accent} shadow-xl hover:shadow-2xl ${themeColors.glowAccent}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div
                    className={`${themeColors.accentBg} w-14 h-14 rounded-2xl flex items-center justify-center transform group-hover:rotate-6 transition-transform`}
                  >
                    <game.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span
                      className={`${themeColors.accentBg} text-white px-3 py-1 rounded-full text-sm font-medium`}
                    >
                      {game.badge}
                    </span>
                    <span
                      className={`${themeColors.textSecondary} text-sm font-medium`}
                    >
                      {game.difficulty}
                    </span>
                  </div>
                </div>
                <h3
                  className={`text-xl font-bold mb-3 ${themeColors.text} group-hover:${themeColors.accent} transition-colors`}
                >
                  {game.title}
                </h3>
                <p
                  className={`${themeColors.textSecondary} text-sm leading-relaxed mb-4`}
                >
                  {game.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section
        className={`relative py-20 ${
          isDarkMode ? "bg-gray-900" : "bg-rose-50"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "100k+", label: "Active Recipes" },
              { value: "2M+", label: "Monthly Users" },
              { value: "4.8", label: "User Rating" },
              { value: "250+", label: "Expert Chefs" },
            ].map((stat, i) => (
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: i * 0.1 }}
                key={i}
                className={`text-center p-8 rounded-3xl ${themeColors.cardBg} border border-${themeColors.border}`}
              >
                <h3 className={`text-5xl font-bold ${themeColors.accent} mb-2`}>
                  {stat.value}
                </h3>
                <p className={`${themeColors.textSecondary} font-medium`}>
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;
