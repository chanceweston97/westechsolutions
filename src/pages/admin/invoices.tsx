import { useState } from "react";
import { Plus, Eye, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import CreateInvoiceModal from "./components/createInvoiceModal";
import type { InvoiceData as CreateInvoiceData } from "./components/createInvoiceModal";
import InvoiceDetailsModal from "./components/invoiceDetailsModal";
import type { InvoiceData as DetailsInvoiceData } from "./components/invoiceDetailsModal";
import ResendInvoiceModal from "./components/resendInvoiceModal";

interface Invoice {
  id: string;
  invoiceId: string;
  client: string;
  email: string;
  project: string;
  amount: number;
  status: "Unpaid" | "Paid";
  date: string;
  currency: string;
  dueDate: string;
  description: string;
}

function Invoices() {
  const [invoices, setInvoices] = useState<Invoice[]>([
    {
      id: "1",
      invoiceId: "INV-001",
      client: "John Doe",
      email: "johndoe@gmail.com",
      project: "E-Commerce Platform",
      amount: 2500,
      status: "Unpaid",
      date: "2024-12-01",
      currency: "USD",
      dueDate: "2024-12-15",
      description: "Milestone 1 - Frontend Development",
    },
    {
      id: "2",
      invoiceId: "INV-002",
      client: "Sarah Johnson",
      email: "sarah@getMaxListeners.com",
      project: "Mobile App",
      amount: 5000,
      status: "Paid",
      date: "2024-11-15",
      currency: "USD",
      dueDate: "2024-12-15",
      description: "Milestone 1 - Frontend Development",
    },
    {
      id: "3",
      invoiceId: "INV-003",
      client: "Michael Chen",
      email: "michael@gmail.com",
      project: "Analytics Dashboard",
      amount: 3000,
      status: "Paid",
      date: "2024-10-20",
      currency: "USD",
      dueDate: "2024-12-15",
      description: "Milestone 1 - Frontend Development",
    },
  ]);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] =
    useState<DetailsInvoiceData | null>(null);
  const [isResendModalOpen, setIsResendModalOpen] = useState(false);
  const [resendInvoiceId, setResendInvoiceId] = useState("");
  const [resendClientEmail, setResendClientEmail] = useState("");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Unpaid":
        return "bg-[#FFFBEB] text-[#F59E0B]";
      case "Paid":
        return "bg-[#ECFDF5] text-[#10B981]";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleCreateInvoice = () => {
    setIsCreateModalOpen(true);
  };

  const handleCloseCreateModal = () => {
    setIsCreateModalOpen(false);
  };

  const handleSendInvoice = (invoiceData: CreateInvoiceData) => {
    const newInvoiceId = `INV-${String(invoices.length + 1).padStart(3, "0")}`;

    const newInvoice: Invoice = {
      id: String(invoices.length + 1),
      invoiceId: newInvoiceId,
      client: invoiceData.clientName,
      email: invoiceData.clientEmail,
      project: invoiceData.project,
      amount: invoiceData.amount,
      status: "Unpaid",
      date: new Date().toISOString().split("T")[0],
      currency: invoiceData.currency,
      dueDate: invoiceData.paymentDeadline,
      description: invoiceData.description,
    };
    setInvoices((prev) => [newInvoice, ...prev]);

    setIsCreateModalOpen(false);

    console.log("Invoice created:", newInvoice);
  };

  const handleView = (invoiceId: string) => {
    const invoice = invoices.find((inv) => inv.id === invoiceId);
    if (invoice) {
      const invoiceData: DetailsInvoiceData = {
        id: invoice.id,
        invoiceId: invoice.invoiceId,
        status: invoice.status,
        clientName: invoice.client,
        clientEmail: invoice.email,
        project: invoice.project,
        amount: invoice.amount,
        currency: invoice.currency,
        dateIssued: invoice.date,
        dueDate: invoice.dueDate,
        description: invoice.description,
      };
      setSelectedInvoice(invoiceData);
      setIsDetailsModalOpen(true);
    }
  };

  const handleCloseDetailsModal = () => {
    setIsDetailsModalOpen(false);
    setSelectedInvoice(null);
  };

  const handleDownload = (invoiceId: string) => {
    console.log("Download invoice:", invoiceId);
  };

  const handleMarkAsPaid = (invoiceId: string) => {
    setInvoices((prev) =>
      prev.map((invoice) =>
        invoice.id === invoiceId ? { ...invoice, status: "Paid" } : invoice
      )
    );

    if (selectedInvoice) {
      setSelectedInvoice({ ...selectedInvoice, status: "Paid" });
    }
    console.log("Invoice marked as paid:", invoiceId);
  };

  const handleSend = (invoiceId: string) => {
    const invoice = invoices.find((inv) => inv.id === invoiceId);
    if (invoice) {
      setResendInvoiceId(invoice.invoiceId);

      setResendClientEmail(
        `${invoice.client.toLowerCase().replace(/\s+/g, ".")}@example.com`
      );
      setIsResendModalOpen(true);
    }
  };

  const handleCloseResendModal = () => {
    setIsResendModalOpen(false);
    setResendInvoiceId("");
    setResendClientEmail("");
  };

  const handleResendInvoice = (invoiceId: string) => {
    console.log("Resending invoice:", invoiceId);

    handleCloseResendModal();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="">
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F172A] mb-2">
              Invoices
            </h1>
            <p className="text-base sm:text-lg text-gray-600">
              Create and send invoices to clients
            </p>
          </div>
          <Button
            onClick={handleCreateInvoice}
            className="bg-linear-to-r from-[#6366F1] to-[#818CF8] hover:from-[#4F46E5] hover:to-[#7C3AED] text-white rounded-3xl p-6 text-base font-semibold flex items-center gap-2 shrink-0"
          >
            <Plus className="w-5 h-5" />
            Create Invoice
          </Button>
        </div>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    Invoice ID
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    Client
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    Project
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    Amount
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    Date
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {invoices.map((invoice) => (
                  <tr
                    key={invoice.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="text-sm sm:text-base text-[#0F172A] font-medium">
                        {invoice.invoiceId}
                      </p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="text-sm sm:text-base text-[#0F172A] font-medium">
                        {invoice.client}
                      </p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <a
                        href="#"
                        className="text-sm sm:text-base text-gray-600 hover:text-[#6366F1] transition-colors"
                      >
                        {invoice.project}
                      </a>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="text-sm sm:text-base text-[#0F172A] font-bold">
                        {formatCurrency(invoice.amount)}
                      </p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={cn(
                          "inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-medium",
                          getStatusColor(invoice.status)
                        )}
                      >
                        {invoice.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="text-sm sm:text-base text-gray-600">
                        {invoice.date}
                      </p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleView(invoice.id)}
                          className="text-[#3B82F6] hover:text-[#2563EB] transition-colors p-1"
                          aria-label="View invoice"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleSend(invoice.id)}
                          className="text-[#3B82F6] hover:text-[#2563EB] transition-colors p-1"
                          aria-label="Send invoice"
                        >
                          <Mail className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <CreateInvoiceModal
        isOpen={isCreateModalOpen}
        onClose={handleCloseCreateModal}
        onSend={handleSendInvoice}
      />

      <InvoiceDetailsModal
        isOpen={isDetailsModalOpen}
        onClose={handleCloseDetailsModal}
        onDownload={handleDownload}
        onMarkAsPaid={handleMarkAsPaid}
        invoice={selectedInvoice}
      />

      <ResendInvoiceModal
        isOpen={isResendModalOpen}
        onClose={handleCloseResendModal}
        onSend={handleResendInvoice}
        invoiceId={resendInvoiceId}
        clientEmail={resendClientEmail}
      />
    </div>
  );
}

export default Invoices;
