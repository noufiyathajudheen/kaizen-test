import { LogIn } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (loading) return;
    setLoading(true);
    toast.info("Logging in...");
    setTimeout(() => {
      localStorage.setItem("user", "Noufiya");
      setLoading(false);
      toast.success("Welcome back, Noufiya!");
      navigate("/");
    }, 1500);
  };

  return (
    <div className="container mx-auto flex items-center justify-center h-screen text-white">
      <div className="p-6 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-2xl w-[400px] flex flex-col items-center justify-center gap-6 shadow-xl">
        <div className="text-center">
          <p className="text-3xl font-bold italic tracking-wide">Kaizen</p>
          <p className="text-xs text-gray-400 mt-1">
            Login to your Kaizen account
          </p>
        </div>
        <div className="flex flex-col gap-4 w-full">
          <input
            type="text"
            className="border border-white/20 bg-black/30 rounded-lg w-full p-2 text-sm placeholder:text-white/40 focus:outline-none focus:border-white/40"
            placeholder="Enter your email"
          />
          <input
            type="password"
            className="border border-white/20 bg-black/30 rounded-lg w-full p-2 text-sm placeholder:text-white/40 focus:outline-none focus:border-white/40"
            placeholder="Enter your password"
          />
        </div>
        <button
          onClick={handleLogin}
          disabled={loading}
          className={`rounded-lg w-full flex items-center gap-2 justify-center p-2 text-sm font-medium transition-all ${
            loading
              ? "bg-gray-600 cursor-not-allowed"
              : "bg-white text-black hover:bg-gray-200"
          }`}
        >
          {loading ? "Logging in..." : "Login"}
          {!loading && <LogIn className="w-[14px] h-[14px]" />}
        </button>
      </div>
    </div>
  );
};

export default Login;
