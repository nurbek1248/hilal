import { useState } from "react";
import { useLanguage, Lang } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Menu, X, User, LogIn, Settings } from "lucide-react";
import { Link } from "react-router-dom";
import logoDark from "@/assets/logo-dark.png";
import logoLight from "@/assets/logo-light.png";

interface NavbarProps {
  onProfileClick?: () => void;
}

const Navbar = ({ onProfileClick }: NavbarProps) => {
  const { lang, setLang, t } = useLanguage();
  const { isDark, toggle } = useTheme();
  const { user, isAdmin } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const langs: Lang[] = ["uz", "ru", "en"];

  const navLinks = [
    { label: t("about"), href: "#about" },
    { label: t("rooms"), href: "#rooms" },
    { label: t("contact"), href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-effect shadow-sm transition-all duration-500" style={{ height: "80px" }}>
      <div className="container mx-auto h-full flex items-center justify-between px-4">
        {/* Left nav links - desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-xs tracking-widest uppercase text-foreground/80 hover:text-foreground transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            className="text-foreground p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Center logo */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <Link to="/">
            <img
              src={isDark ? logoLight : logoDark}
              alt="Hilol Hotel"
              className="h-28 w-auto transition-all duration-500"
            />
          </Link>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-4">
          {/* Profile Button - Right side of header */}
          {user ? (
            <div className="hidden md:flex items-center gap-2">
              {/* Admin Panel Link */}
              {isAdmin && (
                <Link
                  to="/admin"
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-medium text-sm hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300"
                  aria-label="Admin Panel"
                >
                  <Settings size={18} />
                  <span>Admin</span>
                </Link>
              )}
              <button
                onClick={onProfileClick}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-accent to-yellow-500 text-black font-medium text-sm hover:shadow-lg hover:shadow-accent/30 transition-all duration-300"
                aria-label="Open profile"
              >
                <User size={18} />
                <span>{t("profile") || "Kabinet"}</span>
              </button>
            </div>
          ) : (
            <Link
              to="/auth"
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-accent to-yellow-500 text-black font-medium text-sm hover:shadow-lg hover:shadow-accent/30 transition-all duration-300"
            >
              <LogIn size={18} />
              <span>{t("login") || "Kirish"}</span>
            </Link>
          )}

          {/* Language switcher */}
          <div className="flex items-center gap-1 text-xs font-body tracking-wider">
            {langs.map((l, i) => (
              <span key={l} className="flex items-center">
                <button
                  onClick={() => setLang(l)}
                  className={`uppercase transition-colors duration-200 ${
                    lang === l ? "text-accent font-semibold" : "text-foreground/60 hover:text-foreground"
                  }`}
                >
                  {l}
                </button>
                {i < langs.length - 1 && <span className="text-foreground/30 mx-1">|</span>}
              </span>
            ))}
          </div>

          {/* Theme toggle */}
          <button
            onClick={toggle}
            className="p-2 rounded-full text-foreground/70 hover:text-foreground transition-colors duration-300"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass-effect border-t border-border animate-fade-in">
          <nav className="flex flex-col items-center gap-4 py-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-sm tracking-widest uppercase text-foreground/80 hover:text-foreground"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
