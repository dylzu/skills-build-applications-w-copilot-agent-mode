import { useEffect, useState } from 'react';
import { buildApiUrl, normalizeCollectionResponse } from './apiClient';

function Leaderboard() {
  const [state, setState] = useState({ loading: true, error: '', data: [] });

  useEffect(() => {
    async function loadLeaderboard() {
      try {
        const response = await fetch(buildApiUrl('leaderboard'));
        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }

        const payload = await response.json();
        const normalized = normalizeCollectionResponse(payload);
        setState({ loading: false, error: '', data: normalized.items });
      } catch (error) {
        setState({
          loading: false,
          error: error instanceof Error ? error.message : 'Unable to load leaderboard',
          data: [],
        });
      }
    }

    loadLeaderboard();
  }, []);

  if (state.loading) return <p className="status">Loading leaderboard...</p>;
  if (state.error) return <p className="status error">{state.error}</p>;

  return (
    <section>
      <h2>Leaderboard</h2>
      <ol className="leaderboard-list">
        {state.data.map((row) => (
          <li key={row._id ?? row.id}>
            <span className="rank">#{row.rank}</span>
            <span>{row.user?.name ?? 'Unknown user'}</span>
            <span className="team-tag">{row.team?.name ?? 'No team'}</span>
            <strong>{row.points} pts</strong>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default Leaderboard;
