import { useEffect } from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ResendInvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSend: (invoiceId: string) => void;
  invoiceId: string;
  clientEmail: string;
}

function ResendInvoiceModal({
  isOpen,
  onClose,
  onSend,
  invoiceId,
  clientEmail,
}: ResendInvoiceModalProps) {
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

  const handleSend = () => {
    onSend(invoiceId);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      <div
        className="relative bg-[#FFFFFFF2] rounded-xl shadow-xl w-full max-w-md p-6 sm:p-8 z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-linear-to-b from-[#6366F1] to-[#818CF8] flex items-center justify-center">
            <Mail className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] text-center mb-4">
          Resend Invoice?
        </h2>

        <p className="text-sm sm:text-base text-gray-600 text-center mb-6">
          Send invoice{" "}
          <span className="font-bold text-[#64748B]">{invoiceId}</span> to{" "}
          <span className="font-bold text-[#64748B]">{clientEmail}</span> ?
        </p>

        <div className="flex gap-3 sm:gap-4">
          <Button
            onClick={onClose}
            className="flex-1 bg-white border border-[#6366F1] text-[#6366F1] hover:bg-purple-50 rounded-3xl p-6 text-base font-semibold"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSend}
            className="flex-1 bg-linear-to-r from-[#6366F1] to-[#818CF8] hover:from-[#4F46E5] hover:to-[#7C3AED] text-white rounded-3xl p-6 text-base font-semibold flex items-center justify-center gap-2"
          >
            <Mail className="w-5 h-5" />
            Send
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ResendInvoiceModal;
