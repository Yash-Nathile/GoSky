import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AuthContext } from '../../context/AuthContext';

export default function Login() {
  const { login } = useContext(AuthContext);
  const [flipped, setFlipped] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function checkEmailExists(emailToCheck) {
    try {
      const res = await fetch(`http://localhost:4000/api/auth/check?email=${encodeURIComponent(emailToCheck)}`);
      if (!res.ok) return false;
      const data = await res.json();
      return !!data.exists;
    } catch (err) {
      return false;
    }
  }

  async function handleLogin(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const exists = await checkEmailExists(email);
    if (!exists) {
      // flip to register and prefill
      setRegName('');
      setRegPassword('');
      setFlipped(true);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('http://localhost:4000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Login failed');
        setLoading(false);
        return;
      }
      // use context to set auth
      login({ token: data.token, user: data.user });
      setLoading(false);
      navigate('/');
    } catch (err) {
      setError('Network error');
      setLoading(false);
    }
  }

  async function handleRegister(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('http://localhost:4000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: regName, email, password: regPassword })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Registration failed');
        setLoading(false);
        return;
      }
      login({ token: data.token, user: data.user });
      setLoading(false);
      navigate('/');
    } catch (err) {
      setError('Network error');
      setLoading(false);
    }
  }

  return (
    <motion.section
      className="page login-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
    >
      <div className={`flip-card ${flipped ? 'flipped' : ''}`} style={{ width: 380, height: 320 }}>
        <div className="flip-card-inner">
          {/* Front: Login */}
          <div className="flip-card-front">
            <div className="login-card">
              <h2>Login</h2>
              <form onSubmit={handleLogin}>
                <div style={{ marginBottom: 8 }}>
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #ddd' }}
                  />
                </div>

                <div style={{ marginBottom: 12 }}>
                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #ddd' }}
                  />
                </div>

                <button className="login-btn" type="submit" disabled={loading} style={{ width: '100%' }}>
                  {loading ? 'Signing in...' : 'Sign in'}
                </button>
              </form>

              <p style={{ marginTop: 10, fontSize: 13 }}>
                New here?{' '}
                <button onClick={() => setFlipped(true)} style={{ color: '#0366d6', background: 'none', border: 'none', cursor: 'pointer' }}>
                  Create an account
                </button>
              </p>

              {error && <p style={{ color: 'crimson', marginTop: 10 }}>{error}</p>}
            </div>
          </div>

          {/* Back: Register */}
          <div className="flip-card-back">
            <div className="login-card">
              <h2>Create account</h2>
              <form onSubmit={handleRegister}>
                <div style={{ marginBottom: 8 }}>
                  <input
                    type="text"
                    placeholder="Full name"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    required
                    style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #ddd' }}
                  />
                </div>

                <div style={{ marginBottom: 8 }}>
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #ddd' }}
                  />
                </div>

                <div style={{ marginBottom: 12 }}>
                  <input
                    type="password"
                    placeholder="Password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    required
                    style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #ddd' }}
                  />
                </div>

                <button className="login-btn" type="submit" disabled={loading} style={{ width: '100%' }}>
                  {loading ? 'Creating...' : 'Create account'}
                </button>
              </form>

              <p style={{ marginTop: 10, fontSize: 13 }}>
                Already have an account?{' '}
                <button onClick={() => setFlipped(false)} style={{ color: '#0366d6', background: 'none', border: 'none', cursor: 'pointer' }}>
                  Sign in
                </button>
              </p>

              {error && <p style={{ color: 'crimson', marginTop: 10 }}>{error}</p>}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
