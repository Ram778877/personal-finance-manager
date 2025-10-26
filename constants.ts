
import { Transaction, Goal, Category, Budget } from './types';

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', description: 'Trader Joe\'s', amount: 85.40, date: '2023-10-25', category: Category.Groceries },
  { id: '2', description: 'Netflix Subscription', amount: 15.99, date: '2023-10-24', category: Category.Entertainment },
  { id: '3', description: 'Shell Gas Station', amount: 55.20, date: '2023-10-23', category: Category.Transport },
  { id: '4', description: 'Sweetgreen', amount: 18.75, date: '2023-10-22', category: Category.Dining },
  { id: '5', description: 'PG&E Bill', amount: 120.00, date: '2023-10-21', category: Category.Utilities },
  { id: '6', description: 'Amazon Purchase', amount: 45.50, date: '2023-10-20', category: Category.Shopping },
  { id: '7', description: 'CVS Pharmacy', amount: 22.15, date: '2023-10-19', category: Category.Health },
  { id: '8', description: 'Starbucks', amount: 5.75, date: '2023-10-18', category: Category.Dining },
];

export const MOCK_GOAL: Goal = {
  id: 'g1',
  name: 'Vacation to Hawaii',
  targetAmount: 3000,
  currentAmount: 1250,
};

export const MOCK_BUDGET: Budget = {
  [Category.Groceries]: 400,
  [Category.Dining]: 150,
  [Category.Shopping]: 200,
  [Category.Transport]: 100,
  [Category.Entertainment]: 75,
};

export const CATEGORY_COLORS: { [key in Category]: string } = {
  [Category.Groceries]: '#4ade80', // green-400
  [Category.Dining]: '#facc15', // yellow-400
  [Category.Transport]: '#60a5fa', // blue-400
  [Category.Utilities]: '#f87171', // red-400
  [Category.Health]: '#c084fc', // purple-400
  [Category.Entertainment]: '#fb923c', // orange-400
  [Category.Shopping]: '#38bdf8', // light-blue-400
  [Category.Other]: '#94a3b8', // slate-400
};
