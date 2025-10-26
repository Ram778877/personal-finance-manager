
import React from 'react';
import { Transaction } from '../types';
import { CATEGORY_COLORS } from '../constants';

interface TransactionListProps {
  transactions: Transaction[];
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions }) => {
  return (
    <div className="bg-gray-800 p-4 sm:p-6 rounded-xl shadow-lg">
      <h3 className="text-xl font-semibold text-gray-200 mb-4">Recent Transactions</h3>
      <ul className="space-y-4">
        {transactions.map(t => (
          <li key={t.id} className="flex items-center justify-between">
            <div className="flex items-center">
              <span 
                className="w-3 h-3 rounded-full mr-3 flex-shrink-0"
                style={{ backgroundColor: CATEGORY_COLORS[t.category] }}
              ></span>
              <div>
                <p className="font-medium text-gray-100">{t.description}</p>
                <p className="text-sm text-gray-400">{t.category} &middot; {t.date}</p>
              </div>
            </div>
            <p className="font-semibold text-red-400">-${t.amount.toFixed(2)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TransactionList;
