
import React from 'react';
import { Transaction, Goal, Budget } from '../types';
import SpendingChart from './Chart';
import GoalTracker from './GoalTracker';
import TransactionList from './TransactionList';
import InsightsCard from './InsightsCard';
import BudgetTracker from './BudgetTracker';

interface DashboardProps {
  transactions: Transaction[];
  goal: Goal;
  budget: Budget;
}

const Dashboard: React.FC<DashboardProps> = ({ transactions, goal, budget }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-gray-800 p-4 sm:p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-semibold text-gray-200 mb-4">Spending Overview</h2>
          <SpendingChart transactions={transactions} />
        </div>
        <div className="space-y-6">
          <GoalTracker goal={goal} />
          <InsightsCard transactions={transactions} />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TransactionList transactions={transactions.slice(0, 5)} />
        <BudgetTracker transactions={transactions} budget={budget} />
      </div>
    </div>
  );
};

export default Dashboard;
