import { v4 as uuidv4 } from 'uuid';
import { Expense, Category } from '@/types';
import { format, subDays, subMonths } from 'date-fns';

const sampleExpenses: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>[] = [
  { amount: 12.50, category: 'Food', description: 'Lunch at Chipotle', date: format(subDays(new Date(), 1), 'yyyy-MM-dd') },
  { amount: 45.00, category: 'Transportation', description: 'Uber to airport', date: format(subDays(new Date(), 2), 'yyyy-MM-dd') },
  { amount: 15.99, category: 'Entertainment', description: 'Netflix subscription', date: format(subDays(new Date(), 3), 'yyyy-MM-dd') },
  { amount: 89.99, category: 'Shopping', description: 'New running shoes', date: format(subDays(new Date(), 5), 'yyyy-MM-dd') },
  { amount: 120.00, category: 'Bills', description: 'Electric bill', date: format(subDays(new Date(), 7), 'yyyy-MM-dd') },
  { amount: 8.75, category: 'Food', description: 'Coffee and pastry', date: format(subDays(new Date(), 8), 'yyyy-MM-dd') },
  { amount: 55.00, category: 'Transportation', description: 'Gas station fill-up', date: format(subDays(new Date(), 10), 'yyyy-MM-dd') },
  { amount: 24.99, category: 'Entertainment', description: 'Movie tickets', date: format(subDays(new Date(), 12), 'yyyy-MM-dd') },
  { amount: 150.00, category: 'Shopping', description: 'Winter jacket', date: format(subDays(new Date(), 15), 'yyyy-MM-dd') },
  { amount: 75.00, category: 'Bills', description: 'Internet service', date: format(subDays(new Date(), 18), 'yyyy-MM-dd') },
  { amount: 32.50, category: 'Food', description: 'Grocery shopping', date: format(subDays(new Date(), 20), 'yyyy-MM-dd') },
  { amount: 18.00, category: 'Other', description: 'Parking fees', date: format(subDays(new Date(), 22), 'yyyy-MM-dd') },
  { amount: 200.00, category: 'Bills', description: 'Car insurance', date: format(subMonths(new Date(), 1), 'yyyy-MM-dd') },
  { amount: 65.00, category: 'Food', description: 'Dinner with friends', date: format(subMonths(new Date(), 1), 'yyyy-MM-dd') },
  { amount: 35.00, category: 'Entertainment', description: 'Spotify annual plan', date: format(subMonths(new Date(), 1), 'yyyy-MM-dd') },
  { amount: 125.00, category: 'Shopping', description: 'Birthday gift', date: format(subMonths(new Date(), 2), 'yyyy-MM-dd') },
  { amount: 42.00, category: 'Transportation', description: 'Train tickets', date: format(subMonths(new Date(), 2), 'yyyy-MM-dd') },
  { amount: 90.00, category: 'Bills', description: 'Phone bill', date: format(subMonths(new Date(), 2), 'yyyy-MM-dd') },
  { amount: 28.50, category: 'Food', description: 'Pizza delivery', date: format(subMonths(new Date(), 3), 'yyyy-MM-dd') },
  { amount: 175.00, category: 'Shopping', description: 'Headphones', date: format(subMonths(new Date(), 3), 'yyyy-MM-dd') },
];

export function generateSampleData(): Expense[] {
  const now = new Date().toISOString();
  return sampleExpenses.map((expense) => ({
    ...expense,
    id: uuidv4(),
    createdAt: now,
    updatedAt: now,
  }));
}

export function loadSampleData(): void {
  const STORAGE_KEY = 'expense-tracker-expenses';
  const existingData = localStorage.getItem(STORAGE_KEY);

  if (!existingData || JSON.parse(existingData).length === 0) {
    const sampleData = generateSampleData();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleData));
  }
}
