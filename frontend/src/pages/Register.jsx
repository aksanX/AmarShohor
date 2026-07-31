import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('CITIZEN');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await api.post('/auth/register', { name, email, password, role });

      if (res.data.success) {
        localStorage.setItem('token', res.data.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.data.user));
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed. Please try again.');
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <fieldset>
          <legend>I want to register as</legend>
          <label>
            <input
              type="radio"
              name="role"
              value="CITIZEN"
              checked={role === 'CITIZEN'}
              onChange={(e) => setRole(e.target.value)}
            />
            Citizen — report issues in my community
          </label>
          <label>
            <input
              type="radio"
              name="role"
              value="VOLUNTEER"
              checked={role === 'VOLUNTEER'}
              onChange={(e) => setRole(e.target.value)}
            />
            Volunteer — help resolve reported issues
          </label>
        </fieldset>
        <p style={{ fontSize: '0.85rem', color: '#555' }}>
          Registering as a Citizen? You can still opt in to volunteering later from your dashboard.
        </p>

        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit">Create account</button>
      </form>
      <p>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </div>
  );
}

export default Register;
