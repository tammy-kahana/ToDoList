import React, { useState } from 'react';
import service from './service.js';

function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      if (isRegister) await service.register(username, password);
      else await service.login(username, password);
      onLogin();
    } catch {
      setError(isRegister ? 'Username already exists' : 'Wrong username or password');
    }
  }

  return (
    <section className="todoapp">
      <header className="header">
        <h1>{isRegister ? 'register' : 'login'}</h1>
        <form onSubmit={handleSubmit}>
          <input className="new-todo" placeholder="Username" value={username}
                 onChange={e => setUsername(e.target.value)} />
          <input className="new-todo" type="password" placeholder="Password" value={password}
                 onChange={e => setPassword(e.target.value)} />
          <button type="submit">{isRegister ? 'Register' : 'Login'}</button>
        </form>
      </header>
      {error && <p style={{ color: 'red', padding: '0 15px' }}>{error}</p>}
      <button onClick={() => setIsRegister(!isRegister)} style={{ padding: 15 }}>
        {isRegister ? 'Already have an account? Login' : 'New user? Register'}
      </button>
    </section>
  );
}

export default Login;