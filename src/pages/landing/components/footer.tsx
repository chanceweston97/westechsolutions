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
        "glass-panel border-t border-white/10 scroll-slide-up mt-20 relative overflow-hidden",
        isVisible && "visible"
      )}
    >
      {/* Footer Glow Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-[-50%] left-[20%] w-[60vw] h-[60vw] bg-blue-900/20 rounded-full blur-[120px] opacity-20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2 text-glow">
              <span className="bg-blue-600/20 p-2 rounded-lg text-blue-300">
                 <div className="w-6 h-6 rounded-full border-2 border-blue-400"></div>
              </span>
              Nineworx
            </h3>
            <p className="text-blue-100/80 text-sm">
              Building the future of software with precision and excellence.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-blue-100/70">
              <li><a href="#" className="hover:text-blue-400 transition-colors">About</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Blog</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Services</h4>
             <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Web Development</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Mobile Apps</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Cloud Solutions</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Contact</h4>
             <ul className="space-y-2 text-sm text-blue-100/70">
              <li>contact@nineworx.com</li>
              <li>+1 (555) 123-4567</li>
            </ul>
             <div className="flex gap-4 mt-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-blue-600/20 hover:scale-110 transition-all duration-300 border border-transparent hover:border-blue-500/30 shadow-lg hover:shadow-blue-500/20"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-blue-600/20 hover:scale-110 transition-all duration-300 border border-transparent hover:border-blue-500/30 shadow-lg hover:shadow-blue-500/20"><Github className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-blue-600/20 hover:scale-110 transition-all duration-300 border border-transparent hover:border-blue-500/30 shadow-lg hover:shadow-blue-500/20"><Linkedin className="w-5 h-5" /></a>
             </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-12 pt-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Nineworx. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
