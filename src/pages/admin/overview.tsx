import { useState } from "react";
import {
  TrendingUp,
  DollarSign,
  Folder,
  Users,
  Clock,
  CheckCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

function Overview() {
  const [thisWeek] = useState(8500);
  const [thisMonth] = useState(32000);
  const [totalEarnings] = useState(185000);
  const [todayProfit] = useState(1250);

  const [totalProjects] = useState(24);
  const [activeClients] = useState(18);
  const [pendingInvoices] = useState(5);
  const [completed] = useState(19);

  const [timePeriod, setTimePeriod] = useState<"Day" | "Week" | "Month">(
    "Week"
  );
  const revenueData = [
    2100, 2400, 2800, 3200, 2900, 3400, 3800, 3600, 4100, 3900, 4400, 4200,
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F172A] mb-2">
            Overview
          </h1>
          <p className="text-base sm:text-lg text-gray-600">
            Track platform performance and earnings
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6">
          <MetricCard
            icon={TrendingUp}
            iconColor="text-[#2563EB]"
            value={formatCurrency(thisWeek)}
            label="This Week"
            badge="WEEK"
            badgeColor="text-[#2563EB]"
            valueColor="text-[#1D4ED8]"
          />
          <MetricCard
            icon={DollarSign}
            iconColor="text-[#6366F1]"
            value={formatCurrency(thisMonth)}
            label="This Month"
            badge="MONTH"
            badgeColor="text-[#6366F1]"
            valueColor="text-[#6366F1]"
          />
          <MetricCard
            icon={TrendingUp}
            iconColor="text-[#EA580C]"
            value={formatCurrency(totalEarnings)}
            label="Total Earnings"
            badge="ALL TIME"
            badgeColor="text-[#EA580C]"
            valueColor="text-[#C2410C]"
          />
          <MetricCard
            icon={DollarSign}
            iconColor="text-green-500"
            value={formatCurrency(todayProfit)}
            label="Today's Profit"
            badge="TODAY"
            badgeColor="text-[#22C55E]"
            valueColor="text-[#15803D]"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6">
          <StatCard
            icon={Folder}
            iconColor="text-[#6366F1]"
            value={totalProjects}
            label="Total Projects"
          />
          <StatCard
            icon={Users}
            iconColor="text-[#3B82F6]"
            value={activeClients}
            label="Active Clients"
          />
          <StatCard
            icon={Clock}
            iconColor="text-[#F97316]"
            value={pendingInvoices}
            label="Pending Invoices"
          />
          <StatCard
            icon={CheckCircle}
            iconColor="text-[#22C55E]"
            value={completed}
            label="Completed"
          />
        </div>
        <RevenueChart
          data={revenueData}
          timePeriod={timePeriod}
          onTimePeriodChange={setTimePeriod}
        />
      </div>
    </div>
  );
}

interface MetricCardProps {
  icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
  value: string;
  label: string;
  badge: string;
  badgeColor: string;
  valueColor: string;
}

const MetricCard = ({
  icon: Icon,
  iconColor,
  value,
  label,
  badge,
  badgeColor,
  valueColor,
}: MetricCardProps) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md relative">
      <div className="absolute top-4 right-4">
        <span
          className={cn(
            "px-2 py-1 rounded text-xs font-semibold uppercase",
            badgeColor
          )}
        >
          {badge}
        </span>
      </div>

      <div className="mb-4">
        <Icon className={cn("w-8 h-8", iconColor)} />
      </div>

      <p className={cn("text-3xl sm:text-4xl font-bold mb-5", valueColor)}>
        {value}
      </p>

      <p className="text-sm sm:text-base text-[#64748B]">{label}</p>
    </div>
  );
};

interface StatCardProps {
  icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
  value: number;
  label: string;
}

const StatCard = ({ icon: Icon, iconColor, value, label }: StatCardProps) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md">
      <p className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-2">
        {value}
      </p>
      <div className="flex justify-between">
        <p className="text-sm sm:text-base text-[#64748B] mb-4">{label}</p>
        <Icon className={cn("w-8 h-8", iconColor)} />
      </div>
    </div>
  );
};

interface RevenueChartProps {
  data: number[];
  timePeriod: "Day" | "Week" | "Month";
  onTimePeriodChange: (period: "Day" | "Week" | "Month") => void;
}

const RevenueChart = ({
  data,
  timePeriod,
  onTimePeriodChange,
}: RevenueChartProps) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const maxValue = Math.max(...data);
  const chartHeight = 300;

  return (
    <div className="bg-white rounded-xl p-6 shadow-md">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-4 sm:mb-0">
          Revenue Chart
        </h2>

        <div className="flex gap-2">
          <button
            onClick={() => onTimePeriodChange("Day")}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
              timePeriod === "Day"
                ? "bg-[#6366F1] text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            )}
          >
            Day
          </button>
          <button
            onClick={() => onTimePeriodChange("Week")}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
              timePeriod === "Week"
                ? "bg-[#6366F1] text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            )}
          >
            Week
          </button>
          <button
            onClick={() => onTimePeriodChange("Month")}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
              timePeriod === "Month"
                ? "bg-[#6366F1] text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            )}
          >
            Month
          </button>
        </div>
      </div>

      <div className="relative" style={{ height: `${chartHeight + 60}px` }}>
        <div className="flex items-end justify-between gap-2 h-full">
          {data.map((value, index) => {
            const barHeight = (value / maxValue) * chartHeight;
            return (
              <div
                key={index}
                className="flex-1 flex flex-col items-center justify-end relative group"
              >
                <div className="mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-[#0F172A] text-white text-xs font-semibold px-2 py-1 rounded whitespace-nowrap">
                    {formatCurrency(value)}
                  </div>
                </div>

                <div
                  className="w-full bg-linear-to-t from-[#6366F1] to-[#818CF8] rounded-t-lg relative transition-all hover:opacity-90"
                  style={{ height: `${barHeight}px` }}
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-[#0F172A] text-white text-xs font-semibold px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    {formatCurrency(value)}
                  </div>
                </div>

                <div className="mt-2 text-xs sm:text-sm text-gray-600 font-medium">
                  {index + 1}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Overview;
