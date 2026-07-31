import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import CitizenDashboard from './CitizenDashboard';
import VolunteerDashboard from './VolunteerDashboard';

// Picks the right dashboard for the logged-in user's role, and keeps the
// stored user fresh (in case isVolunteer/role changed since login).
function Dashboard() {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMe = async () => {
      try {
        const res = await api.get('/auth/me');
        if (res.data.success) {
          setUser(res.data.data.user);
          localStorage.setItem('user', JSON.stringify(res.data.data.user));
        }
      } catch (err) {
        // Token missing/expired - send them back to log in.
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchMe();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading || !user) return <p>Loading dashboard...</p>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Welcome, {user.name}</h2>
        <button onClick={handleLogout}>Log out</button>
      </div>

      {user.role === 'VOLUNTEER' ? (
        <VolunteerDashboard user={user} />
      ) : (
        <CitizenDashboard user={user} onUserUpdate={setUser} />
      )}
    </div>
  );
}

export default Dashboard;
