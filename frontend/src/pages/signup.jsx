import {useState} from 'react';
import {useNavigate, Link} from 'react-router-dom';
import {useAuth} from '../context/AuthContext';


const Signup = () => {
  const [fullName, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [accountType, setAccountType] = useState('personal');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setLoading(true);

    try {
        await signup ({ 
            full_name:fullName,
            email, 
            password, 
            account_type:accountType });
        navigate('/login');
    } catch(err) {
        setError(err.response?.data?.error || 'Something went wrong');
    } finally {
        setLoading(false);
    }

  };

  return (
 <div className="min-h-screen flex items-center justify-center px-4">
  <div className="w-full max-w-lg card gap-10 p-8 bg-white shadow-md rounded-lg">
    <h1 className='font-serif text-3xl text-[#0F3D2E] mb-1'>CREATE YOUR ACCOUNT</h1>

  <form onSubmit={handleSubmit} className="space-y-5"> 
    {error && <p>{error}</p>}

    <label className="text-sm text-gray-500 mb-8">Full Name</label>
    <input
      type="text"
      value={fullName}
      onChange={(e) => setName(e.target.value)}
      className="w-full border-b border-gray-300 focus:border-[#0F3D2E] outline-none py-2 bg-transparent transition-colors"
    />

    <label className="text-sm text-gray-500 mb-8">Email</label>
    <input
      type="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      className="w-full border-b border-gray-300 focus:border-[#0F3D2E] outline-none py-2 bg-transparent transition-colors"
    />

    <label className="text-sm text-gray-500 mb-8">Password</label>
    <input
      type="password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      className="w-full border-b border-gray-300 focus:border-[#0F3D2E] outline-none py-2 bg-transparent transition-colors"
    />

    <label className="text-sm text-gray-500 mb-8">Account Type</label>
    <select value={accountType} onChange={(e) => setAccountType(e.target.value)}>
      <option value="personal">Personal</option>
      <option value="business">Business</option>
    </select>

    <button type="submit" disabled={loading} className="w-full bg-[#0F3D2E] text-white py-3 rounded-md hover:bg-[#0c3125] transition-colors disabled:opacity-50 mt-2">
      {loading ? 'Creating...' : 'Sign Up'}
    </button>
  </form>

  <p className="text-sm text-gray-500 mt-6 text-center">Already have an account? <Link to="/login" className="text-[#0F3D2E] font-medium">Log In</Link></p>
</div>
</div>
  );
};

export default Signup;