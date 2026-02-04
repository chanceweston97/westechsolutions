import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Slack, Menu, X } from "lucide-react";
import Logo from "@/assets/Logo.png";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";
function Nav() {
  const Navigate = useNavigate();
  const pathname = useLocation().pathname;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    Navigate("/client");
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/services", label: "Services" },
    { to: "/pricing", label: "Pricing" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <nav className="bg-[oklch(0.15_0.05_260)]/80 backdrop-blur-md sticky top-0 z-50 border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="shrink-0">
            <Link to="/" onClick={closeMobileMenu}>
              <img
                src={Logo}
                alt="Logo"
                className={`${isMobileMenuOpen ? "" : "block"} h-12 w-auto`}
              />
            </Link>
          </div>

          <div className="hidden md:flex md:items-center md:space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "text-lg hover:text-blue-400 transition-colors",
                  pathname === link.to && "font-bold text-blue-400"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex lg:items-center lg:space-x-4">
            <Button
              variant="outline"
              className="border border-white/20 rounded-3xl text-white bg-white/5 hover:text-white hover:bg-white/10 backdrop-blur-sm"
            >
              <Slack className="w-4 h-4" />
              <span className="ml-2">Join Chat</span>
            </Button>

            <Button
              onClick={() => Navigate("/client")}
              className="bg-blue-600 rounded-3xl hover:bg-blue-700 text-white border-none shadow-lg shadow-blue-500/20"
            >
              Client Area
            </Button>
          </div>

          <div className="md:hidden flex items-center space-x-2">
            <Button
              variant="ghost"
              onClick={toggleMobileMenu}
              className="text-white hover:bg-white/10 p-2"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[oklch(0.15_0.05_260)]">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={closeMobileMenu}
                className={cn(
                  "block px-3 py-2 rounded-lg text-base hover:bg-gray-900 transition-colors",
                  pathname === link.to && "font-bold bg-gray-900"
                )}
              >
                {link.label}
              </Link>
            ))}

            <div className="pt-4 space-y-2 border-t border-gray-800">
              <Button
                variant="outline"
                className="w-full border border-white rounded-3xl text-white bg-black hover:text-white hover:bg-white/10 justify-center"
                onClick={closeMobileMenu}
              >
                <Slack className="w-4 h-4" />
                <span className="ml-2">Join Chat</span>
              </Button>
              <Button
                className="w-full bg-[#1E293B] rounded-3xl hover:bg-[#1E293B]/90"
                onClick={closeMobileMenu}
              >
                Client Area
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Nav;
