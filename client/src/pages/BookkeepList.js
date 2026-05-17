import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Import useNavigate
import { getUserPosts, userPost } from '../services/bookkeepService';
import { logoutUser } from '../services/userService'; // 2. Import logoutUser

const BookkeepList = () => {
    const navigate = useNavigate(); // Initialize navigate
    const [posts, setPosts] = useState([]);
    const [error, setError] = useState('');
    
    // Form States
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('expense');

    // Fetch existing posts on load
    useEffect(() => {
        const fetchData = async () => {
            const token = localStorage.getItem('accessToken');
            if (!token) {
                setError('No active session found. Please log in again.');
                navigate('/login'); // Redirect to login if token doesn't exist
                return;
            }
            try {
                const data = await getUserPosts(token);
                if (Array.isArray(data)) {
                    setPosts(data);
                } else if (data && Array.isArray(data.posts)) {
                    setPosts(data.posts);
                } else {
                    setPosts([]);
                }
            } catch (err) {
                setError('Could not load entries.');
            }
        };
        fetchData();
    }, [navigate]);

    // Handle Logout and redirect to register/signup route
    const handleLogout = async () => {
        try {
            await logoutUser(); // Clears refresh token cookie on backend
        } catch (err) {
            console.error("Backend logout failed, clearing local session anyway:", err);
        } finally {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('role');
            navigate('/signup'); // 3. Redirect to your signup/registration route (adjust path if needed)
        }
    };

    // Handle new post submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        const token = localStorage.getItem('accessToken');
        if (!token) {
            setError('Your session has expired. Please log in again.');
            return;
        }

        const numericAmount = parseFloat(amount);

        try {
            const savedPost = await userPost(token, description, numericAmount, type);
            setPosts((prevPosts) => [...prevPosts, savedPost]);
            setDescription('');
            setAmount('');
        } catch (err) {
            setError('Failed to create entry. Please try again.');
        }
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
            {/* Header with Logout Button */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2>Bookkeeping Registry</h2>
                <button 
                    onClick={handleLogout} 
                    style={{ 
                        backgroundColor: '#d9534f', 
                        color: 'white', 
                        border: 'none', 
                        padding: '8px 15px', 
                        borderRadius: '4px', 
                        cursor: 'pointer' 
                    }}
                >
                    Logout
                </button>
            </div>
            
            {error && <p style={{ color: 'red' }}>{error}</p>}

            {/* Creation Form */}
            <form onSubmit={handleSubmit} style={{ marginBottom: '30px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <h3>Add New Record</h3>
                <div>
                    <label>Description: </label>
                    <input 
                        type="text" 
                        value={description} 
                        onChange={(e) => setDescription(e.target.value)} 
                        required 
                    />
                </div>
                <div>
                    <label>Amount: </label>
                    <input 
                        type="number" 
                        step="0.01" 
                        value={amount} 
                        onChange={(e) => setAmount(e.target.value)} 
                        required 
                    />
                </div>
                <div>
                    <label>Type: </label>
                    <select value={type} onChange={(e) => setType(e.target.value)}>
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                    </select>
                </div>
                <button type="submit">Submit Entry</button>
            </form>

            <hr />

            {/* Display List */}
            <h3>Your Entries</h3>
            {posts.length === 0 ? (
                <p>No transactions recorded yet.</p>
            ) : (
                <ul style={{ listStyleType: 'none', padding: 0 }}>
                    {posts.map((post) => (
                        <li key={post._id} style={{ 
                            padding: '10px', 
                            borderBottom: '1px solid #ccc',
                            display: 'flex',
                            justifyContent: 'space-between',
                            color: post.type === 'expense' ? '#d9534f' : '#5cb85c'
                        }}>
                            <span><strong>{post.description}</strong> ({post.type})</span>
                            <span>${post.amount.toFixed(2)}</span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default BookkeepList;