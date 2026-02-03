import { NavLink, useLocation } from "react-router-dom";
import { useEffect } from "react";
import {
  LayoutDashboard,
  Folder,
  FileText,
  CreditCard,
  MessageSquare,
  Settings,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import Logo from "@/assets/Logo.png";
interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
}

const navItems: NavItem[] = [
  {
    to: "/client/dashboard",
    label: "Overview",
    icon: LayoutDashboard,
  },
  {
    to: "/client/dashboard/projects",
    label: "Projects",
    icon: Folder,
  },
  {
    to: "/client/dashboard/invoices",
    label: "Invoices",
    icon: FileText,
  },
  {
    to: "/client/dashboard/payments",
    label: "Payments",
    icon: CreditCard,
  },
  {
    to: "/client/dashboard/slack",
    label: "Slack",
    icon: MessageSquare,
  },
  {
    to: "/client/dashboard/settings",
    label: "Settings",
    icon: Settings,
  },
];

interface SidebarProps {
  isSideBarOpen: boolean;
  onClose?: () => void;
}

const Sidebar = ({ isSideBarOpen, onClose }: SidebarProps) => {
  const location = useLocation();
  useEffect(() => {
    if (isSideBarOpen && onClose) {
      const handleResize = () => {
        if (window.innerWidth >= 1024 && isSideBarOpen) {
          return;
        }
      };

      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, [isSideBarOpen, onClose, location]);

  return (
    <>
      {isSideBarOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={cn(
          "fixed lg:static inset-y-0 left-0 z-50 h-screen bg-white transition-all duration-300 ease-in-out text-black font-normal flex flex-col overflow-hidden",
          "lg:shrink-0",
          isSideBarOpen
            ? "w-[256px] translate-x-0"
            : "w-0 -translate-x-full lg:translate-x-0 lg:w-0"
        )}
      >
        {isSideBarOpen && (
          <div className="bg-black flex items-center justify-between px-4 py-4 lg:justify-center shrink-0">
            <img src={Logo} alt="Logo" className="h-8" />
            {onClose && (
              <button
                onClick={onClose}
                className="lg:hidden text-white hover:text-gray-300 transition-colors p-1"
                aria-label="Close sidebar"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        )}
        {isSideBarOpen && (
          <nav className="flex-1 overflow-y-auto p-5 px-2">
            <div className="flex flex-col justify-between flex-1 min-w-[216px]">
              <ul className="space-y-1">
                {navItems.map((item) => (
                  <NavItem key={item.to} item={item} onNavigate={onClose} />
                ))}
              </ul>
            </div>
          </nav>
        )}
      </aside>
    </>
  );
};

interface NavItemProps {
  item: NavItem;
  onNavigate?: () => void;
}

const NavItem = ({ item, onNavigate }: NavItemProps) => {
  const Icon = item.icon;
  const isOverviewRoute = item.to === "/client/dashboard";

  return (
    <li className="list-none">
      <NavLink
        to={item.to}
        end={isOverviewRoute}
        onClick={() => {
          if (onNavigate && window.innerWidth < 1024) {
            onNavigate();
          }
        }}
        className={({ isActive }) =>
          cn(
            "flex items-center gap-3 p-2 rounded-md transition-colors",
            isActive
              ? "bg-linear-to-r from-[#6366F1] to-[#818CF8] text-white"
              : "text-gray-700 hover:bg-gray-100"
          )
        }
      >
        {({ isActive }) => (
          <>
            <span
              className={cn(
                "rounded-lg p-2 flex items-center justify-center",
                isActive ? "bg-white/20" : "bg-transparent"
              )}
            >
              <Icon
                size={20}
                className={isActive ? "text-white" : "text-gray-600"}
              />
            </span>
            <span className="font-medium">{item.label}</span>
          </>
        )}
      </NavLink>
    </li>
  );
};

export default Sidebar;
