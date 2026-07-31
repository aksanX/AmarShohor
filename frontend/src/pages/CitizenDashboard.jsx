import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

// Citizen's home base: report-related actions, plus a segment that lets them
// opt in to also volunteering, without leaving the citizen role.
function CitizenDashboard({ user, onUserUpdate }) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleBecomeVolunteer = async () => {
    setSubmitting(true);
    setError('');
    try {
      const res = await api.post('/auth/become-volunteer');
      if (res.data.success) {
        localStorage.setItem('token', res.data.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.data.user));
        onUserUpdate(res.data.data.user);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Could not update volunteer status');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <section style={{ border: '1px solid #ccc', padding: '1rem', marginBottom: '1rem' }}>
        <h3>Citizen tools</h3>
        <p>Report an issue in your community and track its status.</p>
        <Link to="/feed">View community feed</Link>
      </section>

      <section style={{ border: '1px solid #ccc', padding: '1rem' }}>
        <h3>Volunteering</h3>
        {user.isVolunteer ? (
          <p>You're also registered as a volunteer. Volunteer task tools will show up here.</p>
        ) : (
          <>
            <p>Want to help resolve issues reported by others in your area?</p>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <button onClick={handleBecomeVolunteer} disabled={submitting}>
              {submitting ? 'Updating...' : 'Become a Volunteer'}
            </button>
          </>
        )}
      </section>
    </div>
  );
}

export default CitizenDashboard;
