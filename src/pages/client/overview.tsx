import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Project {
  id: string;
  name: string;
  status: "In Progress" | "Planning" | "Completed";
  progress: number;
  dueDate: string;
}

interface Invoice {
  id: string;
  invoiceId: string;
  description: string;
  amount: number;
  dueDate: string;
}

function Overview() {
  const [accountBalance] = useState(2500);
  const [activeProjectsCount] = useState(2);
  const [pendingInvoicesCount] = useState(1);

  const [projects] = useState<Project[]>([
    {
      id: "1",
      name: "E-Commerce Platform",
      status: "In Progress",
      progress: 85,
      dueDate: "2025-01-15",
    },
    {
      id: "2",
      name: "Mobile App Development",
      status: "Planning",
      progress: 15,
      dueDate: "2025-03-01",
    },
  ]);

  const [invoices] = useState<Invoice[]>([
    {
      id: "1",
      invoiceId: "INV-001",
      description: "E-Commerce Platform - Milestone 1",
      amount: 2500,
      dueDate: "2024-12-15",
    },
  ]);

  const handlePayNow = (invoiceId: string) => {
    console.log("Pay invoice:", invoiceId);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Progress":
        return "bg-blue-100 text-blue-700";
      case "Planning":
        return "bg-gray-100 text-gray-700";
      case "Completed":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F172A] mb-2">
            Overview
          </h1>
          <p className="text-base sm:text-lg text-gray-600">
            Welcome back! Here's an overview of your account
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="bg-linear-to-r from-[#6366F1] to-[#818CF8] rounded-xl p-6 shadow-md">
            <p className="text-sm sm:text-base text-[#FFFFFFCC] mb-2">
              Account Balance
            </p>
            <p className="text-3xl sm:text-4xl font-bold text-[#FFFFFF] mb-1">
              ${accountBalance.toLocaleString()}
            </p>
            <p className="text-sm text-[#FFFFFFE5]">Amount Due</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <p className="text-sm sm:text-base text-gray-700 mb-2">
              Active Projects
            </p>
            <p className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-1">
              {activeProjectsCount}
            </p>
            <p className="text-sm text-gray-600">In development</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md">
            <p className="text-sm sm:text-base text-gray-700 mb-2">
              Pending Invoices
            </p>
            <p className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-1">
              {pendingInvoicesCount}
            </p>
            <p className="text-sm text-gray-600">Requires payment</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <div className="bg-white rounded-xl p-4 sm:p-6 shadow-md">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-4 sm:mb-6">
              Active Projects
            </h2>
            <div className="space-y-4">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  getStatusColor={getStatusColor}
                />
              ))}
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 sm:p-6 shadow-md">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-4 sm:mb-6">
              Pending Invoices
            </h2>
            <div className="space-y-4">
              {invoices.map((invoice) => (
                <InvoiceCard
                  key={invoice.id}
                  invoice={invoice}
                  onPayNow={handlePayNow}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const ProjectCard = ({
  project,
  getStatusColor,
}: {
  project: Project;
  getStatusColor: (status: string) => string;
}) => {
  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-base sm:text-lg font-semibold text-[#0F172A]">
          {project.name}
        </h3>
        <span
          className={cn(
            "px-2 py-1 rounded-full text-xs font-medium",
            getStatusColor(project.status)
          )}
        >
          {project.status}
        </span>
      </div>

      <div className="mb-3">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs sm:text-sm text-gray-600">Progress</span>
          <span className="text-xs sm:text-sm font-semibold text-[#0F172A]">
            {project.progress}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-[#6366F1] h-2 rounded-full transition-all duration-300"
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>

      <p className="text-xs sm:text-sm text-gray-600">Due: {project.dueDate}</p>
    </div>
  );
};

const InvoiceCard = ({
  invoice,
  onPayNow,
}: {
  invoice: Invoice;
  onPayNow: (invoiceId: string) => void;
}) => {
  return (
    <div className="bg-linear-to-r from-orange-50 to-pink-50 border border-orange-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <p className="text-sm font-semibold text-[#0F172A] mb-1">
            {invoice.invoiceId}
          </p>
          <p className="text-xs sm:text-sm text-gray-600">
            {invoice.description}
          </p>
        </div>
        <p className="text-lg sm:text-xl font-bold text-[#0F172A]">
          ${invoice.amount.toLocaleString()}
        </p>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-xs sm:text-sm text-gray-600">
          Due: {invoice.dueDate}
        </p>
        <Button
          onClick={() => onPayNow(invoice.id)}
          className="bg-[#6366F1] hover:bg-[#4F46E5] text-white rounded-3xl px-4 py-2 text-sm font-semibold"
        >
          Pay Now
        </Button>
      </div>
    </div>
  );
};

export default Overview;
