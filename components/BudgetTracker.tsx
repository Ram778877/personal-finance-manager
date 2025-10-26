import React, { useMemo } from 'react';
import { Transaction, Budget, Category } from '../types';

interface BudgetTrackerProps {
  transactions: Transaction[];
  budget: Budget;
}

const BudgetTracker: React.FC<BudgetTrackerProps> = ({ transactions, budget }) => {
  const spendingByCat = useMemo(() => {
    const spending: { [key in Category]?: number } = {};
    transactions.forEach(t => {
      if (budget[t.category]) {
        spending[t.category] = (spending[t.category] || 0) + t.amount;
      }
    });
    return spending;
  }, [transactions, budget]);
  
  // FIX: Cast the result of Object.entries and filter to [string, number][].
  // This ensures TypeScript correctly infers `budgetAmount` as a number in the map function below, resolving type errors.
  const budgetEntries = Object.entries(budget).filter(([, amount]) => typeof amount === 'number' && amount > 0) as [string, number][];

  const getProgressBarColor = (progress: number): string => {
    if (progress >= 90) return 'bg-red-500';
    if (progress >= 75) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className="bg-gray-800 p-4 sm:p-6 rounded-xl shadow-lg">
      <h3 className="text-xl font-semibold text-gray-200 mb-4">Monthly Budgets</h3>
      {budgetEntries.length > 0 ? (
        <ul className="space-y-4">
          {budgetEntries.map(([category, budgetAmount]) => {
            const spent = spendingByCat[category as Category] || 0;
            const progress = Math.min((spent / budgetAmount) * 100, 100);
            const progressBarColor = getProgressBarColor(progress);

            return (
              <li key={category}>
                <div className="flex justify-between items-center text-sm mb-1">
                  <span className="font-medium text-gray-300">{category}</span>
                  <span className="text-gray-400">
                    <span className="font-semibold text-gray-200">${spent.toFixed(2)}</span> / ${budgetAmount.toFixed(2)}
                  </span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2.5">
                  <div
                    className={`${progressBarColor} h-2.5 rounded-full transition-all duration-500`}
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
         <p className="text-gray-400 text-center mt-8">No monthly budgets have been set.</p>
      )}
    </div>
  );
};

export default BudgetTracker;
