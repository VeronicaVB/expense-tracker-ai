import {
  format,
  parseISO,
  startOfMonth,
  endOfMonth,
  isWithinInterval,
  subMonths,
} from 'date-fns';
import {
  Expense,
  Category,
  ExpenseFilters,
  ExpenseSummary,
  CATEGORIES,
} from '@/types';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function formatDate(dateString: string): string {
  return format(parseISO(dateString), 'MMM d, yyyy');
}

export function formatDateShort(dateString: string): string {
  return format(parseISO(dateString), 'MM/dd/yy');
}

export function getTodayString(): string {
  return format(new Date(), 'yyyy-MM-dd');
}

export function getMonthStart(): string {
  return format(startOfMonth(new Date()), 'yyyy-MM-dd');
}

export function getMonthEnd(): string {
  return format(endOfMonth(new Date()), 'yyyy-MM-dd');
}

export function filterExpenses(
  expenses: Expense[],
  filters: ExpenseFilters
): Expense[] {
  return expenses.filter((expense) => {
    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const matchesDescription = expense.description
        .toLowerCase()
        .includes(searchLower);
      const matchesCategory = expense.category
        .toLowerCase()
        .includes(searchLower);
      if (!matchesDescription && !matchesCategory) {
        return false;
      }
    }

    // Category filter
    if (filters.category !== 'All' && expense.category !== filters.category) {
      return false;
    }

    // Date range filter
    if (filters.startDate && filters.endDate) {
      const expenseDate = parseISO(expense.date);
      const startDate = parseISO(filters.startDate);
      const endDate = parseISO(filters.endDate);
      if (
        !isWithinInterval(expenseDate, { start: startDate, end: endDate })
      ) {
        return false;
      }
    } else if (filters.startDate) {
      if (expense.date < filters.startDate) {
        return false;
      }
    } else if (filters.endDate) {
      if (expense.date > filters.endDate) {
        return false;
      }
    }

    return true;
  });
}

export function calculateSummary(expenses: Expense[]): ExpenseSummary {
  const now = new Date();
  const currentMonthStart = startOfMonth(now);
  const currentMonthEnd = endOfMonth(now);

  // Calculate total spending
  const totalSpending = expenses.reduce((sum, e) => sum + e.amount, 0);

  // Calculate monthly spending
  const monthlyExpenses = expenses.filter((e) => {
    const date = parseISO(e.date);
    return isWithinInterval(date, {
      start: currentMonthStart,
      end: currentMonthEnd,
    });
  });
  const monthlySpending = monthlyExpenses.reduce((sum, e) => sum + e.amount, 0);

  // Calculate average expense
  const averageExpense =
    expenses.length > 0 ? totalSpending / expenses.length : 0;

  // Calculate category breakdown
  const categoryBreakdown: Record<Category, number> = {} as Record<
    Category,
    number
  >;
  CATEGORIES.forEach((cat) => {
    categoryBreakdown[cat] = expenses
      .filter((e) => e.category === cat)
      .reduce((sum, e) => sum + e.amount, 0);
  });

  // Find top category
  let topCategory: Category | null = null;
  let maxAmount = 0;
  Object.entries(categoryBreakdown).forEach(([category, amount]) => {
    if (amount > maxAmount) {
      maxAmount = amount;
      topCategory = category as Category;
    }
  });

  // Calculate monthly trend (last 6 months)
  const monthlyTrend: { month: string; amount: number }[] = [];
  for (let i = 5; i >= 0; i--) {
    const monthDate = subMonths(now, i);
    const monthStart = startOfMonth(monthDate);
    const monthEnd = endOfMonth(monthDate);
    const monthLabel = format(monthDate, 'MMM');

    const monthTotal = expenses
      .filter((e) => {
        const date = parseISO(e.date);
        return isWithinInterval(date, { start: monthStart, end: monthEnd });
      })
      .reduce((sum, e) => sum + e.amount, 0);

    monthlyTrend.push({ month: monthLabel, amount: monthTotal });
  }

  return {
    totalSpending,
    monthlySpending,
    averageExpense,
    expenseCount: expenses.length,
    topCategory,
    categoryBreakdown,
    monthlyTrend,
  };
}

export function exportToCSV(expenses: Expense[]): void {
  const headers = ['Date', 'Category', 'Description', 'Amount'];
  const rows = expenses.map((e) => [
    formatDate(e.date),
    e.category,
    `"${e.description.replace(/"/g, '""')}"`,
    e.amount.toFixed(2),
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map((row) => row.join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute(
    'download',
    `expenses_${format(new Date(), 'yyyy-MM-dd')}.csv`
  );
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function validateExpenseForm(data: {
  amount: string;
  category: Category;
  description: string;
  date: string;
}): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  // Validate amount
  const amount = parseFloat(data.amount);
  if (!data.amount || isNaN(amount)) {
    errors.amount = 'Amount is required';
  } else if (amount <= 0) {
    errors.amount = 'Amount must be greater than 0';
  } else if (amount > 1000000) {
    errors.amount = 'Amount seems too large';
  }

  // Validate category
  if (!CATEGORIES.includes(data.category)) {
    errors.category = 'Please select a valid category';
  }

  // Validate description
  if (!data.description.trim()) {
    errors.description = 'Description is required';
  } else if (data.description.length > 200) {
    errors.description = 'Description must be less than 200 characters';
  }

  // Validate date
  if (!data.date) {
    errors.date = 'Date is required';
  } else {
    const dateObj = parseISO(data.date);
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    if (dateObj > today) {
      errors.date = 'Date cannot be in the future';
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
