import { useState } from 'react';

export default function Auth({ onLogin }) {
  const [isLoginView, setIsLoginView] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const endpoint = isLoginView ? '/sign-in' : '/sign-up';
    try {
      const response = await fetch(`http://localhost:8000${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
        credentials: 'include',
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      if (isLoginView) {
        // Successfully logged in
        onLogin(data.username);
      } else {
        // Successfully signed up, switch to login view
        setIsLoginView(true);
        setError('Signed up successfully! Please sign in.');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ maxWidth: '300px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '5px' }}>
      <h2>{isLoginView ? 'Sign In' : 'Sign Up'}</h2>
      {error && <p style={{ color: isLoginView && error.includes('successfully') ? 'green' : 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          style={{ padding: '8px' }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ padding: '8px' }}
        />
        <button type="submit" style={{ padding: '10px', cursor: 'pointer' }}>
          {isLoginView ? 'Sign In' : 'Sign Up'}
        </button>
      </form>
      <p style={{ marginTop: '15px', fontSize: '14px', textAlign: 'center' }}>
        {isLoginView ? "Don't have an account? " : "Already have an account? "}
        <button
          onClick={() => {
            setIsLoginView(!isLoginView);
            setError('');
          }}
          style={{ background: 'none', border: 'none', color: 'blue', cursor: 'pointer', textDecoration: 'underline', padding: 0 }}
        >
          {isLoginView ? 'Sign Up' : 'Sign In'}
        </button>
      </p>
    </div>
  );
}
