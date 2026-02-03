import { Link } from "react-router-dom";
import { Mail, Github, Linkedin, Twitter } from "lucide-react";
import Logo from "@/assets/Logo.png";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

function Footer() {
  const { elementRef, isVisible } = useScrollAnimation({
    threshold: 0.1,
    delay: 0,
  });

  return (
    <footer
      ref={elementRef as React.RefObject<HTMLElement>}
      className={cn(
        "bg-[oklch(0.15_0.05_260)] text-white border-t border-white/10 scroll-slide-up",
        isVisible && "visible"
      )}
    >
      <div className="max-w-7xl mx-auto px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img src={Logo} alt="AngelByte Logo" />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Expert software solutions delivered online with 8 years of
              experience.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-lg">Quick Links</h3>
            <div className="flex flex-col gap-3">
              <Link
                to="/"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Home
              </Link>
              <Link
                to="/services"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Services
              </Link>
              <Link
                to="/pricing"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Pricing
              </Link>
              <Link
                to="/about"
                className="text-gray-400 hover:text-white transition-colors"
              >
                About
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-lg">Services</h3>
            <div className="flex flex-col gap-3">
              <Link
                to="/services"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Web Development
              </Link>
              <Link
                to="/services"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Mobile Apps
              </Link>
              <Link
                to="/services"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Consulting
              </Link>
              <Link
                to="/book-consultation"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Book a Session
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-lg">Contact</h3>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-gray-400">
                <Mail className="w-5 h-5" />
                <a
                  href="mailto:hello@angelbytestudio.com"
                  className="hover:text-white transition-colors"
                >
                  hello@angelbytestudio.com
                </a>
              </div>
              <div className="flex gap-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Github className="w-6 h-6" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Twitter className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2025 AngelByte Studio. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                to="/privacy"
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
