import { useState, useEffect } from 'react';
import { getSummary, getCategoryBreakdown } from '../api/reports';
import { getTransactions } from '../api/transactions';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getAccounts } from '../api/accounts';

const CARD_COLORS = [
    { bg: 'bg-[#FDECC8]', text: 'text-[#8A6D1D]' }, // gold
    { bg: 'bg-[#E4D9F0]', text: 'text-[#5B3E8A]' }, // lavender
    { bg: 'bg-[#D6E8DD]', text: 'text-[#0F3D2E]' }, // sage green
    { bg: 'bg-[#F5D6D6]', text: 'text-[#8A2D2D]' }, // dusty rose
    { bg: 'bg-[#D6E4F0]', text: 'text-[#1D4E8A]' }, // sky blue
];
const PIE_COLORS = ['#0F3D2E', '#C9A227', '#8A2D2D', '#5B3E8A', '#1D4E8A', '#2D6A4F'];

const Dashboard = () => {
    const { user } = useAuth();
    const [summary, setSummary] = useState(null);
    const [breakdown, setBreakdown] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [accounts, setAccounts] = useState([]);

    useEffect(() => {
        Promise.all([getSummary(), getCategoryBreakdown(), getTransactions(), getAccounts()])
            .then(([summaryRes, breakdownRes, txRes, accRes]) => {
                setSummary(summaryRes.data);
                setBreakdown(breakdownRes.data);
                setTransactions(txRes.data);
                setAccounts(accRes.data);
            })
            .catch((err) => {
                setError(err.response?.data?.error || 'Something went wrong');
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    if (loading) return <p className="p-8">Loading...</p>;
    if (error) return <p className="p-8 text-[#B3261E]">{error}</p>;

    const income = transactions.filter((t) => t.type === 'income').slice(0, 5);
    const expenses = transactions.filter((t) => t.type === 'expense').slice(0, 5);

    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const monthString = now.toLocaleDateString([], { month: 'long', year: 'numeric' });

    return (
        <div className="max-w-6xl mx-auto p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h1 className="font-serif text-5xl text-[#0F3D2E]">
                    KOBO
                </h1>
                <h2 className="text-3x1 text-gray-500"> Welcome, {user?.full_name?.split(' ')[0]}!</h2>
                <div className="flex items-center gap-3 text-sm">
                    <span className="text-gray-500 bg-white px-3 py-1 rounded-full shadow-sm">{monthString}</span>
                    <Link to="/accounts" className="bg-white text-[#0F3D2E] px-4 py-2 rounded-full shadow-sm font-medium hover:bg-gray-50 transition-colors">
                        Accounts
                    </Link>
                    <Link to="/categories" className="bg-white text-[#0F3D2E] px-4 py-2 rounded-full shadow-sm font-medium hover:bg-gray-50 transition-colors">
                        Categories
                    </Link>
                    <Link
                        to="/budgets"
                        className="bg-white text-[#0F3D2E] px-4 py-2 rounded-full shadow-sm font-medium hover:bg-gray-50 transition-colors"
                    >
                        Budgets
                    </Link>
                    <Link
                        to="/transactions"
                        className="bg-[#0F3D2E] text-white px-4 py-2 rounded-full shadow-sm font-medium hover:bg-[#0c3125] transition-colors"
                    >
                        Transactions
                    </Link>
                </div>
            </div>
            <div className="flex flex-col md:flex-row gap-6 items-start">
                {/* Account pile */}
                {accounts.length > 0 && (
                    <div
                        className="relative h-40 shrink-0"
                        style={{ width: `${256 + (accounts.length - 1) * 40}px` }}
                    >
                        {accounts.map((acc, i) => (
                            <div
                                key={acc.id}
                                className={`${['bg-gradient-to-br from-[#0F3D2E] to-[#1a5c45]', 'bg-gradient-to-br from-[#5B3E8A] to-[#7a5bb0]', 'bg-gradient-to-br from-[#8A2D2D] to-[#b04545]', 'bg-gradient-to-br from-[#1D4E8A] to-[#2f6fb8]'][i % 4]} text-white rounded-2xl p-5 w-64 h-40 absolute shadow-lg flex flex-col justify-between`}
                                style={{
                                    left: `${i * 40}px`,
                                    top: 0,
                                    zIndex: accounts.length - i,
                                }}
                            >
                                <span className="text-xs uppercase tracking-wide text-white/70">{acc.type}</span>
                                <div>
                                    <p className="text-sm text-white/70">{acc.name}</p>
                                    <p className="font-serif text-xl mt-1">
                                        {acc.currency === 'NGN' ? '₦' : acc.currency}
                                        {Number(acc.balance).toLocaleString()}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Stat cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1 w-full">
                    <div className="bg-[#0F3D2E] text-white rounded-2xl p-6 flex flex-col justify-between h-40">
                        <p className="text-sm text-white/70">Net Balance</p>
                        <p className="font-serif text-3xl">₦{summary.net.toLocaleString()}</p>
                    </div>

                    <div className="bg-[#D6E8DD] rounded-2xl p-6 flex flex-col justify-between h-40">
                        <p className="text-sm text-[#0F3D2E]/70">Total Income</p>
                        <p className="font-serif text-3xl text-[#0F3D2E]">₦{summary.income.toLocaleString()}</p>
                    </div>

                    <div className="bg-[#F5D6D6] rounded-2xl p-6 flex flex-col justify-between h-40">
                        <p className="text-sm text-[#8A2D2D]/70">Total Expenses</p>
                        <p className="font-serif text-3xl text-[#8A2D2D]">₦{summary.expense.toLocaleString()}</p>
                    </div>
                </div>
            </div>

            {/* Category breakdown cards */}
            <div>
                <h2 className="text-sm uppercase tracking-wide text-gray-500 mb-3">QUICK ACCESS</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {breakdown.slice(0, 4).map((cat, i) => {
                        const color = CARD_COLORS[i % CARD_COLORS.length];
                        return (
                            <div key={cat.category + cat.type} className={`${color.bg} rounded-2xl p-4`}>
                                <p className={`font-serif text-xl ${color.text}`}>
                                    ₦{Number(cat.total).toLocaleString()}
                                </p>
                                <p className={`text-sm ${color.text}/80`}>{cat.category}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
            {/* Spending breakdown pie chart */}
            <div className="p-5">
                {(() => {
                    const expenseData = breakdown
                        .filter((c) => c.type === 'expense')
                        .map((c) => ({ ...c, total: Number(c.total) }));
                    return expenseData.length === 0 ? (
                        <p className="text-sm text-gray-400">No expenses recorded yet.</p>
                    ) : (
                        <ResponsiveContainer width="100%" height={280}>
                            <PieChart>
                                <Pie
                                    data={expenseData}
                                    dataKey="total"
                                    nameKey="category"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={90}
                                    label={({ category }) => category}
                                >
                                    {expenseData.map((entry, index) => (
                                        <Cell
                                            key={entry.category}
                                            fill={entry.color || PIE_COLORS[index % PIE_COLORS.length]}
                                            stroke="#ffffff"
                                            strokeWidth={2}
                                        />
                                    ))}
                                </Pie>
                                <Tooltip formatter={(value) => `₦${Number(value).toLocaleString()}`} />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    );
                })()}
            </div>

            {/* Income / Expenses lists */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl p-5 shadow-sm">
                    <h3 className="font-serif text-lg text-[#0F3D2E] mb-4">Recent Income</h3>
                    <div className="space-y-3">
                        {income.length === 0 && <p className="text-sm text-gray-400">No income recorded yet.</p>}
                        {income.map((t) => (
                            <div key={t.id} className="flex justify-between items-center text-sm border-b border-gray-100 pb-2">
                                <div>
                                    <p>{t.description}</p>
                                    <p className="text-xs text-gray-400">
                                        {new Date(t.transaction_date).toLocaleDateString([], { day: 'numeric', month: 'short', year: 'numeric' })}
                                    </p>
                                </div>
                                <span className="text-[#0F3D2E] font-medium">₦{Number(t.amount).toLocaleString()}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-5 shadow-sm">
                    <h3 className="font-serif text-lg text-[#8A2D2D] mb-4">Recent Expenses</h3>
                    <div className="space-y-3">
                        {expenses.length === 0 && <p className="text-sm text-gray-400">No expenses recorded yet.</p>}
                        {expenses.map((t) => (
                            <div key={t.id} className="flex justify-between items-center text-sm border-b border-gray-100 pb-2">
                                <div>
                                    <p>{t.description}</p>
                                    <p className="text-xs text-gray-400">
                                        {new Date(t.transaction_date).toLocaleDateString([], { day: 'numeric', month: 'short', year: 'numeric' })}
                                    </p>
                                </div>
                                <span className="text-[#8A2D2D] font-medium">₦{Number(t.amount).toLocaleString()}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;