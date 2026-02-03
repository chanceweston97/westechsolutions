import { useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

interface Invoice {
  id: string;
  invoiceId: string;
  description: string;
  issuedDate: string;
  dueDate: string;
  amount: number;
  status: "pending" | "paid";
}

function Invoices() {
  const [invoices] = useState<Invoice[]>([
    {
      id: "1",
      invoiceId: "INV-001",
      description: "E-Commerce Platform - Milestone 1",
      issuedDate: "2024-12-01",
      dueDate: "2024-12-15",
      amount: 2500,
      status: "pending",
    },
    {
      id: "2",
      invoiceId: "INV-002",
      description: "Initial Project Setup",
      issuedDate: "2024-11-15",
      dueDate: "2024-11-30",
      amount: 5000,
      status: "paid",
    },
    {
      id: "3",
      invoiceId: "INV-003",
      description: "Consultation & Planning",
      issuedDate: "2024-10-20",
      dueDate: "2024-11-05",
      amount: 3000,
      status: "paid",
    },
  ]);

  const handleDownload = (invoiceId: string) => {
    console.log(`Downloading invoice: ${invoiceId}`);
  };

  const handlePayNow = (invoiceId: string) => {
    console.log(`Paying invoice: ${invoiceId}`);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F172A] mb-2">
            Invoices
          </h1>
          <p className="text-base sm:text-lg text-gray-600">
            View and manage your invoices
          </p>
        </div>

        <Card className="space-y-4 sm:space-y-6 p-8">
          {invoices.map((invoice) => (
            <InvoiceCard
              key={invoice.id}
              invoice={invoice}
              onDownload={handleDownload}
              onPayNow={handlePayNow}
              formatCurrency={formatCurrency}
            />
          ))}
        </Card>
      </div>
    </div>
  );
}

const InvoiceCard = ({
  invoice,
  onDownload,
  onPayNow,
  formatCurrency,
}: {
  invoice: Invoice;
  onDownload: (invoiceId: string) => void;
  onPayNow: (invoiceId: string) => void;
  formatCurrency: (amount: number) => string;
}) => {
  const isPending = invoice.status === "pending";

  return (
    <div
      className={cn(
        "rounded-xl p-6 sm:p-6 shadow-md",
        isPending
          ? "bg-linear-to-r from-[#FFF7ED] to-[#FEF2F2] border border-[#FED7AA]"
          : "bg-linear-to-r from-green-50 to-emerald-50"
      )}
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="flex flex-col gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-2">
              {invoice.invoiceId}
            </h2>
            <p className="text-sm sm:text-base text-gray-700 mb-4">
              {invoice.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 text-sm text-gray-600">
            <span>Issued: {invoice.issuedDate}</span>
            <span>Due: {invoice.dueDate}</span>
          </div>
        </div>
        <div className="flex flex-col items-start sm:items-end gap-4">
          <div className="text-right">
            <p className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-1">
              {formatCurrency(invoice.amount)}
            </p>
            <span
              className={cn(
                "text-sm font-medium px-4 py-2 rounded-2xl w-fit",
                isPending
                  ? "text-[#374151] bg-[#F3F4F6]"
                  : "text-[#15803D] bg-[#DCFCE7]"
              )}
            >
              {invoice.status}
            </span>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
            <Button
              onClick={() => onDownload(invoice.invoiceId)}
              className={
                "flex items-center gap-2 rounded-3xl px-4 py-2 text-sm font-semibold transition-colors border border-[#6366F1] text-[#6366F1] bg-white"
              }
            >
              <Download className="w-4 h-4" />
              Download
            </Button>
            {isPending && (
              <Button
                onClick={() => onPayNow(invoice.invoiceId)}
                className="bg-[#6366F1] hover:bg-[#4F46E5] text-white rounded-3xl px-4 py-2 text-sm font-semibold"
              >
                Pay Now
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Invoices;
