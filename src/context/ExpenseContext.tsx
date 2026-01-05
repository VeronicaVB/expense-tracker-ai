'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Expense, Category, ExpenseFilters, ExpenseSummary } from '@/types';
import { storage } from '@/lib/storage';
import {
  filterExpenses,
  calculateSummary,
  getTodayString,
  getMonthStart,
  getMonthEnd,
} from '@/lib/utils';

interface ExpenseContextType {
  expenses: Expense[];
  filteredExpenses: Expense[];
  filters: ExpenseFilters;
  summary: ExpenseSummary;
  isLoading: boolean;
  addExpense: (data: {
    amount: number;
    category: Category;
    description: string;
    date: string;
  }) => void;
  updateExpense: (id: string, data: Partial<Expense>) => void;
  deleteExpense: (id: string) => void;
  setFilters: (filters: Partial<ExpenseFilters>) => void;
  resetFilters: () => void;
}

const defaultFilters: ExpenseFilters = {
  search: '',
  category: 'All',
  startDate: '',
  endDate: '',
};

const defaultSummary: ExpenseSummary = {
  totalSpending: 0,
  monthlySpending: 0,
  averageExpense: 0,
  expenseCount: 0,
  topCategory: null,
  categoryBreakdown: {
    Food: 0,
    Transportation: 0,
    Entertainment: 0,
    Shopping: 0,
    Bills: 0,
    Other: 0,
  },
  monthlyTrend: [],
};

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export function ExpenseProvider({ children }: { children: React.ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filters, setFiltersState] = useState<ExpenseFilters>(defaultFilters);
  const [isLoading, setIsLoading] = useState(true);

  // Load expenses from localStorage on mount
  useEffect(() => {
    const loadedExpenses = storage.getExpenses();
    setExpenses(loadedExpenses);
    setIsLoading(false);
  }, []);

  // Calculate filtered expenses
  const filteredExpenses = filterExpenses(expenses, filters);

  // Calculate summary
  const summary = calculateSummary(expenses);

  const addExpense = useCallback(
    (data: {
      amount: number;
      category: Category;
      description: string;
      date: string;
    }) => {
      const now = new Date().toISOString();
      const newExpense: Expense = {
        id: uuidv4(),
        amount: data.amount,
        category: data.category,
        description: data.description,
        date: data.date,
        createdAt: now,
        updatedAt: now,
      };
      const updatedExpenses = storage.addExpense(newExpense);
      setExpenses(updatedExpenses);
    },
    []
  );

  const updateExpense = useCallback((id: string, data: Partial<Expense>) => {
    const updatedExpenses = storage.updateExpense(id, data);
    setExpenses(updatedExpenses);
  }, []);

  const deleteExpense = useCallback((id: string) => {
    const updatedExpenses = storage.deleteExpense(id);
    setExpenses(updatedExpenses);
  }, []);

  const setFilters = useCallback((newFilters: Partial<ExpenseFilters>) => {
    setFiltersState((prev) => ({ ...prev, ...newFilters }));
  }, []);

  const resetFilters = useCallback(() => {
    setFiltersState(defaultFilters);
  }, []);

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        filteredExpenses,
        filters,
        summary,
        isLoading,
        addExpense,
        updateExpense,
        deleteExpense,
        setFilters,
        resetFilters,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenses() {
  const context = useContext(ExpenseContext);
  if (context === undefined) {
    throw new Error('useExpenses must be used within an ExpenseProvider');
  }
  return context;
}
