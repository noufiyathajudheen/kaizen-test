import { LogOut } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };
  return (
    <header className="container mx-auto text-white">
      <div className="py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold italic">Kaizen</h1>
        <button
          className="bg-white hover:bg-white transition-all text-black text-sm rounded-md flex items-center gap-2 p-2"
          onClick={handleLogout}
        >
          Logout
          <LogOut className="w-[14px] h-[14px]" />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
