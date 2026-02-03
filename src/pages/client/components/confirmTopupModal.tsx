import { useEffect } from "react";
import { X, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PaymentMethod {
  lastForDigit: string;
  isPrimary: boolean;
}

interface ConfirmTopupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBack: () => void;
  onConfirm: () => void;
  amount: number;
  currentBalance: number;
  paymentMethod: PaymentMethod;
}

function ConfirmTopupModal({
  isOpen,
  onClose,
  onBack,
  onConfirm,
  amount,
  currentBalance,
  paymentMethod,
}: ConfirmTopupModalProps) {
  const newBalance = currentBalance + amount;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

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

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <div
        className="relative bg-white rounded-xl shadow-xl w-full max-w-md p-6 sm:p-8 z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-6">
          Confirm Top Up
        </h2>

        <div className="mb-6 text-center bg-linear-to-br from-[#EEF2FF] to-[#FAF5FF] border border-[#6366F11A] rounded-lg p-8">
          <p className="text-sm sm:text-base text-[#64748B] mb-2">
            Amount to add
          </p>
          <p className="text-3xl sm:text-4xl font-bold text-[#6366F1] mb-3">
            {formatCurrency(amount)}
          </p>
          <p className="text-sm sm:text-base text-[#64748B]">
            New balance:{" "}
            <span className="font-semibold">{formatCurrency(newBalance)}</span>
          </p>
        </div>
        <div className="mb-6">
          <h3 className="text-base sm:text-sm font-medium text-[#0F172A] mb-3">
            Payment Method
          </h3>
          <div className="bg-linear-to-b from-[#6366F1] to-[#818CF8] rounded-xl p-4 sm:p-5 relative">
            <div className="flex items-center gap-4">
              <CreditCard className="w-4 h-4 sm:w-10 sm:h-10 text-white shrink-0" />
              <div className="flex-1">
                <p className="text-[#0F172A] text-lg sm:text-xl font-semibold mb-1">
                  **** {paymentMethod.lastForDigit}
                </p>
                <p className="text-white/80 text-sm">
                  {paymentMethod.isPrimary ? "Primary card" : "Card"}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-3 sm:gap-4">
          <Button
            onClick={onBack}
            className="flex-1 bg-white border border-[#6366F1] text-[#6366F1] hover:bg-purple-50 rounded-3xl p-6 text-base font-semibold"
          >
            Back
          </Button>
          <Button
            onClick={onConfirm}
            className="flex-1 bg-[#6366F1] hover:bg-[#4F46E5] text-white rounded-3xl p-6 text-base font-semibold"
          >
            Confirm Payment
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmTopupModal;
