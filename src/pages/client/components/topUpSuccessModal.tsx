import { useEffect } from "react";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TopUpSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  newBalance: number;
}

function TopUpSuccessModal({
  isOpen,
  onClose,
  newBalance,
}: TopUpSuccessModalProps) {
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
        className="relative bg-[#FFFFFFF2] rounded-xl shadow-xl w-full max-w-md p-6 sm:p-8 z-10 "
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#22C55E] flex items-center justify-center">
            <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
          </div>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] text-center mb-2">
          Top Up Successful!
        </h2>
        <p className="text-sm sm:text-base text-gray-600 text-center mb-6">
          Your balance has been updated
        </p>

        <div className="mb-6 bg-linear-to-b from-[#F0FDF4] to-[#ECFDF5] border border-[#BBF7D0] rounded-2xl p-6">
          <p className="text-sm sm:text-base text-gray-600 text-center mb-2">
            New Balance
          </p>
          <p className="text-3xl sm:text-4xl font-bold text-green-500 text-center">
            {formatCurrency(newBalance)}
          </p>
        </div>
        <Button
          onClick={onClose}
          className="w-full bg-[#6366F1] hover:bg-[#4F46E5] text-white rounded-3xl p-6 text-base font-semibold"
        >
          Done
        </Button>
      </div>
    </div>
  );
}

export default TopUpSuccessModal;
