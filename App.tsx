import React, { useState, useCallback } from 'react';
import { Transaction, Goal, Budget } from './types';
import { MOCK_TRANSACTIONS, MOCK_GOAL, MOCK_BUDGET } from './constants';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import AddTransactionModal from './components/AddTransactionModal';
import { PlusIcon } from './components/icons/PlusIcon';
import LoginPage from './components/LoginPage';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [goal, setGoal] = useState<Goal>(MOCK_GOAL);
  const [budget, setBudget] = useState<Budget>(MOCK_BUDGET);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const addTransaction = useCallback((newTransaction: Omit<Transaction, 'id'>) => {
    const transactionWithId: Transaction = {
      ...newTransaction,
      id: new Date().toISOString() + Math.random(),
    };
    setTransactions(prev => [transactionWithId, ...prev]);
  }, []);
  
  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  if (!isAuthenticated) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header />
      <main className="p-4 sm:p-6 lg:p-8">
        <Dashboard transactions={transactions} goal={goal} budget={budget} />
      </main>
      
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-6 right-6 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full p-4 shadow-lg transition-transform duration-200 ease-in-out hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500"
        aria-label="Add new transaction"
      >
        <PlusIcon className="h-8 w-8" />
      </button>

      {isModalOpen && (
        <AddTransactionModal
          onClose={() => setIsModalOpen(false)}
          onAddTransaction={addTransaction}
        />
      )}
    </div>
  );
};

export default App;