import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";

interface LoginProps {
  onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    // Trigger form reveal animation after a short delay
    const timer = setTimeout(() => setFormVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate a brief delay for better UX
    setTimeout(() => {
      if (username === "glintora" && password === "glintora@2026") {
        localStorage.setItem("isLoggedIn", "true");
        onLogin();
      } else {
        Swal.fire({
          icon: "error",
          title: "Login Failed",
          text: "Invalid username or password. Please try again.",
          confirmButtonColor: "#d33",
        });
      }
      setIsLoading(false);
    }, 500);
  };

  // Generate random particle positions
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 15 + Math.random() * 10,
  }));

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="animated-bg absolute inset-0 z-0" />

      {/* Floating Particles */}
      <div className="absolute inset-0 z-1 pointer-events-none">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="particle-dot absolute"
            style={{
              left: `${particle.left}%`,
              top: "-10px",
              animation: `particleFloat ${particle.duration}s infinite ease-in-out`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Noise Overlay */}
      <div className="noise-overlay absolute inset-0 z-2" />

      {/* Main Content */}
      <div className="max-w-md w-full relative z-10">
        {/* Card Container */}
        <div
          className={`bg-black/90 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-12 border border-amber-500/30 transition-all duration-1000 ${
            formVisible ? "reveal-scale active" : "reveal-scale"
          }`}
        >
          {/* Logo Container with Animation */}
          <div className="mb-8 flex justify-center">
            <div className="relative h-32 w-32 md:h-40 md:w-40 flex items-center justify-center">
              {/* Animated Glow Ring */}
              <div
                className="absolute inset-0 animate-pulse rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(201,169,110,0.3), transparent)",
                }}
              />

              {/* Logo */}
              <img
                src="/glintora-logo.svg"
                alt="GLINTORA Logo"
                className="h-full w-full object-contain drop-shadow-lg logo-glow logo-float"
              />
            </div>
          </div>

          {/* Decorative Line */}
          <div className="flex justify-center mb-8">
            <div className="gold-line" style={{ width: "100px" }} />
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Username Input */}
            <div
              className={`transition-all duration-500 ${
                formVisible ? "reveal-left active" : "reveal-left"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border-2 border-amber-600/50 rounded-xl focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-300/50 transition bg-black/80 backdrop-blur-sm text-amber-300 placeholder-amber-500/70 font-semibold"
                disabled={isLoading}
              />
            </div>

            {/* Password Input */}
            <div
              className={`transition-all duration-500 ${
                formVisible ? "reveal-left active" : "reveal-left"
              }`}
              style={{ transitionDelay: "400ms" }}
            >
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border-2 border-amber-600/50 rounded-xl focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-300/50 transition bg-black/80 backdrop-blur-sm text-amber-300 placeholder-amber-500/70 font-semibold"
                disabled={isLoading}
              />
            </div>

            {/* Login Button */}
            <div
              className={`transition-all duration-500 ${
                formVisible ? "reveal-scale active" : "reveal-scale"
              }`}
              style={{ transitionDelay: "600ms" }}
            >
              <button
                type="submit"
                disabled={isLoading}
                className="w-full glow-btn bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition duration-200 shadow-lg"
              >
                {isLoading ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="animate-spin">⚡</span>
                    Logging in...
                  </span>
                ) : (
                  "LOGIN"
                )}
              </button>
            </div>
          </form>

          {/* Decorative Line */}
          <div className="flex justify-center mt-8 mb-4">
            <div className="gold-line" style={{ width: "80px" }} />
          </div>

          {/* Footer */}
          <div
            className={`text-center transition-all duration-500 ${
              formVisible ? "reveal active" : "reveal"
            }`}
            style={{ transitionDelay: "800ms" }}
          >
            <p className="text-amber-300 text-sm font-semibold tracking-wider">
              ELEGANCE IN EVERY THREAD
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
