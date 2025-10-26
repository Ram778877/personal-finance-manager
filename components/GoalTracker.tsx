
import React from 'react';
import { Goal } from '../types';

interface GoalTrackerProps {
  goal: Goal;
}

const GoalTracker: React.FC<GoalTrackerProps> = ({ goal }) => {
  const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);

  return (
    <div className="bg-gray-800 p-4 sm:p-6 rounded-xl shadow-lg">
      <h3 className="font-semibold text-gray-200 mb-2">{goal.name}</h3>
      <div className="flex justify-between items-center text-sm text-gray-400 mb-2">
        <span>${goal.currentAmount.toLocaleString()}</span>
        <span>${goal.targetAmount.toLocaleString()}</span>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-2.5">
        <div
          className="bg-green-500 h-2.5 rounded-full"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="text-right text-xs text-gray-400 mt-1">{progress.toFixed(0)}% Complete</p>
    </div>
  );
};

export default GoalTracker;
