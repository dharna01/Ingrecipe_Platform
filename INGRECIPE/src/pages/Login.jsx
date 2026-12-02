import React, { useContext, useState } from "react";
import { Eye, EyeOff, Mail, Lock, User, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useTheme } from "../components/ThemeContext";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";


const Login = ({  }) => {
  const { isDarkMode } = useTheme();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setLoading(true); // Set loading to true before API call

      const payload = {
        email: formData.email,
        password: formData.password,
      };

      try {
        const response = await axios.post(
          "http://localhost:3000/user/login",
          payload
        );
       
        toast.success("Login Successful"); // Use toast.success for success messages
        console.log("Login done", response);
        localStorage.setItem("token", JSON.stringify(response.data.token));
        localStorage.setItem("isAuthenticated", JSON.stringify(response.data.isAuthenticated));
         // Dispatch storage event to notify the navbar
  window.dispatchEvent(new Event('storage'));
        navigate("/my-profile");

        // You might want to redirect the user or clear the form here
        setFormData({ email: "", password: "" }); // Clear form after success
       
      } catch (error) {
        toast.error(error.response?.data?.message || "Invalid Credencial"); // Use toast.error for error messages
        console.log("Error while login", error);
      } finally {
        setLoading(false); // Always set loading to false after API call
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme={isDarkMode ? "dark" : "light"}
      />
      <div className="h-[60px]"></div>
      <div
        className={`min-h-screen flex items-center justify-center p-4 
        ${
          isDarkMode
            ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
            : "bg-gradient-to-br from-orange-50 via-white to-amber-50"
        }`}
      >
        <div className="grid md:grid-cols-2 w-full max-w-4xl gap-8">
          {/* Left side - Welcome message */}
          <div
            className="hidden md:flex flex-col justify-center items-center p-8 
            bg-gradient-to-br from-orange-500 to-amber-500 rounded-3xl text-white"
          >
            <h1 className="text-4xl font-bold mb-4">New Here?</h1>
            <p className="text-lg text-center mb-8">
              Sign up and discover new recipes!
            </p>
            <Link to="/register">
              <Button
                variant="outline"
                className={`border-2 border-white  hover:bg-white/20 ${ isDarkMode ? "text-white" : "text-black"
                } `}
              >
                Sign Up
              </Button>
            </Link>
          </div>

          {/* Right side - Login form        border-2 border-white  hover:bg-white/20  */    }
          <Card
            className={`w-full relative overflow-hidden shadow-xl 
            transition-all duration-500 ease-in-out transform hover:shadow-2xl
            ${
              isDarkMode
                ? "backdrop-blur-sm bg-gray-900/80 border-gray-700"
                : "backdrop-blur-sm bg-white/80"
            }`}
          >
            <div className="p-8 relative">
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                  Login to Your Account
                </h2>
                <p
                  className={`mt-2 ${
                    isDarkMode ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  Welcome back!
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input
                    name="email"
                    type="email"
                    placeholder="Email"
                    className={`pl-10 h-12 ${
                      isDarkMode
                        ? "bg-gray-800/50 border-gray-700"
                        : "bg-white/50 border-gray-200"
                    }`}
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && (
                    <p className="text-sm text-red-500 mt-1">{errors.email}</p>
                  )}
                </div>

                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    className={`pl-10 pr-10 h-12 ${
                      isDarkMode
                        ? "bg-gray-800/50 border-gray-700"
                        : "bg-white/50 border-gray-200"
                    }`}
                    value={formData.password}
                    onChange={handleChange}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-orange-500"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                  {errors.password && (
                    <p className="text-sm text-red-500 mt-1">
                      {errors.password}
                    </p>
                  )}
                </div>

                <Button
                  disabled={loading}
                  type="submit"
                  className="w-full disabled:opacity-70 h-12 bg-gradient-to-r from-orange-500 to-amber-500 
                    hover:from-orange-600 hover:to-amber-600 text-white"
                >
                  {loading ? "Submitting..." : "Login"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>

              <div className="mt-6 text-center md:hidden">
                <p
                  className={`${
                    isDarkMode ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  New here?{" "}
                  <Link
                    to="/register"
                    className="text-orange-500 hover:text-orange-600 font-medium"
                  >
                    Create Account
                  </Link>
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
};

export default Login;
