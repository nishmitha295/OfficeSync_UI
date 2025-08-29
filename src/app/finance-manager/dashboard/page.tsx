'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
 
import {
  BuildingOfficeIcon,
  TagIcon,
  ChartBarIcon,
  ArrowTrendingUpIcon,
  BanknotesIcon,
  DocumentTextIcon,
  ChevronRightIcon,
  Bars3Icon,
  XMarkIcon,
  HomeIcon,
  CurrencyDollarIcon,
  CalculatorIcon,
  DocumentChartBarIcon,
  EllipsisVerticalIcon,
  PlusIcon,
} from '@heroicons/react/24/outline';
import { APIURL } from '@/constants/api';

export default function FinanceManagerDashboard() {
  const [stats, setStats] = useState([
    { name: 'Monthly Budget', value: 'Loading...', change: '', trend: 'stable', icon: BanknotesIcon },
    { name: 'Fixed Expenses', value: 'Loading...', change: '', trend: 'up', icon: BuildingOfficeIcon },
    { name: 'Variable Costs', value: 'Loading...', change: '', trend: 'down', icon: ChartBarIcon },
    { name: 'Net Savings', value: 'Loading...', change: '', trend: 'up', icon: ArrowTrendingUpIcon },
  ]);

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sidebarItems = [
    { name: 'Dashboard', href: '/finance-manager/dashboard', icon: HomeIcon, current: true },
    { name: 'Fixed Expenses', href: '/finance-manager/fixed-expenses', icon: BuildingOfficeIcon },
    { name: 'Variable Expenses', href: '/finance-manager/variable-expenses', icon: TagIcon },
    { name: 'TDS Calculator', href: '/finance-manager/tds-calculator', icon: CalculatorIcon },
    { name: 'GST Calculator', href: '/finance-manager/gst-calculator', icon: DocumentChartBarIcon },
    { name: 'Reports', href: '/finance-manager/reports', icon: ChartBarIcon },
  ];

  useEffect(() => {
    const fetchExpenseData = async () => {
      try {
        const safeJsonParse = async (url: string) => {
          try {
            const response = await fetch(url);
            if (!response.ok) return [];
            const text = await response.text();
            if (!text.trim()) return [];
            return JSON.parse(text);
          } catch {
            return [];
          }
        };

        const fixedExpensesResponses = await Promise.all([
          safeJsonParse(APIURL + `/api/rent`),
          safeJsonParse(APIURL + `/api/electric-bills`),
          safeJsonParse(APIURL + `/api/internet-bills`),
          safeJsonParse(APIURL + `/api/sim-bills`),
          safeJsonParse(APIURL + `/api/salaries`),
        ]);

        const variableExpensesResponses = await Promise.all([
          safeJsonParse(APIURL + `/api/travel`),
          safeJsonParse(APIURL + `/api/expo-advertisements`),
          safeJsonParse(APIURL + `/api/incentives`),
          safeJsonParse(APIURL + `/api/commissions`),
          safeJsonParse(APIURL + `/api/petty-cash`),
        ]);

        const fixedExpenses = fixedExpensesResponses.map(response => Array.isArray(response.data || response) ? response.data || response : []);
        const variableExpenses = variableExpensesResponses.map(response => Array.isArray(response.data || response) ? response.data || response : []);

        const totalFixedCosts = fixedExpenses.reduce((sum, group) => {
          return sum + (Array.isArray(group) ? group.reduce((s: number, e: { amount?: number }) => s + (e?.amount || 0), 0) : 0);
        }, 0);
        const totalVariableCosts = variableExpenses.reduce((sum, group) => {
          return sum + (Array.isArray(group) ? group.reduce((s: number, e: { amount?: number }) => s + (e?.amount || 0), 0) : 0);
        }, 0);

        const monthlyBudget = 25000;
        const savings = monthlyBudget - (totalFixedCosts + totalVariableCosts);

        const calculateChange = (current: number, previous: number) => {
          if (previous === 0) return '0%';
          const change = ((current - previous) / previous) * 100;
          return `${change >= 0 ? '+' : ''}${change.toFixed(1)}%`;
        };

        setStats([
          {
            name: 'Monthly Budget',
            value: `₹${monthlyBudget.toLocaleString('en-IN')}`,
            change: '0%',
            trend: 'stable',
            icon: BanknotesIcon,
          },
          {
            name: 'Fixed Expenses',
            value: `₹${totalFixedCosts.toLocaleString('en-IN')}`,
            change: calculateChange(totalFixedCosts, totalFixedCosts * 0.9),
            trend: 'up',
            icon: BuildingOfficeIcon,
          },
          {
            name: 'Variable Costs',
            value: `₹${totalVariableCosts.toLocaleString('en-IN')}`,
            change: calculateChange(totalVariableCosts, totalVariableCosts * 0.95),
            trend: 'down',
            icon: ChartBarIcon,
          },
          {
            name: 'Net Savings',
            value: `₹${savings.toLocaleString('en-IN')}`,
            change: calculateChange(savings, savings * 1.1),
            trend: 'up',
            icon: ArrowTrendingUpIcon,
          },
        ]);
      } catch (error) {
        console.error('Error fetching expense data:', error);
      }
    };

    fetchExpenseData();
  }, []);

  const financeSections = [
    {
      title: 'Fixed Expenses',
      subtitle: 'Recurring monthly costs',
      icon: BuildingOfficeIcon,
      description: 'Manage recurring fixed costs and monthly obligations with automated tracking',
      features: [
        { name: 'Rent & Facilities', link: '/finance-manager/fixed-expenses/rent', icon: BuildingOfficeIcon, desc: 'Property rent and facility management', amount: '₹12,500' },
        { name: 'Utilities', link: '/finance-manager/fixed-expenses/electric-bills', icon: '⚡', desc: 'Electricity and power consumption', amount: '₹2,800' },
        { name: 'Internet & Telecom', link: '/finance-manager/fixed-expenses/internet-bills', icon: '🌐', desc: 'Connectivity and communication services', amount: '₹1,200' },
        { name: 'Mobile Services', link: '/finance-manager/fixed-expenses/sim-bills', icon: '📱', desc: 'Mobile plans and subscriptions', amount: '₹850' },
        { name: 'Payroll', link: '/finance-manager/fixed-expenses/salaries', icon: '👥', desc: 'Employee compensation and benefits', amount: '₹45,000' },
      ],
      totalAmount: '₹62,350',
      color: 'from-indigo-600 to-purple-600',
      lightColor: 'from-indigo-50 to-purple-50',
      darkColor: 'from-indigo-950/50 to-purple-950/50',
    },
    {
      title: 'Variable Expenses',
      subtitle: 'Operational overhead',
      icon: TagIcon,
      description: 'Track fluctuating operational costs and dynamic business expenses',
      features: [
        { name: 'Travel & Transport', link: '/finance-manager/variable-expenses/travel', icon: '✈️', desc: 'Business travel and logistics', amount: '₹8,400' },
        { name: 'Marketing', link: '/finance-manager/variable-expenses/expo-advertisement', icon: '📢', desc: 'Advertising and promotional campaigns', amount: '₹15,600' },
        { name: 'Incentives', link: '/finance-manager/variable-expenses/incentives', icon: '🎯', desc: 'Performance bonuses and rewards', amount: '₹6,200' },
        { name: 'Commissions', link: '/finance-manager/variable-expenses/commissions', icon: '💰', desc: 'Sales commissions and referral fees', amount: '₹9,800' },
        { name: 'Petty Cash', link: '/finance-manager/variable-expenses/petty-cash', icon: '💵', desc: 'Miscellaneous operational expenses', amount: '₹3,450' },
      ],
      totalAmount: '₹43,450',
      color: 'from-emerald-600 to-teal-600',
      lightColor: 'from-emerald-50 to-teal-50',
      darkColor: 'from-emerald-950/50 to-teal-950/50',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">

      {/* Hero Stats Section */}
      <div className="px-4 py-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Dashboard Overview</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">Real-time financial metrics</p>
        </div>
        
        {/* Stats Grid with Professional Design */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <div 
              key={stat.name} 
              className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-700 shadow-lg"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="p-3 bg-slate-100 dark:bg-slate-700 rounded-lg">
                  <stat.icon className="h-5 w-5 text-slate-600 dark:text-slate-300" />
                </div>
                <div className={`px-2 py-1 rounded-md text-xs font-semibold ${
                  stat.trend === 'up' 
                    ? 'text-emerald-700 bg-emerald-100 dark:text-emerald-400 dark:bg-emerald-900/30' 
                    : stat.trend === 'down'
                    ? 'text-red-700 bg-red-100 dark:text-red-400 dark:bg-red-900/30'
                    : 'text-slate-700 bg-slate-100 dark:text-slate-400 dark:bg-slate-700'
                }`}>
                  {stat.change}
                </div>
              </div>
              
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">{stat.name}</p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {financeSections.map((section, index) => (
            <div 
              key={section.title} 
              className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden shadow-lg"
            >
              {/* Section Header */}
              <div className="p-5 border-b border-slate-200 dark:border-slate-700">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 space-y-3 sm:space-y-0">
                  <div className="flex items-center space-x-3">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${section.color} shadow-sm`}>
                      <section.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">{section.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{section.subtitle}</p>
                    </div>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total</p>
                    <p className="text-lg font-bold text-slate-900 dark:text-white">{section.totalAmount}</p>
                  </div>
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{section.description}</p>
              </div>
              
              {/* Features List */}
              <div className="p-5">
                <div className="space-y-3">
                  {section.features.map((feature, featureIndex) => (
                    <Link 
                      href={feature.link} 
                      key={feature.name} 
                      className="block p-4 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 border border-transparent hover:border-slate-200 dark:hover:border-slate-600 transition-all duration-200"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3 flex-1 min-w-0">
                          <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
                            {typeof feature.icon === 'string' ? (
                              <span className="text-base">{feature.icon}</span>
                            ) : (
                              <feature.icon className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                              <p className="font-semibold text-slate-900 dark:text-white text-sm">
                                {feature.name}
                              </p>
                              <p className="text-sm font-medium text-slate-900 dark:text-white">{feature.amount}</p>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 truncate">{feature.desc}</p>
                          </div>
                        </div>
                        <ChevronRightIcon className="w-5 h-5 text-slate-400 ml-2 flex-shrink-0" />
                      </div>
                    </Link>
                  ))}
                </div>
                
               
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}