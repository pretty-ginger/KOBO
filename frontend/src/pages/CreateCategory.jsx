import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createCategory } from '../api/categories';

const CreateCategory = () => {
  const [name, setName] = useState('');
  const [type, setType] = useState('expense');
  const [color, setColor] = useState('#0F3D2E');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await createCategory({ name, type, color });
      navigate('/categories');
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-sm p-8">
        <h1 className="font-serif text-2xl text-[#0F3D2E] mb-6">Add Category</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && <p className="text-sm text-[#B3261E] bg-red-50 px-3 py-2 rounded">{error}</p>}

          <div>
            <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">Name</label>
            <input
              type="text"
              placeholder="e.g. Groceries"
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
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">Color</label>
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="w-16 h-10 border border-gray-300 rounded cursor-pointer"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0F3D2E] text-white py-3 rounded-md hover:bg-[#0c3125] transition-colors disabled:opacity-50"
          >
            {loading ? 'Adding...' : 'Add Category'}
          </button>
        </form>

        <p className="text-sm text-gray-500 mt-6 text-center">
          <Link to="/categories" className="text-[#0F3D2E] font-medium">Back to Categories</Link>
        </p>
      </div>
    </div>
  );
};

export default CreateCategory;