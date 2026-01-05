'use client';

import React from 'react';
import Link from 'next/link';
import SummaryCards from '@/components/SummaryCards';
import { MonthlyTrendChart, CategoryBreakdownChart, CategoryList } from '@/components/Charts';
import ExportButton from '@/components/ExportButton';
import SampleDataButton from '@/components/SampleDataButton';
import { useExpenses } from '@/context/ExpenseContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { CATEGORY_ICONS, CATEGORY_COLORS } from '@/types';

export default function Dashboard() {
  const { expenses, isLoading } = useExpenses();

  const recentExpenses = expenses.slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Dashboard
          </h1>
          <p className="text-gray-600 mt-1">
            Track and manage your expenses
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {expenses.length === 0 && !isLoading && (
            <SampleDataButton onDataLoaded={() => {}} />
          )}
          <ExportButton />
          <Link
            href="/add"
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium text-sm transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              />
            </svg>
            Add Expense
          </Link>
        </div>
      </div>

      {/* Summary Cards */}
      <SummaryCards />

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <MonthlyTrendChart />
        <CategoryBreakdownChart />
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category List */}
        <CategoryList />

        {/* Recent Expenses */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Recent Expenses
            </h3>
            <Link
              href="/expenses"
              className="text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              View all
            </Link>
          </div>

          {isLoading ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="h-14 bg-gray-100 rounded animate-pulse"
                ></div>
              ))}
            </div>
          ) : recentExpenses.length === 0 ? (
            <div className="text-center py-8">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 mb-3">
                <svg
                  className="w-6 h-6 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
              </div>
              <p className="text-gray-500 mb-3">No expenses yet</p>
              <Link
                href="/add"
                className="text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                Add your first expense
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentExpenses.map((expense) => (
                <div
                  key={expense.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-lg"
                      style={{
                        backgroundColor: `${CATEGORY_COLORS[expense.category]}15`,
                      }}
                    >
                      {CATEGORY_ICONS[expense.category]}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">
                        {expense.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatDate(expense.date)}
                      </p>
                    </div>
                  </div>
                  <span className="font-semibold text-gray-900">
                    {formatCurrency(expense.amount)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
