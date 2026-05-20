import React, { useState, useEffect } from "react";
import Login from "./components/Login";
import Calculator from "./components/Calculator";
import HamburgerMenu from "./components/HamburgerMenu";
import DressInventoryTracker from "./index";
import Swal from "sweetalert2";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [goHome, setGoHome] = useState(false);

  useEffect(() => {
    // Check if user is already logged in
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);
    setIsLoading(false);
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    Swal.fire({
      icon: "question",
      title: "Logout?",
      text: "Are you sure you want to logout? Your progress will be saved.",
      showCancelButton: true,
      confirmButtonText: "Yes, Logout",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
    }).then((result) => {
      if (result.isConfirmed) {
        // Save is already handled by localStorage in DressInventoryTracker
        localStorage.removeItem("isLoggedIn");
        setIsLoggedIn(false);
        Swal.fire({
          icon: "success",
          title: "Logged Out",
          text: "You have been successfully logged out.",
          confirmButtonColor: "#3085d6",
        });
      }
    });
  };

  const handleHomeClick = () => {
    setGoHome(!goHome);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-600"></div>
          <p className="mt-4 text-gray-700 font-semibold">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="relative">
      {/* Fixed Header with Logo and Hamburger Menu */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md flex items-center justify-between px-3 py-2">
        {/* Home Logo Button (Top Left) - Very Small */}
        <button
          onClick={handleHomeClick}
          className="p-1 hover:bg-gray-100 rounded transition duration-200 flex-shrink-0"
          title="Go to Home"
        >
          <img
            src="/glintora-logo.svg"
            alt="GLINTORA Home"
            className="h-6 w-6 object-contain"
          />
        </button>

        {/* Hamburger Menu (Top Right) */}
        <HamburgerMenu
          onCalculatorClick={() => setIsCalculatorOpen(true)}
          onLogoutClick={handleLogout}
        />
      </div>

      {/* Main App Content with padding for fixed header */}
      <div className="pt-16">
        <DressInventoryTracker triggerHome={goHome} />
      </div>

      {/* Calculator Overlay */}
      <Calculator
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
      />
    </div>
  );
}
