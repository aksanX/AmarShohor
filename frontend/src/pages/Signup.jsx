import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import Icon from '../components/Icon';
import AuthLayout from './AuthLayout';

// Matches POST /api/auth/register in backend/routes/auth.js, which accepts
// { name, email, password, role } and returns { token, user } on success.
const ROLES = [
  {
    value: 'CITIZEN',
    icon: 'user',
    title: 'Citizen',
    blurb: 'Report and track local issues',
  },
  {
    value: 'VOLUNTEER',
    icon: 'users',
    title: 'Volunteer',
    blurb: 'Take on and resolve tasks',
  },
];

function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('CITIZEN');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // The backend hashes whatever it's given, so enforce a floor here.
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    setSubmitting(true);

    try {
      const res = await api.post('/auth/register', {
        name,
        email,
        password,
        role,
      });

      if (res.data.success) {
        // Register returns a token too, so the user lands logged in.
        localStorage.setItem('token', res.data.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.data.user));
        navigate('/feed');
      }
    } catch (err) {
      setError(
        err.response?.data?.error || 'Sign up failed. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join 14,200+ citizens holding their city corporations accountable."
      footer={
        <>
          Already have an account? <Link to="/login">Log in</Link>
        </>
      }
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="signup-name">Full name</label>
          <div className="field-input">
            <Icon name="user" />
            <input
              id="signup-name"
              type="text"
              placeholder="Your name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="signup-email">Email address</label>
          <div className="field-input">
            <Icon name="mail" />
            <input
              id="signup-email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="signup-password">Password</label>
          <div className="field-input">
            <Icon name="lock" />
            <input
              id="signup-password"
              type="password"
              placeholder="At least 8 characters"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <span className="field-hint">Use at least 8 characters.</span>
        </div>

        <div className="field">
          <label>I am joining as</label>
          <div className="role-options">
            {ROLES.map((r) => (
              <label
                key={r.value}
                className={`role-option ${
                  role === r.value ? 'is-selected' : ''
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value={r.value}
                  checked={role === r.value}
                  onChange={() => setRole(r.value)}
                />
                <Icon name={r.icon} />
                <span>
                  <strong>{r.title}</strong>
                  <small>{r.blurb}</small>
                </span>
              </label>
            ))}
          </div>
        </div>

        {error && (
          <p className="auth-error">
            <Icon name="warn" />
            {error}
          </p>
        )}

        <button
          type="submit"
          className="btn btn-primary btn-block"
          disabled={submitting}
        >
          {submitting ? 'Creating account…' : 'Create Account'}
        </button>
      </form>
    </AuthLayout>
  );
}

export default Signup;
