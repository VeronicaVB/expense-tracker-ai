'use client';

import React from 'react';
import Link from 'next/link';
import ExpenseForm from '@/components/ExpenseForm';

export default function AddExpensePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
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
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Dashboard
        </Link>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Add Expense
        </h1>
        <p className="text-gray-600 mt-1">
          Record a new expense to track your spending
        </p>
      </div>

      {/* Form Card */}
      <div className="max-w-lg">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <ExpenseForm />
        </div>

        {/* Tips */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-lg">
          <h3 className="font-medium text-blue-900 mb-2 flex items-center gap-2">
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
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Tips for better tracking
          </h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Be specific in your descriptions for easy searching later</li>
            <li>• Choose the most accurate category for better analytics</li>
            <li>• Add expenses as soon as possible to avoid forgetting</li>
            <li>• Review your spending weekly to stay on budget</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
