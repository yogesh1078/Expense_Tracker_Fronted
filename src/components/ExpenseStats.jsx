import React from 'react';

const ExpenseStats = ({ stats }) => {
  if (!stats) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="text-center text-gray-500">Loading stats...</div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg shadow-md p-6 text-white">
      <h2 className="text-xl font-semibold mb-4">Expense Summary</h2>
      <div className="space-y-4">
        <div className="bg-white bg-opacity-20 rounded-lg p-4">
          <div className="text-sm opacity-90">Total Expenses</div>
          <div className="text-3xl font-bold">
            ${stats.totalExpense.toFixed(2)}
          </div>
        </div>
        <div className="bg-white bg-opacity-20 rounded-lg p-4">
          <div className="text-sm opacity-90">Total Count</div>
          <div className="text-3xl font-bold">{stats.totalCount}</div>
        </div>
        {stats.totalExpense > 0 && (
          <div className="bg-white bg-opacity-20 rounded-lg p-4">
            <div className="text-sm opacity-90 mb-2">Average per Expense</div>
            <div className="text-2xl font-bold">
              ${(stats.totalExpense / stats.totalCount).toFixed(2)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpenseStats;

