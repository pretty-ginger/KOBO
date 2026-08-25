import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTransactions, deleteTransaction } from '../api/transactions';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getTransactions()
      .then((response) => {
        setTransactions(response.data);
      })
      .catch((err) => {
        setError(err.response?.data?.error || 'Failed to fetch transactions');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleDelete = (id) => {
    deleteTransaction(id)
      .then(() => {
        setTransactions((prev) => prev.filter((t) => t.id !== id));
      })
      .catch((err) => {
        setError(err.response?.data?.error || 'Failed to delete transaction');
      });
  };

  if (loading) return <p className="p-8">Loading...</p>;

  const income = transactions.filter((t) => t.type === 'income');
  const expenses = transactions.filter((t) => t.type === 'expense');

  const renderRow = (t, colorClass) => (
    <div
      key={t.id}
      className="flex justify-between items-center border-b border-gray-100 py-3"
    >
      <div>
        <p className="text-sm">{t.description}</p>
        <p className="text-xs text-gray-400">
          {new Date(t.transaction_date).toLocaleDateString([], {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          })}
        </p>
      </div>
      <div className="flex items-center gap-3">
        <span className={`font-medium ${colorClass}`}>
          ₦{Number(t.amount).toLocaleString()}
        </span>
        <Link
          to={`/transactions/${t.id}/edit`}
          className="text-xs text-gray-500 hover:text-[#0F3D2E]"
        >
          Edit
        </Link>
        <button
          onClick={() => handleDelete(t.id)}
          className="text-xs text-[#B3261E] hover:underline"
        >
          Delete
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl text-[#0F3D2E]">Transactions</h1>
        <Link
          to="/transactions/new"
          className="bg-[#0F3D2E] text-white px-4 py-2 rounded-full shadow-sm font-medium hover:bg-[#0c3125] transition-colors"
        >
          + Add Transaction
        </Link>
      </div>

      {error && <p className="text-sm text-[#B3261E]">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-serif text-lg text-[#0F3D2E] mb-2">Income</h2>
          {income.length === 0 ? (
            <p className="text-sm text-gray-400">No income recorded yet.</p>
          ) : (
            income.map((t) => renderRow(t, 'text-[#0F3D2E]'))
          )}
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-serif text-lg text-[#8A2D2D] mb-2">Expenses</h2>
          {expenses.length === 0 ? (
            <p className="text-sm text-gray-400">No expenses recorded yet.</p>
          ) : (
            expenses.map((t) => renderRow(t, 'text-[#8A2D2D]'))
          )}
        </div>
      </div>
    </div>
  );
};

export default Transactions;