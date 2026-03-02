import { useState, useEffect } from 'react';

export default function Tasks({ onLogout, username }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const fetchTasks = async () => {
    try {
      const response = await fetch('http://localhost:8000/get-tasks', {
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });
      if (!response.ok) {
        if (response.status === 401) {
            onLogout();
            return;
        }
        throw new Error('Failed to fetch tasks');
      }
      const data = await response.json();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await fetch('http://localhost:8000/add-task', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, description }),
        credentials: 'include',
      });
      if (!response.ok) {
        if (response.status === 401) {
            onLogout();
            return;
        }
        throw new Error('Failed to add task');
      }
      setTitle('');
      setDescription('');
      fetchTasks(); // Refresh list
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'Pending' ? 'Completed' : 'Pending';
    try {
      const response = await fetch('http://localhost:8000/toggle-task-status', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id, status: newStatus }),
        credentials: 'include',
      });
      if (!response.ok) {
          if (response.status === 401) {
              onLogout();
              return;
          }
        throw new Error('Failed to update task status');
      }
      fetchTasks(); // Refresh list
    } catch (err) {
      setError(err.message);
    }
  };

  const handleLogout = async () => {
      try {
          await fetch('http://localhost:8000/sign-out', {
              method: 'POST',
              credentials: 'include'
          });
          onLogout();
      } catch (err) {
          console.error("Logout failed", err);
          onLogout();
      }
  }

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Welcome, {username}!</h2>
        <button onClick={handleLogout} style={{ padding: '8px', cursor: 'pointer' }}>Sign Out</button>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div style={{ marginBottom: '30px', padding: '15px', border: '1px solid #ccc', borderRadius: '5px' }}>
        <h3>Add New Task</h3>
        <form onSubmit={handleAddTask} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ padding: '8px' }}
          />
          <textarea
            placeholder="Task Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            style={{ padding: '8px', minHeight: '60px' }}
          />
          <button type="submit" style={{ padding: '10px', cursor: 'pointer' }}>Add Task</button>
        </form>
      </div>

      <div>
        <h3>Your Tasks</h3>
        {tasks.length === 0 ? (
          <p>No tasks yet.</p>
        ) : (
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {tasks.map((task) => (
              <li key={task._id} style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '10px', borderRadius: '5px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h4 style={{ margin: '0 0 5px 0', textDecoration: task.status === 'Completed' ? 'line-through' : 'none' }}>
                      {task.title}
                    </h4>
                    <p style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#555' }}>{task.description}</p>
                    <small>Status: {task.status}</small>
                  </div>
                  <button 
                    onClick={() => handleToggleStatus(task._id, task.status)}
                    style={{ padding: '5px 10px', cursor: 'pointer' }}
                  >
                    Mark {task.status === 'Pending' ? 'Completed' : 'Pending'}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
