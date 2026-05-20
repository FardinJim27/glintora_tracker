import React, { useState, useEffect } from "react";

interface CalculatorProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Calculator({ isOpen, onClose }: CalculatorProps) {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  // Add keyboard event listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      // Numbers
      if (e.key >= "0" && e.key <= "9") {
        e.preventDefault();
        handleNumber(e.key);
      }
      // Decimal point
      else if (e.key === ".") {
        e.preventDefault();
        handleDecimal();
      }
      // Operations
      else if (e.key === "+") {
        e.preventDefault();
        handleOperation("+");
      } else if (e.key === "-") {
        e.preventDefault();
        handleOperation("-");
      } else if (e.key === "*") {
        e.preventDefault();
        handleOperation("×");
      } else if (e.key === "/") {
        e.preventDefault();
        handleOperation("÷");
      } else if (e.key === "%") {
        e.preventDefault();
        handleOperation("%");
      }
      // Equals
      else if (e.key === "Enter" || e.key === "=") {
        e.preventDefault();
        handleEquals();
      }
      // Backspace
      else if (e.key === "Backspace") {
        e.preventDefault();
        handleBackspace();
      }
      // Escape to close
      else if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
      // Clear
      else if (e.key.toLowerCase() === "c") {
        e.preventDefault();
        handleClear();
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [isOpen, onClose, waitingForNewValue, display, previousValue, operation]);

  const handleNumber = (num: string) => {
    if (waitingForNewValue) {
      setDisplay(num);
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }
  };

  const handleDecimal = () => {
    if (!display.includes(".")) {
      setDisplay(display + ".");
      setWaitingForNewValue(false);
    }
  };

  const handleOperation = (op: string) => {
    const currentValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(currentValue);
    } else if (operation) {
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }

    setOperation(op);
    setWaitingForNewValue(true);
  };

  const calculate = (prev: number, current: number, op: string): number => {
    switch (op) {
      case "+":
        return prev + current;
      case "-":
        return prev - current;
      case "×":
        return prev * current;
      case "÷":
        return current !== 0 ? prev / current : 0;
      case "%":
        return prev % current;
      default:
        return current;
    }
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const currentValue = parseFloat(display);
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(true);
    }
  };

  const handleClear = () => {
    setDisplay("0");
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay("0");
    }
  };

  const handleToggleSign = () => {
    setDisplay(String(parseFloat(display) * -1));
  };

  return (
    <div
      className={`fixed inset-0 z-40 transition-opacity duration-300 ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      onClick={onClose}
    >
      <div
        className={`fixed right-0 top-0 bottom-0 w-80 sm:w-96 bg-gradient-to-b from-gray-900 to-gray-800 shadow-2xl transition-transform duration-300 ease-out transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Close Button */}
        <div className="relative px-4 pt-4 pb-2 flex justify-between items-center">
          <h2 className="text-white text-lg font-bold">Calculator</h2>
          {/* Red Close Button at Top Right */}
          <button
            onClick={onClose}
            className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-full transition duration-200 shadow-lg flex-shrink-0 z-50"
            title="Close (ESC)"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="p-4 h-full flex flex-col">
          {/* Display */}
          <div className="bg-black rounded-2xl p-4 mb-6 flex-shrink-0">
            <div className="text-white text-right text-4xl font-mono break-words overflow-hidden max-h-24">
              {display.length > 12 ? display.slice(-12) : display}
            </div>
          </div>

          {/* Buttons Grid */}
          <div className="flex-1 grid grid-cols-4 gap-2 pb-4">
            {/* Row 1 */}
            <button
              onClick={handleClear}
              className="col-span-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl transition"
            >
              CLEAR
            </button>
            <button
              onClick={handleBackspace}
              className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-xl transition"
            >
              ←
            </button>
            <button
              onClick={() => handleOperation("÷")}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition text-lg"
            >
              ÷
            </button>

            {/* Row 2 */}
            {[7, 8, 9].map((num) => (
              <button
                key={num}
                onClick={() => handleNumber(String(num))}
                className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 rounded-xl transition text-lg"
              >
                {num}
              </button>
            ))}
            <button
              onClick={() => handleOperation("×")}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition text-lg"
            >
              ×
            </button>

            {/* Row 3 */}
            {[4, 5, 6].map((num) => (
              <button
                key={num}
                onClick={() => handleNumber(String(num))}
                className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 rounded-xl transition text-lg"
              >
                {num}
              </button>
            ))}
            <button
              onClick={() => handleOperation("-")}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition text-lg"
            >
              −
            </button>

            {/* Row 4 */}
            {[1, 2, 3].map((num) => (
              <button
                key={num}
                onClick={() => handleNumber(String(num))}
                className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 rounded-xl transition text-lg"
              >
                {num}
              </button>
            ))}
            <button
              onClick={() => handleOperation("+")}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition text-lg"
            >
              +
            </button>

            {/* Row 5 */}
            <button
              onClick={() => handleNumber("0")}
              className="col-span-2 bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 rounded-xl transition text-lg"
            >
              0
            </button>
            <button
              onClick={handleDecimal}
              className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 rounded-xl transition text-lg"
            >
              .
            </button>
            <button
              onClick={handleEquals}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition text-lg"
            >
              =
            </button>

            {/* Additional Operations */}
            <button
              onClick={() => handleOperation("%")}
              className="col-span-2 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-xl transition text-sm"
            >
              MOD
            </button>
            <button
              onClick={handleToggleSign}
              className="col-span-2 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-xl transition text-sm"
            >
              +/−
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
