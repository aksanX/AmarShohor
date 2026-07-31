import { Link } from 'react-router-dom';

// Primary volunteer view. Task-accept/resolve tooling plugs in here later.
function VolunteerDashboard({ user }) {
  return (
    <section style={{ border: '1px solid #ccc', padding: '1rem' }}>
      <h3>Volunteer tools</h3>
      <p>Reputation: {user.reputation ?? 0}</p>
      <p>Validated reports needing a volunteer will show up here.</p>
      <Link to="/feed">View community feed</Link>
    </section>
  );
}

export default VolunteerDashboard;
