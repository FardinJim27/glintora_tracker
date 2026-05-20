import React, { useState } from "react";

interface HamburgerMenuProps {
  onCalculatorClick: () => void;
  onLogoutClick: () => void;
}

export default function HamburgerMenu({
  onCalculatorClick,
  onLogoutClick,
}: HamburgerMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleCalculatorClick = () => {
    onCalculatorClick();
    setIsOpen(false);
  };

  const handleLogoutClick = () => {
    onLogoutClick();
    setIsOpen(false);
  };

  return (
    <div className="relative ml-auto">
      {/* Hamburger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-1 hover:bg-gray-200 rounded transition duration-200 flex-shrink-0"
        aria-label="Toggle menu"
      >
        <svg
          className="w-6 h-6 text-gray-800"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg z-50 overflow-hidden border border-gray-200">
          <button
            onClick={handleCalculatorClick}
            className="w-full text-left px-4 py-3 hover:bg-purple-50 text-gray-800 font-medium transition flex items-center gap-2 border-b border-gray-100"
          >
            <svg
              className="w-5 h-5 text-purple-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
              />
            </svg>
            Calculator
          </button>
          <button
            onClick={handleLogoutClick}
            className="w-full text-left px-4 py-3 hover:bg-red-50 text-red-600 font-medium transition flex items-center gap-2"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
