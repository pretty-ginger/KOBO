import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTransactions, updateTransaction } from '../api/transactions';

const EditTransaction = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [accountId, setAccountId] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [transactionDate, setTransactionDate] = useState('');
  const [isRecurring, setIsRecurring] = useState(false);

  const [fetching, setFetching] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getTransactions()
      .then((response) => {
        const match = response.data.find((t) => t.id === id);
        if (!match) {
          setError('Transaction not found');
          return;
        }
        setAccountId(match.account_id || '');
        setCategoryId(match.category_id || '');
        setType(match.type);
        setAmount(match.amount);
        setDescription(match.description || '');
        setTransactionDate(match.transaction_date.split('T')[0]);
        setIsRecurring(match.is_recurring);
      })
      .catch((err) => {
        setError(err.response?.data?.error || 'Failed to load transaction');
      })
      .finally(() => {
        setFetching(false);
      });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setLoading(true);

    try {
      await updateTransaction(id, {
        account_id: accountId,
        category_id: categoryId,
        type,
        amount,
        description,
        transaction_date: transactionDate,
        is_recurring: isRecurring,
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
    <div className="max-w-sm mx-auto p-6">
      <h1 className="font-serif text-2xl text-[#0F3D2E] mb-6">Edit Transaction</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <p className="text-sm text-[#B3261E] bg-red-50 px-3 py-2 rounded">{error}</p>
        )}

        <div>
          <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full border-b border-gray-300 focus:border-[#0F3D2E] outline-none py-2 bg-transparent"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">Amount</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full border-b border-gray-300 focus:border-[#0F3D2E] outline-none py-2 bg-transparent"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border-b border-gray-300 focus:border-[#0F3D2E] outline-none py-2 bg-transparent"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">Account ID</label>
          <input
            type="text"
            value={accountId}
            onChange={(e) => setAccountId(e.target.value)}
            className="w-full border-b border-gray-300 focus:border-[#0F3D2E] outline-none py-2 bg-transparent"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">Category ID</label>
          <input
            type="text"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full border-b border-gray-300 focus:border-[#0F3D2E] outline-none py-2 bg-transparent"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">Date</label>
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
          disabled={loading}
          className="w-full bg-[#0F3D2E] text-white py-3 rounded-md hover:bg-[#0c3125] transition-colors disabled:opacity-50"
        >
          {loading ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
};

export default EditTransaction;