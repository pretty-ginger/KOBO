import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setLoading(true);

    try {
        await login({ email, password });
        navigate('/dashboard');
    } catch(err) {
        setError(err.response?.data?.error || 'Invalid Email or Password');
    } finally {
        setLoading(false);
    }

  };

return (
  <div className="min-h-screen flex items-center justify-center px-4">
    <div className="w-full max-w-sm card p-8 bg-white shadow-md rounded-lg">
      <h1 className="font-serif text-3xl text-[#0F3D2E] mb-1">Welcome back</h1>
      <p className="text-sm text-gray-500 mb-8">Log in to Kobo</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <p className="text-sm text-[#B3261E] bg-red-50 px-3 py-2 rounded">{error}</p>
        )}

        <div>
          <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border-b border-gray-300 focus:border-[#0F3D2E] outline-none py-2 bg-transparent transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border-b border-gray-300 focus:border-[#0F3D2E] outline-none py-2 bg-transparent transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#0F3D2E] text-white py-3 rounded-md hover:bg-[#0c3125] transition-colors disabled:opacity-50 mt-2"
        >
          {loading ? 'Logging in...' : 'Log in'}
        </button>
      </form>

      <p className="text-sm text-gray-500 mt-6 text-center">
        Don't have an account?{' '}
        <Link to="/signup" className="text-[#0F3D2E] font-medium">Sign up</Link>
      </p>
    </div>
  </div>
);
};
export default Login;