"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  TrendingUp,
  ShoppingCart,
  Truck,
  FileText,
  CreditCard,
  Receipt,
  Calculator,
  Gavel,
  Menu,
  LucideIcon,
} from "lucide-react";

interface Module {
  id: string;
  name: string;
  icon: LucideIcon;
  color: string;
  path: string;
}

const modules: Module[] = [
  { id: "dashboard", name: "Dashboard", icon: TrendingUp, color: "bg-blue-500", path: "/data-manager" },
  { id: "sales", name: "Sales Management", icon: TrendingUp, color: "bg-green-500", path: "/data-manager/sales" },
  { id: "purchase", name: "Purchase Management", icon: ShoppingCart, color: "bg-orange-500", path: "/data-manager/purchase" },
  { id: "logistics", name: "Logistics Documents", icon: Truck, color: "bg-orange-500", path: "/data-manager/logistics" },
  { id: "registration", name: "Company Registration", icon: FileText, color: "bg-purple-500", path: "/data-manager/registration" },
  { id: "banking", name: "Bank Documents", icon: CreditCard, color: "bg-indigo-500", path: "/data-manager/bank" },
  { id: "billing", name: "Billing Management", icon: Receipt, color: "bg-teal-500", path: "/data-manager/billing" },
  { id: "ca-documents", name: "CA Documents", icon: Calculator, color: "bg-red-500", path: "/data-manager/ca" },
  { id: "tenders", name: "Tender Management", icon: Gavel, color: "bg-yellow-500", path: "/data-manager/tender" },
  { id: "finance", name: "Finance Reports", icon: TrendingUp, color: "bg-pink-500", path: "/data-manager/finance" },
];

export default function Sidebar({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-20 left-4 z-50">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-3 rounded-xl bg-white/90 backdrop-blur-sm shadow-xl border border-white/20 hover:bg-white transition-all duration-200 hover:scale-105"
          aria-label="Toggle sidebar"
        >
          <Menu className="w-5 h-5 text-gray-700" />
        </button>
      </div>

      {/* Sidebar */}
      <div className="flex">
        <div
          className={`fixed top-20 bottom-0 left-0 z-50 w-72 bg-white border-r border-gray-200 shadow-lg transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
        >
          {/* Navigation */}
          <nav className="flex-1 p-4">
            <div className="mb-4">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Finance Management
              </h3>
            </div>
            <div className="space-y-1">
              {modules.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={item.id}
                    href={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors w-full
                      ${isActive
                        ? "bg-blue-50 text-blue-700 border-l-4 border-blue-600"
                        : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                      }`}
                  >
                    <div
                      className={`p-2 rounded-md mr-3
                        ${isActive ? "bg-blue-100" : "bg-gray-100 group-hover:bg-gray-200"}`}
                    >
                      <Icon
                        className={`w-4 h-4 ${isActive ? "text-blue-600" : "text-gray-500"}`}
                      />
                    </div>
                    <span className="flex-1">{item.name}</span>
                    {isActive && <div className="w-2 h-2 bg-blue-600 rounded-full"></div>}
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          ></div>
        )}

        {/* Main Content */}
        <div className="flex-1 lg:ml-72">
          <main className="pt-20 min-h-screen">{children}</main>
        </div>
      </div>
    </>
  );
}
