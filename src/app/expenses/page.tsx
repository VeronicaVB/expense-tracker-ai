'use client';

import React from 'react';
import Link from 'next/link';
import ExpenseFilters from '@/components/ExpenseFilters';
import ExpenseList from '@/components/ExpenseList';
import ExportButton from '@/components/ExportButton';

export default function ExpensesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Expenses
          </h1>
          <p className="text-gray-600 mt-1">
            View and manage all your expenses
          </p>
        </div>
        <div className="flex items-center gap-3">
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

      {/* Filters */}
      <ExpenseFilters />

      {/* Expense List */}
      <ExpenseList />
    </div>
  );
}
