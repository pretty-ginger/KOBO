import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCategories, deleteCategory } from '../api/categories';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getCategories()
      .then((response) => setCategories(response.data))
      .catch((err) => setError(err.response?.data?.error || 'Failed to load categories'))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = (id) => {
    deleteCategory(id)
      .then(() => setCategories((prev) => prev.filter((c) => c.id !== id)))
      .catch((err) => setError(err.response?.data?.error || 'Failed to delete category'));
  };

  if (loading) return <p className="p-8">Loading...</p>;

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl text-[#0F3D2E]">Categories</h1>
        <Link
          to="/categories/new"
          className="bg-[#0F3D2E] text-white px-4 py-2 rounded-full shadow-sm font-medium hover:bg-[#0c3125] transition-colors"
        >
          + Add Category
        </Link>
      </div>

      {error && <p className="text-sm text-[#B3261E]">{error}</p>}

      {categories.length === 0 ? (
        <p className="text-sm text-gray-400">No categories yet — add your first one.</p>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm divide-y divide-gray-100">
          {categories.map((c) => (
            <div key={c.id} className="flex items-center justify-between px-5 py-3">
              <div className="flex items-center gap-3">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: c.color || '#ccc' }}
                />
                <span>{c.name}</span>
                <span className="text-xs text-gray-400 uppercase">{c.type}</span>
              </div>
              <button
                onClick={() => handleDelete(c.id)}
                className="text-xs text-[#B3261E] hover:underline"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Categories;