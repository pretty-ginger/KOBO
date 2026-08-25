import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTransaction } from '../api/transactions';
import { getAccounts } from '../api/accounts';
import { getCategories } from '../api/categories';

const CreateTransaction = () => {
  const [accounts, setAccounts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [accountId, setAccountId] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [transactionDate, setTransactionDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [isRecurring, setIsRecurring] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([getAccounts(), getCategories()])
      .then(([accRes, catRes]) => {
        setAccounts(accRes.data);
        setCategories(catRes.data);
        if (accRes.data.length > 0) {
          setAccountId(accRes.data[0].id); // auto-select first account
        }
      })
      .catch((err) => {
        setError(err.response?.data?.error || 'Failed to load form data');
      })
      .finally(() => {
        setFetching(false);
      });
  }, []);

  const filteredCategories = categories.filter((c) => c.type === type);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await createTransaction({
        account_id: accountId,
        category_id: categoryId,
        type,
        amount,
        description,
        transaction_date: transactionDate,
        is_recurring: isRecurring
      });
      navigate('/transactions');
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <p className="p-8">Loading...</p>;

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-sm p-8">
        <h1 className="font-serif text-2xl text-[#0F3D2E] mb-6">Add Transaction</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <p className="text-sm text-[#B3261E] bg-red-50 px-3 py-2 rounded">{error}</p>
          )}

          <div>
            <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">
              Type
            </label>
            <select
              value={type}
              onChange={(e) => {
                setType(e.target.value);
                setCategoryId(''); // reset category since options change
              }}
              className="w-full border-b border-gray-300 focus:border-[#0F3D2E] outline-none py-2 bg-transparent"
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">
              Amount
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full border-b border-gray-300 focus:border-[#0F3D2E] outline-none py-2 bg-transparent"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">
              Description
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border-b border-gray-300 focus:border-[#0F3D2E] outline-none py-2 bg-transparent"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">
              Category
            </label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full border-b border-gray-300 focus:border-[#0F3D2E] outline-none py-2 bg-transparent"
            >
              <option value="">Select a category</option>
              {filteredCategories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            {filteredCategories.length === 0 && (
              <p className="text-xs text-gray-400 mt-1">
                No {type} categories yet — add one first.
              </p>
            )}
          </div>

          {accounts.length > 1 && (
            <div>
              <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">
                Account
              </label>
              <select
                value={accountId}
                onChange={(e) => setAccountId(e.target.value)}
                className="w-full border-b border-gray-300 focus:border-[#0F3D2E] outline-none py-2 bg-transparent"
              >
                {accounts.map((a) => (
                  <option key={a.id} value={a.id}>{a.name}</option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">
              Date
            </label>
            <input
              type="date"
              value={transactionDate}
              onChange={(e) => setTransactionDate(e.target.value)}
              className="w-full border-b border-gray-300 focus:border-[#0F3D2E] outline-none py-2 bg-transparent"
            />
          </div>

          <label className="flex items-center gap-2 text-sm text-gray-600">
            <input
              type="checkbox"
              checked={isRecurring}
              onChange={(e) => setIsRecurring(e.target.checked)}
            />
            Recurring
          </label>

          <button
            type="submit"
            disabled={loading || accounts.length === 0}
            className="w-full bg-[#0F3D2E] text-white py-3 rounded-md hover:bg-[#0c3125] transition-colors disabled:opacity-50"
          >
            {loading ? 'Adding...' : 'Add Transaction'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateTransaction;