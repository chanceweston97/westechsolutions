import { useState } from "react";
import { CreditCard, Plus, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface PaymentMethod {
  id: string;
  lastForDigit: string;
  expiryMonth: string;
  expiryYear: string;
  isPrimary: boolean;
}

interface PaymentHistory {
  id: string;
  amount: number;
  method: string;
  invoiceId: string;
  date: string;
  status: "Completed" | "Pending" | "Failed";
}

function Payments() {
  const [paymentMethods] = useState<PaymentMethod[]>([
    {
      id: "1",
      lastForDigit: "4242",
      expiryMonth: "12",
      expiryYear: "25",
      isPrimary: true,
    },
  ]);

  const [paymentHistory] = useState<PaymentHistory[]>([
    {
      id: "1",
      amount: 5000,
      method: "Credit Card",
      invoiceId: "INV-002",
      date: "2024-11-28",
      status: "Completed",
    },
    {
      id: "2",
      amount: 3000,
      method: "Bank Transfer",
      invoiceId: "INV-003",
      date: "2024-11-03",
      status: "Completed",
    },
  ]);

  const handleAddCard = () => {
    console.log("Add card clicked");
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
            Payments
          </h1>
          <p className="text-base sm:text-lg text-gray-600">
            Manage payment methods and view history
          </p>
        </div>
        <Card className="mb-8 sm:mb-12 p-6">
          <div className="flex justify-between">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-4 sm:mb-6">
              Payment Methods
            </h2>
            <Button
              onClick={handleAddCard}
              className="bg-[#6366F1] hover:bg-[#4F46E5] text-white rounded-3xl flex items-center gap-4 text-base font-semibold"
            >
              <Plus className="w-5 h-5" />
              Add Card
            </Button>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
            {paymentMethods.map((method) => (
              <PaymentMethodCard key={method.id} method={method} />
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-4 sm:mb-6">
            Payment History
          </h2>
          <div className="space-y-3 sm:space-y-4">
            {paymentHistory.map((payment) => (
              <PaymentHistoryCard
                key={payment.id}
                payment={payment}
                formatCurrency={formatCurrency}
              />
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

const PaymentMethodCard = ({ method }: { method: PaymentMethod }) => {
  return (
    <div className="bg-linear-to-r from-[#6366F1] to-[#818CF8] rounded-xl p-4 sm:p-6 relative  lg:w-1/2 md:w-1/2 sm:min-w-[320px]">
      {method.isPrimary && (
        <div className="absolute top-3 right-3 bg-[#818CF8] rounded-full px-3 py-1">
          <span className="text-white text-xs font-medium">Primary</span>
        </div>
      )}
      <div className="flex flex-col gap-4">
        <CreditCard className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
        <div>
          <p className="text-[#0F172A] text-lg sm:text-xl font-semibold mb-1">
            **** **** **** {method.lastForDigit}
          </p>
          <p className="text-white/80 text-sm">
            Expires {method.expiryMonth}/{method.expiryYear}
          </p>
        </div>
      </div>
    </div>
  );
};

const PaymentHistoryCard = ({
  payment,
  formatCurrency,
}: {
  payment: PaymentHistory;
  formatCurrency: (amount: number) => string;
}) => {
  return (
    <Card className="bg-green-50 border border-green-100 rounded-xl p-4 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500 rounded-full flex items-center justify-center shrink-0">
            <Check className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <div>
            <p className="text-lg sm:text-xl font-bold text-[#0F172A] mb-1">
              {formatCurrency(payment.amount)}
            </p>
            <p className="text-sm sm:text-base text-gray-600">
              {payment.method} • {payment.invoiceId}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm sm:text-base text-[#64748B] mb-1">
            {payment.date}
          </p>
          <p className="text-sm sm:text-base font-medium text-green-600 bg-[#DCFCE7] px-4 py-1 rounded-2xl">
            {payment.status}
          </p>
        </div>
      </div>
    </Card>
  );
};

export default Payments;
