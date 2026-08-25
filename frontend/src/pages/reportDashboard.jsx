import { useState, useEffect } from 'react';
import { getSummary } from '../api/reports';

const Dashboard = () => {
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        getSummary()
            .then((response) => {
                setSummary(response.data);
            })
            .catch((err) => {
                setError(err.response?.data?.error || 'Something went wrong');
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    if (loading) return <p>Loading...</p>;

    return (
        <div>
            <h1>Dashboard</h1>

            {error && <p>{error}</p>}

            <div className='summaryCard flex gap-4'>
                <div className='income card'>
                    <p>Total Income</p>
                    <p>{summary.income.toLocaleString()}</p>
                </div>
                <div className='expense card'>
                    <p>Total Expenses</p>
                    <p>{summary.expense.toLocaleString()}</p>
                </div>
                <div className='net card'>
                    <p>Net Balance</p>
                    <p>{summary.net.toLocaleString()}</p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;