
import React, { useState } from 'react';
import { Transaction } from '../types';
import { getFinancialInsights } from '../services/geminiService';
import { SparklesIcon } from './icons/SparklesIcon';
import { LoaderIcon } from './icons/LoaderIcon';

interface InsightsCardProps {
  transactions: Transaction[];
}

const InsightsCard: React.FC<InsightsCardProps> = ({ transactions }) => {
  const [insights, setInsights] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetInsights = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await getFinancialInsights(transactions);
      setInsights(result);
    } catch (err) {
      setError('Failed to get insights. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-800 p-4 sm:p-6 rounded-xl shadow-lg">
      <h3 className="font-semibold text-gray-200 mb-2 flex items-center">
        <SparklesIcon className="w-5 h-5 mr-2 text-yellow-400" />
        AI Financial Insights
      </h3>
      {insights ? (
        <div className="text-sm text-gray-300 whitespace-pre-wrap">{insights}</div>
      ) : (
        <p className="text-sm text-gray-400">Get personalized advice on your spending habits.</p>
      )}
      <button
        onClick={handleGetInsights}
        disabled={isLoading}
        className="mt-4 w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center"
      >
        {isLoading ? (
          <>
            <LoaderIcon className="w-5 h-5 mr-2 animate-spin" />
            Analyzing...
          </>
        ) : (
          'Generate Insights'
        )}
      </button>
      {error && <p className="text-xs text-red-400 mt-2 text-center">{error}</p>}
    </div>
  );
};

export default InsightsCard;
