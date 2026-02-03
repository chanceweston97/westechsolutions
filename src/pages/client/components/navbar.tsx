import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Wallet,
  ChevronDown,
  Settings,
  LogOut,
  Menu,
  UserRound,
} from "lucide-react";
import { cn } from "@/lib/utils";
import TopUpModal from "./topUpModal";
import ConfirmTopupModal from "./confirmTopupModal";
import TopUpSuccessModal from "./topUpSuccessModal";

interface UserData {
  name: string;
  email: string;
  avatar?: string;
}

interface NavbarProps {
  onMenuClick?: () => void;
}

function Navbar({ onMenuClick }: NavbarProps) {
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [walletBalance, setWalletBalance] = useState(3000);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [isTopUpModalOpen, setIsTopUpModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState<number>(0);

  const [userData] = useState<UserData>({
    name: "John Doe",
    email: "john@example.com",
  });

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSignOut = () => {
    console.log("Signing out...");
    navigate("/client/");
    setIsDropdownOpen(false);
  };

  const handleSettings = () => {
    navigate("/client/dashboard/settings");
    setIsDropdownOpen(false);
  };

  const handleAddFunds = () => {
    setIsTopUpModalOpen(true);
  };

  const handleTopUpContinue = (amount: number) => {
    setSelectedAmount(amount);
    setIsTopUpModalOpen(false);
    setIsConfirmModalOpen(true);
  };

  const handleTopUpBack = () => {
    setIsConfirmModalOpen(false);
    setIsTopUpModalOpen(true);
  };

  const handleTopUpClose = () => {
    setIsTopUpModalOpen(false);
  };

  const handleConfirmClose = () => {
    setIsConfirmModalOpen(false);
  };

  const handleConfirmPayment = () => {
    setWalletBalance((prev) => prev + selectedAmount);
    setIsConfirmModalOpen(false);
    setIsSuccessModalOpen(true);
  };

  const handleSuccessClose = () => {
    setIsSuccessModalOpen(false);
  };
  const paymentMethod = {
    lastForDigit: "4242",
    isPrimary: true,
  };

  return (
    <header className="bg-[#000000] text-white h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 relative z-50">
      <div className="flex items-center gap-4">
        {onMenuClick && (
          <button
            onClick={onMenuClick}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Toggle sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <button
          onClick={handleAddFunds}
          className="flex items-center gap-2 px-3 sm:px-4 py-2 border border-[#6366F1] rounded-lg hover:bg-[#6366F1]/10 transition-colors"
        >
          <Wallet className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-sm sm:text-base font-medium">
            ${walletBalance.toLocaleString()}
          </span>
          <span className="text-lg font-bold">+</span>
        </button>
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-4 sm:gap-3 hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-linear-to-br from-[#6366F1] to-[#818CF8] flex items-center justify-center shrink-0">
              <span className="text-white font-semibold text-sm sm:text-base">
                <UserRound />
              </span>
            </div>

            <div className="hidden sm:block text-left">
              <p className="text-sm sm:text-base font-medium">
                {userData.name}
              </p>
              <p className="text-xs sm:text-sm text-gray-400">
                {userData.email}
              </p>
            </div>

            <ChevronDown
              className={cn(
                "w-4 h-4 sm:w-5 sm:h-5 transition-transform",
                isDropdownOpen && "transform rotate-180"
              )}
            />
          </button>

          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
              <div className="px-4 py-3 border-b border-gray-200">
                <p className="text-sm font-semibold text-[#0F172A]">
                  {userData.name}
                </p>
                <p className="text-xs text-gray-600 mt-1">{userData.email}</p>
              </div>
              <div className="py-1">
                <button
                  onClick={handleSettings}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-[#0F172A] hover:bg-gray-100 transition-colors"
                >
                  <Settings className="w-4 h-4" />
                  <span>Settings</span>
                </button>

                <button
                  onClick={handleSignOut}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <TopUpModal
        isOpen={isTopUpModalOpen}
        onClose={handleTopUpClose}
        onContinue={handleTopUpContinue}
      />

      <ConfirmTopupModal
        isOpen={isConfirmModalOpen}
        onClose={handleConfirmClose}
        onBack={handleTopUpBack}
        onConfirm={handleConfirmPayment}
        amount={selectedAmount}
        currentBalance={walletBalance}
        paymentMethod={paymentMethod}
      />

      <TopUpSuccessModal
        isOpen={isSuccessModalOpen}
        onClose={handleSuccessClose}
        newBalance={walletBalance}
      />
    </header>
  );
}

export default Navbar;
