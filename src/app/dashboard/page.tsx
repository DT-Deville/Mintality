import React from 'react';

export default function DashboardPage() {
  return (
    <div className="p-8 bg-gray-50 min-h-screen text-gray-900">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Mintality Dashboard</h1>
          <p className="text-gray-500">Welcome back! Your financial health is looking good.</p>
        </div>
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
          + Quick Add
        </button>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium mb-1">Total Balance</h3>
          <p className="text-3xl font-bold">₱124,500.00</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium mb-1">Monthly Income</h3>
          <p className="text-3xl font-bold text-green-600">₱85,000.00</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium mb-1">Monthly Expenses</h3>
          <p className="text-3xl font-bold text-red-600">₱42,300.00</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold mb-4">AI Financial Coach</h2>
          <div className="bg-indigo-50 text-indigo-900 p-4 rounded-lg">
            <p className="font-medium mb-2">💡 Weekly Insight</p>
            <p className="text-sm">You have been spending 15% more on Dining Out this week. Consider cooking at home to stay within your ₱10,000 budget for food!</p>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold mb-4">Recent Transactions</h2>
          <ul className="space-y-4">
            <li className="flex justify-between items-center">
              <div>
                <p className="font-medium">Starbucks Coffee</p>
                <p className="text-xs text-gray-500">Food & Dining</p>
              </div>
              <span className="text-red-500 font-medium">-₱350.00</span>
            </li>
            <li className="flex justify-between items-center">
              <div>
                <p className="font-medium">Salary</p>
                <p className="text-xs text-gray-500">Income</p>
              </div>
              <span className="text-green-500 font-medium">+₱42,500.00</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
