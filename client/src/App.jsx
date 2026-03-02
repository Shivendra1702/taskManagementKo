import { useState, useEffect } from 'react';
import './App.css';
import Auth from './components/Auth';
import Tasks from './components/Tasks';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('http://localhost:8000/check-auth', {
          credentials: 'include'
        });
        if (response.ok) {
          const data = await response.json();
          setIsAuthenticated(true);
          setUsername(data.username);
        }
      } catch (error) {
        console.error("Auth check failed", error);
      } finally {
        setIsLoading(false);
      }
    };
    checkAuth();
  }, []);

  const handleLogin = (user) => {
    setIsAuthenticated(true);
    setUsername(user);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername('');
  };

  if (isLoading) {
    return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</div>;
  }

  return (
    <div>
      <h1 style={{ textAlign: 'center', marginTop: '20px' }}>Task Management Portal</h1>
      {!isAuthenticated ? (
        <Auth onLogin={handleLogin} />
      ) : (
        <Tasks onLogout={handleLogout} username={username} />
      )}
    </div>
  );
}

export default App;
