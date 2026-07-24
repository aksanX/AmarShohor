import { useEffect, useState } from 'react';
import api from '../api';

// Reference pattern for Person C: fetch a list on page load, render it, handle upvote.
function Feed() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const res = await api.get('/reports');
      setReports(res.data.data);
    } catch (err) {
      console.error('Failed to load feed', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpvote = async (reportId) => {
    try {
      await api.post(`/reports/${reportId}/upvote`);
      fetchReports(); // refresh list so upvote count + status update on screen
    } catch (err) {
      alert(err.response?.data?.error || 'Could not upvote');
    }
  };

  if (loading) return <p>Loading feed...</p>;

  return (
    <div>
      <h2>Community Feed</h2>
      {reports.map((report) => (
        <div key={report.id} style={{ border: '1px solid #ccc', padding: '1rem', marginBottom: '1rem' }}>
          <h3>{report.title}</h3>
          <p>{report.description}</p>
          <p>Status: {report.status} | Priority: {report.priority}</p>
          <p>Upvotes: {report.votes.length}</p>
          <button onClick={() => handleUpvote(report.id)}>Upvote</button>
        </div>
      ))}
    </div>
  );
}

export default Feed;
