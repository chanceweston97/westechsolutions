import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface TopUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onContinue: (amount: number) => void;
}

const predefinedAmounts = [500, 1000, 2500, 5000];

function TopUpModal({ isOpen, onClose, onContinue }: TopUpModalProps) {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!isOpen) {
      setSelectedAmount(null);
      setCustomAmount("");
      setError("");
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount("");
    setError("");
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      setCustomAmount(value);
      setSelectedAmount(null);
      setError("");
    }
  };

  const handleContinue = () => {
    let amount: number;

    if (customAmount.trim()) {
      amount = parseFloat(customAmount);
      if (isNaN(amount) || amount <= 0) {
        setError("Please enter a valid amount");
        return;
      }
      if (amount < 1) {
        setError("Minimum amount is $1");
        return;
      }
    } else if (selectedAmount !== null) {
      amount = selectedAmount;
    } else {
      setError("Please select an amount or enter a custom amount");
      return;
    }

    onContinue(amount);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <div
        className="relative bg-[#FFFFFFF2] rounded-xl shadow-xl w-full max-w-md p-6 sm:p-10 z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-2">
          Top Up Balance
        </h2>
        <p className="text-sm sm:text-base text-[#0F172A] font-medium mb-6">
          Select Amount
        </p>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6">
          {predefinedAmounts.map((amount) => (
            <button
              key={amount}
              onClick={() => handleAmountSelect(amount)}
              className={cn(
                "px-4 py-3 sm:py-4 rounded-lg border-2 transition-all text-center",
                selectedAmount === amount
                  ? "border-[#6366F1] bg-purple-50"
                  : "border-gray-300 hover:border-purple-300 hover:bg-purple-50/50"
              )}
            >
              <span className="text-lg sm:text-xl font-bold text-[#0F172A]">
                $ {amount.toLocaleString()}
              </span>
            </button>
          ))}
        </div>
        <div className="mb-6">
          <p className="text-sm sm:text-base text-[#0F172A] mb-2">
            Or enter custom amount
          </p>
          <div>
            <input
              type="text"
              id="customAmount"
              value={customAmount}
              onChange={handleCustomAmountChange}
              placeholder="Enter amount"
              className={cn(
                "w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all text-sm sm:text-base bg-white text-black",
                error
                  ? "border-red-500"
                  : "border-gray-300 focus:border-purple-500"
              )}
            />
            {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
          </div>
        </div>
        <div className="flex gap-3 sm:gap-4">
          <Button
            onClick={onClose}
            className="flex-1 bg-white border border-[#6366F1] text-[#6366F1] hover:bg-purple-50 rounded-3xl p-6 text-base font-medium"
          >
            Cancel
          </Button>
          <Button
            onClick={handleContinue}
            className="flex-1 bg-[#6366F180] hover:bg-[#4e46e5a8] text-white rounded-3xl p-6 text-base font-semibold"
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
}

export default TopUpModal;
