import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAccounts, deleteAccount } from '../api/accounts';

const CARD_STYLES = [
  'bg-gradient-to-br from-[#0F3D2E] to-[#1a5c45]',
  'bg-gradient-to-br from-[#5B3E8A] to-[#7a5bb0]',
  'bg-gradient-to-br from-[#8A2D2D] to-[#b04545]',
  'bg-gradient-to-br from-[#1D4E8A] to-[#2f6fb8]',
];

const Accounts = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getAccounts()
      .then((response) => setAccounts(response.data))
      .catch((err) => setError(err.response?.data?.error || 'Failed to load accounts'))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = (id) => {
    deleteAccount(id)
      .then(() => setAccounts((prev) => prev.filter((a) => a.id !== id)))
      .catch((err) => setError(err.response?.data?.error || 'Failed to delete account'));
  };

  if (loading) return <p className="p-8">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl text-[#0F3D2E]">Accounts</h1>
        <Link
          to="/accounts/new"
          className="bg-[#0F3D2E] text-white px-4 py-2 rounded-full shadow-sm font-medium hover:bg-[#0c3125] transition-colors"
        >
          + Add Account
        </Link>
      </div>

      {error && <p className="text-sm text-[#B3261E]">{error}</p>}

      {accounts.length === 0 ? (
        <p className="text-sm text-gray-400">No accounts yet — add your first one.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {accounts.map((acc, i) => (
            <div
              key={acc.id}
              className={`${CARD_STYLES[i % CARD_STYLES.length]} text-white rounded-2xl p-6 h-48 flex flex-col justify-between shadow-md relative`}
            >
              <div className="flex justify-between items-start">
                <span className="text-xs uppercase tracking-wide text-white/70">
                  {acc.type}
                </span>
                <button
                  onClick={() => handleDelete(acc.id)}
                  className="text-white/50 hover:text-white text-xs"
                >
                  Remove
                </button>
              </div>

              <div>
                <p className="text-lg tracking-widest text-white/60 mb-2">
                  •••• •••• •••• {acc.id.slice(0, 4).toUpperCase()}
                </p>
                <p className="text-sm text-white/70">{acc.name}</p>
                <p className="font-serif text-2xl mt-1">
                  {acc.currency === 'NGN' ? '₦' : acc.currency}
                  {Number(acc.balance).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Accounts;