import { useState, useEffect } from "react";
import { X, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CreateInvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSend: (invoiceData: InvoiceData) => void;
}

export interface InvoiceData {
  clientName: string;
  clientEmail: string;
  project: string;
  amount: number;
  currency: string;
  paymentDeadline: string;
  description: string;
}

function CreateInvoiceModal({
  isOpen,
  onClose,
  onSend,
}: CreateInvoiceModalProps) {
  const [formData, setFormData] = useState<InvoiceData>({
    clientName: "",
    clientEmail: "",
    project: "",
    amount: 0,
    currency: "USD",
    paymentDeadline: "",
    description: "",
  });

  useEffect(() => {
    if (!isOpen) {
      setFormData({
        clientName: "",
        clientEmail: "",
        project: "",
        amount: 0,
        currency: "USD",
        paymentDeadline: "",
        description: "",
      });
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

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "amount" ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSend = () => {
    if (
      !formData.clientName ||
      !formData.clientEmail ||
      !formData.project ||
      !formData.amount ||
      !formData.paymentDeadline
    ) {
      alert("Please fill in all required fields");
      return;
    }
    onSend(formData);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <div
        className="relative bg-[#FFFFFFF2] rounded-xl shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto z-10"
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
            Create Invoice
          </h2>

          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="clientName"
                  className="block text-sm font-semibold text-[#0F172A] mb-2"
                >
                  Client Name
                </label>
                <input
                  type="text"
                  id="clientName"
                  name="clientName"
                  value={formData.clientName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all text-sm sm:text-base bg-gray-50 text-[#0F172A]"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label
                  htmlFor="amount"
                  className="block text-sm font-semibold text-[#0F172A] mb-2"
                >
                  Amount
                </label>
                <input
                  type="number"
                  id="amount"
                  name="amount"
                  value={formData.amount || ""}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all text-sm sm:text-base bg-gray-50 text-[#0F172A]"
                  placeholder="2500"
                  min="0"
                  step="0.01"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="clientEmail"
                  className="block text-sm font-semibold text-[#0F172A] mb-2"
                >
                  Client Email
                </label>
                <input
                  type="email"
                  id="clientEmail"
                  name="clientEmail"
                  value={formData.clientEmail}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all text-sm sm:text-base bg-gray-50 text-[#0F172A]"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="currency"
                  className="block text-sm font-semibold text-[#0F172A] mb-2"
                >
                  Currency
                </label>
                <select
                  id="currency"
                  name="currency"
                  value={formData.currency}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all text-sm sm:text-base bg-gray-50 text-[#0F172A] appearance-none cursor-pointer"
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                  <option value="CAD">CAD</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="project"
                  className="block text-sm font-semibold text-[#0F172A] mb-2"
                >
                  Project
                </label>
                <select
                  id="project"
                  name="project"
                  value={formData.project}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all text-sm sm:text-base bg-gray-50 text-[#0F172A] appearance-none cursor-pointer"
                >
                  <option value="">Select project...</option>
                  <option value="E-Commerce Platform">
                    E-Commerce Platform
                  </option>
                  <option value="Mobile App Development">
                    Mobile App Development
                  </option>
                  <option value="Analytics Dashboard">
                    Analytics Dashboard
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="paymentDeadline"
                  className="block text-sm font-semibold text-[#0F172A] mb-2"
                >
                  Payment Deadline
                </label>
                <div className="relative">
                  <input
                    type="date"
                    id="paymentDeadline"
                    name="paymentDeadline"
                    value={formData.paymentDeadline}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 pr-10 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all text-sm sm:text-base bg-gray-50 text-[#0F172A]"
                    placeholder="mm/dd/yyyy"
                  />
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="description"
                className="block text-sm font-semibold text-[#0F172A] mb-2"
              >
                Description / Notes
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all text-sm sm:text-base bg-gray-50 text-[#0F172A] resize-none"
                placeholder="Invoice description..."
              />
            </div>
          </div>

          <div className="flex gap-3 sm:gap-4 mt-8">
            <Button
              onClick={onClose}
              className="flex-1 bg-white border-2 border-[#6366F1] text-[#6366F1] hover:bg-purple-50 rounded-3xl p-6 text-base font-semibold"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSend}
              className="flex-1 bg-linear-to-r from-[#6366F1] to-[#818CF8] hover:from-[#4F46E5] hover:to-[#7C3AED] text-white rounded-3xl p-6 text-base font-semibold flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              Send Invoice
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateInvoiceModal;
