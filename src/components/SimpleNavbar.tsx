import { useState } from "react";
import { Link } from "react-router-dom";
import logoDark from "@/assets/logo-dark.png";
import logoLight from "@/assets/logo-light.png";

const SimpleNavbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = false;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm" style={{ height: "80px" }}>
      <div className="container mx-auto h-full flex items-center justify-between px-4">
        {/* Left nav links - desktop */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-sm text-gray-600 hover:text-gray-900">
            About
          </a>
          <a href="#rooms" className="text-sm text-gray-600 hover:text-gray-900">
            Rooms
          </a>
          <a href="#contact" className="text-sm text-gray-600 hover:text-gray-900">
            Contact
          </a>
        </nav>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <Link to="/auth" className="p-2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </Link>
          <button
            className="text-gray-600"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Center logo */}
        <Link to="/" className="absolute left-1/2 -translate-x-1/2">
          <img
            src={isDark ? logoLight : logoDark}
            alt="Hilol Hotel"
            className="h-16 w-auto"
          />
        </Link>

        {/* Right controls */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-xs">
            <span className="text-gray-600">EN</span>
            <span className="text-gray-300 mx-1">|</span>
            <span className="text-gray-400">RU</span>
            <span className="text-gray-300 mx-1">|</span>
            <span className="text-gray-400">UZ</span>
          </div>

          <Link to="/auth">
            <button className="px-4 py-2 text-sm border border-gray-300 rounded hover:bg-gray-50">
              Sign In
            </button>
          </Link>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <nav className="flex flex-col items-center gap-4 py-6">
            <a href="#about" className="text-sm text-gray-600 hover:text-gray-900" onClick={() => setMobileOpen(false)}>
              About
            </a>
            <a href="#rooms" className="text-sm text-gray-600 hover:text-gray-900" onClick={() => setMobileOpen(false)}>
              Rooms
            </a>
            <a href="#contact" className="text-sm text-gray-600 hover:text-gray-900" onClick={() => setMobileOpen(false)}>
              Contact
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default SimpleNavbar;