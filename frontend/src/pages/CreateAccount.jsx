import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createAccount } from '../api/accounts';

const CreateAccount = () => {
  const [name, setName] = useState('');
  const [type, setType] = useState('bank');
  const [balance, setBalance] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setLoading(true);

    try {
      await createAccount({ name, type, currency: 'NGN', balance: balance || 0 });
      navigate('/accounts');
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-sm p-8">
        <h1 className="font-serif text-2xl text-[#0F3D2E] mb-6">Add Account</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && <p className="text-sm text-[#B3261E] bg-red-50 px-3 py-2 rounded">{error}</p>}

          <div>
            <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">Name</label>
            <input
              type="text"
              placeholder="e.g. GTBank Savings"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border-b border-gray-300 focus:border-[#0F3D2E] outline-none py-2 bg-transparent"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full border-b border-gray-300 focus:border-[#0F3D2E] outline-none py-2 bg-transparent"
            >
              <option value="bank">Bank</option>
              <option value="cash">Cash</option>
              <option value="wallet">Wallet</option>
              <option value="business">Business</option>
            </select>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">Starting Balance</label>
            <input
              type="number"
              value={balance}
              onChange={(e) => setBalance(e.target.value)}
              className="w-full border-b border-gray-300 focus:border-[#0F3D2E] outline-none py-2 bg-transparent"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0F3D2E] text-white py-3 rounded-md hover:bg-[#0c3125] transition-colors disabled:opacity-50"
          >
            {loading ? 'Adding...' : 'Add Account'}
          </button>
        </form>

        <p className="text-sm text-gray-500 mt-6 text-center">
          <Link to="/accounts" className="text-[#0F3D2E] font-medium">Back to Accounts</Link>
        </p>
      </div>
    </div>
  );
};

export default CreateAccount;