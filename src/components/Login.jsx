import { useState } from 'react';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!username) return alert('Please enter a student name or ID');
    // NOTE: This is a mock login for demo purposes. Do NOT use for production.
    onLogin(username.trim());
  };

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={submit}>
        <h2>Student Login</h2>
        <label>Student name / ID</label>
        <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="e.g. alice@student.edu" />

        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password (demo)" />

        <button className="btn" type="submit">Log in</button>
      </form>
    </div>
  );
};

export default Login;
