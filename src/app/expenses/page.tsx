import React from 'react';

export default function ExpensesPage() {
  return (
    <div className="p-8 bg-gray-50 min-h-screen text-gray-900">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Expense Tracking</h1>
          <p className="text-gray-500">Manage your transactions and categories.</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          + Add Transaction
        </button>
      </header>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Transaction History</h2>
          <input 
            type="text" 
            placeholder="Search by note or category..." 
            className="border border-gray-200 rounded-lg px-4 py-2 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 text-sm text-gray-500">
                <th className="py-3 px-4 font-medium">Date</th>
                <th className="py-3 px-4 font-medium">Description</th>
                <th className="py-3 px-4 font-medium">Category</th>
                <th className="py-3 px-4 font-medium text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 hover:bg-gray-50 transition">
                <td className="py-3 px-4 text-sm">Oct 24, 2023</td>
                <td className="py-3 px-4 font-medium">Grab Ride</td>
                <td className="py-3 px-4 text-sm"><span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">Transport</span></td>
                <td className="py-3 px-4 text-right text-red-500 font-medium">-₱450.00</td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50 transition">
                <td className="py-3 px-4 text-sm">Oct 23, 2023</td>
                <td className="py-3 px-4 font-medium">Client Payment</td>
                <td className="py-3 px-4 text-sm"><span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">Income</span></td>
                <td className="py-3 px-4 text-right text-green-500 font-medium">+₱15,000.00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
