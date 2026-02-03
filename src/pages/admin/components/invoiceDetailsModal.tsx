import { useEffect } from "react";
import { X, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface InvoiceDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownload: (invoiceId: string) => void;
  onMarkAsPaid: (invoiceId: string) => void;
  invoice: InvoiceData | null;
}

export interface InvoiceData {
  id: string;
  invoiceId: string;
  status: "Unpaid" | "Paid";
  clientName: string;
  clientEmail: string;
  project: string;
  amount: number;
  currency: string;
  dateIssued: string;
  dueDate: string;
  description: string;
}

function InvoiceDetailsModal({
  isOpen,
  onClose,
  onDownload,
  onMarkAsPaid,
  invoice,
}: InvoiceDetailsModalProps) {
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Unpaid":
        return "bg-[#FFEDD5] text-[#C2410C]";
      case "Paid":
        return "bg-[#ECFDF5] text-[#10B981]";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleDownload = () => {
    if (invoice) {
      onDownload(invoice.id);
    }
  };

  const handleMarkAsPaid = () => {
    if (invoice) {
      onMarkAsPaid(invoice.id);
    }
  };

  if (!isOpen || !invoice) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      <div
        className="relative bg-[#FFFFFFF2] rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-6">
            Invoice Details
          </h2>

          <div className="space-y-5">
            <div className="grid grid-cols-2 border-b border-gray-200">
              <div className="pb-5 ">
                <label className="block text-sm font-semibold text-gray-600 mb-1">
                  Invoice ID
                </label>
                <p className="text-base sm:text-lg text-[#0F172A] font-medium">
                  {invoice.invoiceId}
                </p>
              </div>

              <div className="pb-5">
                <label className="block text-sm font-semibold text-gray-600 mb-2">
                  Status
                </label>
                <span
                  className={cn(
                    "inline-flex items-center rounded-full text-xs sm:text-sm font-bold py-1 px-4",
                    getStatusColor(invoice.status)
                  )}
                >
                  {invoice.status}
                </span>
              </div>
            </div>

            <div className="pb-5 border-b border-gray-200">
              <label className="block text-sm font-semibold text-gray-600 mb-2">
                Client
              </label>
              <p className="text-base sm:text-lg text-[#0F172A] font-bold mb-1">
                {invoice.clientName}
              </p>
              <p className="text-sm sm:text-base text-[#64748B] border-b border-gray-200">
                {invoice.clientEmail}
              </p>
            </div>

            <div className="pb-5 border-b border-gray-200">
              <label className="block text-sm font-semibold text-gray-600 mb-1">
                Project
              </label>
              <p className="text-base sm:text-lg text-[#0F172A] font-bold">
                {invoice.project}
              </p>
            </div>

            <div className="pb-5 border-b border-gray-200">
              <label className="block text-sm font-semibold text-gray-600 mb-2">
                Amount
              </label>
              <div className="flex items-baseline gap-4 text-2xl sm:text-3xl font-bold border-b border-gray-200">
                <p className=" text-[#0F172A] ">
                  {formatCurrency(invoice.amount, invoice.currency)}
                </p>
                <p className="">{invoice.currency}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 border-b border-gray-200">
              <div className="pb-5 border-b border-gray-200">
                <label className="block text-sm text-[#64748B] mb-1">
                  Date Issued
                </label>
                <p className="text-base sm:text-lg text-[#0F172A]">
                  {invoice.dateIssued}
                </p>
              </div>
              <div className="pb-5 border-b border-gray-200">
                <label className="block text-sm text-[#64748B] mb-1">
                  Due Date
                </label>
                <p className="text-base sm:text-lg text-[#0F172A]">
                  {invoice.dueDate}
                </p>
              </div>
            </div>

            <div>
              <label className="block text-sm text-[#64748B] mb-1">
                Description
              </label>
              <p className="text-base sm:text-lg text-[#0F172A] border-b border-gray-200">
                {invoice.description}
              </p>
            </div>
          </div>

          <div className="lg:flex space-y-3 gap-3 sm:gap-4 mt-6">
            <Button
              onClick={onClose}
              className="flex-1 bg-white border border-[#6366F1] text-[#6366F1] hover:bg-purple-50 rounded-3xl p-6 text-base font-semibold w-full"
            >
              Close
            </Button>
            <Button
              onClick={handleDownload}
              className="flex-1 bg-white border border-[#6366F1] text-[#6366F1] hover:bg-purple-50 rounded-3xl p-6 text-base font-semibold flex items-center justify-center gap-2 w-full"
            >
              <Download className="w-5 h-5" />
              Download
            </Button>
            {invoice.status === "Unpaid" && (
              <Button
                onClick={handleMarkAsPaid}
                className="flex-1 bg-linear-to-r from-[#6366F1] to-[#818CF8] hover:from-[#4F46E5] hover:to-[#7C3AED] text-white rounded-3xl p-6 text-base font-semibold w-full"
              >
                Mark as Paid
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default InvoiceDetailsModal;
