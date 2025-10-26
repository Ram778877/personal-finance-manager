
import React, { useState, useRef, useCallback } from 'react';
import { Transaction, Category } from '../types';
import { analyzeReceipt, categorizeExpense, fileToBase64 } from '../services/geminiService';
import { UploadIcon } from './icons/UploadIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { LoaderIcon } from './icons/LoaderIcon';

interface AddTransactionModalProps {
  onClose: () => void;
  onAddTransaction: (transaction: Omit<Transaction, 'id'>) => void;
}

const AddTransactionModal: React.FC<AddTransactionModalProps> = ({ onClose, onAddTransaction }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [category, setCategory] = useState<Category>(Category.Other);
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setReceiptFile(e.target.files[0]);
    }
  };

  const handleAnalyzeReceipt = async () => {
    if (!receiptFile) return;
    setIsLoading(true);
    setError(null);
    try {
      const base64Image = await fileToBase64(receiptFile);
      const result = await analyzeReceipt(base64Image, receiptFile.type);
      
      if (result.merchant && result.merchant !== 'N/A') setDescription(result.merchant);
      if (result.totalAmount) setAmount(result.totalAmount.toString());
      if (result.date && result.date !== 'N/A') setDate(result.date);
      
      // Also categorize based on the merchant name
      if (result.merchant && result.merchant !== 'N/A') {
          const catResult = await categorizeExpense(result.merchant);
          setCategory(catResult.category);
      }
    } catch (err) {
      setError('Failed to analyze receipt.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleCategorize = async () => {
      if (!description) return;
      setIsLoading(true);
      setError(null);
      try {
          const result = await categorizeExpense(description);
          setCategory(result.category);
          if (!description) setDescription(result.merchant); // Only set if empty
      } catch(err) {
          setError('Failed to categorize expense.');
          console.error(err);
      } finally {
          setIsLoading(false);
      }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    if (!description || isNaN(parsedAmount) || parsedAmount <= 0) {
        setError("Please fill in all fields with valid values.");
        return;
    }
    onAddTransaction({ description, amount: parsedAmount, date, category });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-gray-800 rounded-2xl shadow-xl w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <h2 className="text-2xl font-bold text-white mb-2">Add Transaction</h2>
          
          <div className="border-2 border-dashed border-gray-600 rounded-lg p-4 text-center">
            <input type="file" accept="image/*" onChange={handleFileChange} ref={fileInputRef} className="hidden" />
            <button type="button" onClick={() => fileInputRef.current?.click()} className="text-indigo-400 font-semibold flex items-center justify-center mx-auto">
              <UploadIcon className="w-5 h-5 mr-2" />
              {receiptFile ? receiptFile.name : 'Upload a receipt'}
            </button>
            {receiptFile && (
              <button type="button" onClick={handleAnalyzeReceipt} disabled={isLoading} className="mt-2 w-full bg-indigo-600/50 hover:bg-indigo-600 disabled:bg-indigo-800 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center">
                 {isLoading ? <LoaderIcon className="w-5 h-5 animate-spin" /> : <SparklesIcon className="w-5 h-5 mr-2" />}
                Analyze Receipt
              </button>
            )}
          </div>

          <p className="text-center text-gray-500 text-sm">Or enter manually</p>

          <div className="relative">
            <label htmlFor="description" className="text-sm font-medium text-gray-400">Description</label>
            <input id="description" type="text" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full bg-gray-700 text-white rounded-lg p-2 mt-1 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
             <button type="button" onClick={handleCategorize} disabled={isLoading || !description} className="absolute right-2 top-7 text-indigo-400 disabled:text-gray-500 p-1 rounded-full hover:bg-gray-600">
                <SparklesIcon className="w-5 h-5"/>
            </button>
          </div>
          <div>
            <label htmlFor="amount" className="text-sm font-medium text-gray-400">Amount</label>
            <input id="amount" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} step="0.01" placeholder="0.00" className="w-full bg-gray-700 text-white rounded-lg p-2 mt-1 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="date" className="text-sm font-medium text-gray-400">Date</label>
              <input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full bg-gray-700 text-white rounded-lg p-2 mt-1 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
            <div>
              <label htmlFor="category" className="text-sm font-medium text-gray-400">Category</label>
              <select id="category" value={category} onChange={(e) => setCategory(e.target.value as Category)} className="w-full bg-gray-700 text-white rounded-lg p-2 mt-1 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                {Object.values(Category).map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
          </div>
          {error && <p className="text-sm text-red-400 text-center">{error}</p>}
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="py-2 px-5 bg-gray-600 text-white rounded-lg hover:bg-gray-500 transition-colors">Cancel</button>
            <button type="submit" disabled={isLoading} className="py-2 px-5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 disabled:bg-indigo-800 transition-colors flex items-center">
              {isLoading ? <LoaderIcon className="w-5 h-5 mr-2 animate-spin" /> : null}
              Add Transaction
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTransactionModal;
